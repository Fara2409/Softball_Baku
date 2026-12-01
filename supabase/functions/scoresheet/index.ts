// Supabase Edge Function «scoresheet» (01.12.2026): фото бумажного бланка счёта → JSON с клетками «игрок × иннинг».
// Распознаёт Claude (Anthropic API). Ключ — секрет ANTHROPIC_API_KEY в Supabase (Edge Functions → Secrets), на сайт не попадает.
// Пользоваться могут только админ и игроки из ALLOWED_PLAYERS; не больше LIMIT_PER_DAY фото в сутки на человека
// (таблица scoresheet_log, schema.sql 6m). Статистику из клеток считает уже сайт (scoresheet.js) — здесь только расшифровка.
import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED_PLAYERS = ["sergey-molchanov"];
const LIMIT_PER_DAY = 20;
// модель можно сменить без правки кода: секрет SCORESHEET_MODEL (например claude-opus-5-5)
const MODEL = Deno.env.get("SCORESHEET_MODEL") || "claude-sonnet-5-5";
const MAX_B64 = 7_000_000; // ~5 МБ картинки

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

const ZOOM = `You get several images of the SAME scoresheet. Image 1 is the whole sheet (use it for layout: which row is which player, which column is which inning). The next images are ZOOMED quarters in full resolution, with some overlap: top-left, top-right, bottom-left, bottom-right. Use the zoomed images to read the small printed labels, which one is circled, and the handwritten notation. Each plate appearance must appear only once in your answer even if it is visible in two overlapping quarters.

`;
const PROMPT = `You are transcribing a handwritten amateur SOFTBALL scoresheet (one team's batting) from a photo.

LAYOUT
- Rows = batting order. Each row: number, player name (handwritten, Latin letters), "Sub." line (a substitute name may be written there), Pos column.
- Columns = innings 1..13. Each cell = at most ONE plate appearance of that batter.
- At the top of every cell the small printed labels "1B 2B 3B HR SAC BB" are pre-printed, in this order from LEFT to RIGHT. The scorer CIRCLES one label to show how the batter reached base (1B single, 2B double, 3B triple, HR home run, SAC sacrifice, BB walk). Look very carefully at WHICH label the circle surrounds: its horizontal position inside the cell's label strip decides it (left end = 1B, then 2B, 3B, HR, SAC, right end = BB). Doubles, triples and home runs are common — do not default to 1B. If the circle is ambiguous between two labels, also use the base-path lines drawn for that hit and set unsure:true.
- In the middle of the cell is an imaginary diamond. Lines drawn from home along base paths show how far the runner advanced. A completely FILLED / colored-in diamond means the runner SCORED a run.

NOTATION written in cells
- "K" (or backwards K) = strikeout.
- "F7", "F8", "F9", "F10" = fly out to that fielder; "L6", "L8" = line-drive out; "P" = pop out; "6-3", "4-3", "1-3", "5-3" = ground out (fielder numbers). These are OUTS.
- "FC" = fielder's choice (batter reached base but no hit). "e6", "E5", "e1" = batter reached base on an error by that fielder.
- A circled small number 1, 2 or 3 = which out of the inning this was.
- Small vertical ticks "|", "||" (or a small "1"/"2") written at the LEFT edge of the cell = runs batted in (RBI) by that batter in that plate appearance.
- A big X or big lines crossing a whole cell, or a cell that is otherwise empty = no plate appearance (end of inning / not used). Ignore these cells.

For EVERY cell that contains a plate appearance output one object:
{"inn": <inning column number>, "res": <one of "1B","2B","3B","HR","BB","SAC","E","FC","K","OUT">, "run": <true if diamond filled = scored>, "rbi": <integer 0..4>, "txt": "<short raw notation you see, e.g. 'F7 ①', '6-3 ②', 'circled 1B, filled', 'e6'>", "unsure": <true if you are not confident>}
Rules for "res": a circled 1B/2B/3B/HR/BB/SAC label decides it. If no label is circled but the batter clearly reached base with a hit, choose the hit by how many base-path segments were drawn by the hit (when in doubt mark unsure). Any out made while batting (K, F, L, P, ground out x-y) is "K" for strikeouts or "OUT" otherwise. "E" for reached on error, "FC" for fielder's choice. A batter who reached base and later scored still gets his reaching result plus run:true.

Return the result ONLY by calling the tool record_sheet exactly once, with all players and all cells. Do not write any other text.`;

const CELL = {
  type: "object",
  properties: {
    inn: { type: "integer" },
    res: { type: "string", enum: ["1B", "2B", "3B", "HR", "BB", "SAC", "E", "FC", "K", "OUT"] },
    run: { type: "boolean" },
    rbi: { type: "integer" },
    txt: { type: "string" },
    unsure: { type: "boolean" },
  },
  required: ["inn", "res", "run", "rbi"],
};
const TOOL = {
  name: "record_sheet",
  description: "Record the transcribed scoresheet.",
  input_schema: {
    type: "object",
    properties: {
      innings: { type: "integer" },
      date: { type: "string" },
      players: {
        type: "array",
        items: {
          type: "object",
          properties: { row: { type: "integer" }, name: { type: "string" }, sub: { type: "string" }, cells: { type: "array", items: CELL } },
          required: ["name", "cells"],
        },
      },
    },
    required: ["players"],
  },
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  try {
    const key = Deno.env.get("ANTHROPIC_API_KEY");
    if (!key) return json({ error: "no_key" }, 500);
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") || "" } },
    });
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return json({ error: "auth" }, 401);
    const { data: pr } = await sb.from("profiles").select("role,player_id").eq("id", user.id).single();
    if (!pr || !(pr.role === "admin" || ALLOWED_PLAYERS.includes(pr.player_id))) return json({ error: "forbidden" }, 403);

    const since = new Date(Date.now() - 864e5).toISOString();
    const { count } = await sb.from("scoresheet_log").select("id", { count: "exact", head: true })
      .eq("user_id", user.id).gte("created_at", since);
    if ((count ?? 0) >= LIMIT_PER_DAY) return json({ error: "limit" }, 429);

    const body = await req.json();
    const imgs: { data: string; mime: string }[] = Array.isArray(body.images) ? body.images : [{ data: body.image, mime: body.mime }];
    if (!imgs.length || imgs.length > 6 || imgs.some((i) => typeof i.data !== "string" || i.data.length > MAX_B64 || !/^image\/(jpeg|png|webp)$/.test(i.mime || ""))) return json({ error: "bad_image" }, 400);
    await sb.from("scoresheet_log").insert({ user_id: user.id });

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: MODEL, max_tokens: 16000,
        tools: [TOOL], tool_choice: { type: "auto" },
        messages: [{ role: "user", content: [
          ...imgs.map((i) => ({ type: "image", source: { type: "base64", media_type: i.mime, data: i.data } })),
          { type: "text", text: (imgs.length > 1 ? ZOOM : "") + PROMPT },
        ] }],
      }),
    });
    const out = await r.json();
    if (!r.ok) {
      console.error("anthropic", r.status, JSON.stringify(out).slice(0, 800));
      return json({ error: "ai", status: r.status, detail: (out.error && out.error.message) || "" }, 502);
    }
    // обычно ответ приходит вызовом инструмента record_sheet; на случай текста — ищем в нём JSON
    const tu = (out.content || []).find((c: { type: string }) => c.type === "tool_use");
    let data = tu && tu.input;
    if (!data) {
      const text = (out.content || []).filter((c: { type: string }) => c.type === "text").map((c: { text: string }) => c.text).join("");
      const m = text.match(/\{[\s\S]*\}/);
      if (m) { try { data = JSON.parse(m[0]); } catch { /* ниже вернём parse */ } }
    }
    if (!data || !Array.isArray(data.players)) {
      console.error("parse", out.stop_reason, JSON.stringify(out.content).slice(0, 800));
      return json({ error: "parse", stop: out.stop_reason, detail: JSON.stringify(out.content || []).slice(0, 300) }, 502);
    }
    return json({ ok: true, sheet: data, usage: out.usage });
  } catch (e) {
    console.error(e); return json({ error: "server" }, 500);
  }
});
