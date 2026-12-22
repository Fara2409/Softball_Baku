// Supabase Edge Function «push» (22.12.2026): push-уведомления сайта softball.az.
// Ключи VAPID создаются сами при первом запуске и хранятся в таблице push_config (schema.sql 6u) —
// никаких секретов вручную задавать не нужно. В настройках функции выключи «Enforce JWT verification»:
// функцию вызывают и браузеры без входа, и сама база (триггеры, pg_cron); проверка прав — внутри.
//
// Действия (POST JSON {action, ...}):
//   key                       → {key} публичный ключ для подписки
//   subscribe {sub,prefs,lang} → сохранить подписку браузера (если вошёл — привязать к игроку)
//   prefs {endpoint,prefs,lang} / unsubscribe {endpoint} / status {endpoint} / test {endpoint}
//   event {type:'lineup'|'live', key, ...}   ← триггеры базы, заголовок x-push-secret
//   cron                                     ← pg_cron каждый день в 18:00 Баку: «Завтра игра»
//   fresh                                    ← pg_cron каждые 15 минут: вышел новый рейтинг / хайлайты последней игры
//   broadcast {title,body,url}               ← админ: своё сообщение всем (тип «игра»)
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const sb = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const SITE = "https://softball.az/";
const TYPES = ["game", "lineup", "live", "fresh"] as const;
type Lang = "ru" | "az" | "en";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-push-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

// ---------- тексты ----------
const TEAM = { A: "Bina Warriors", B: "Gilavar Baku" };
const DAYS: Record<Lang, string[]> = {
  ru: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
  az: ["bazar", "bazar ertəsi", "çərşənbə axşamı", "çərşənbə", "cümə axşamı", "cümə", "şənbə"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
const TX = {
  game: {
    ru: (w: string, t: string, p: string) => ({ title: "Завтра игра ⚾", body: `${w}, ${t} · ${p}. Ты идёшь? Отметься на сайте` }),
    az: (w: string, t: string, p: string) => ({ title: "Sabah oyun var ⚾", body: `${w}, ${t} · ${p}. Gəlirsən? Saytda qeyd et` }),
    en: (w: string, t: string, p: string) => ({ title: "Game tomorrow ⚾", body: `${w}, ${t} · ${p}. Are you coming? Let us know on the site` }),
  },
  lineup: {
    ru: (team?: string, pos?: string) => ({ title: "Составы опубликованы 📋", body: team ? `Ты в ${team}${pos ? `, позиция ${pos}` : ""}. Смотри составы и скаутинг соперника` : "Составы на игру утверждены — посмотри, кто в какой команде" }),
    az: (team?: string, pos?: string) => ({ title: "Heyətlər açıqlandı 📋", body: team ? `Sən ${team} komandasındasan${pos ? `, mövqe ${pos}` : ""}. Heyətlərə və rəqib kəşfiyyatına bax` : "Oyun üçün heyətlər təsdiqləndi — kim hansı komandadadır, bax" }),
    en: (team?: string, pos?: string) => ({ title: "Lineups are out 📋", body: team ? `You're on ${team}${pos ? `, playing ${pos}` : ""}. Check the lineups and the scouting report` : "Lineups for the game are set — see who's on which team" }),
  },
  live: {
    ru: () => ({ title: "Эфир начался 🔴", body: "Игра в прямом эфире — смотри счёт и видео на softball.az" }),
    az: () => ({ title: "Canlı yayım başladı 🔴", body: "Oyun canlı yayımdadır — hesab və video softball.az-da" }),
    en: () => ({ title: "We're live 🔴", body: "The game is streaming now — score and video on softball.az" }),
  },
  fresh: {
    ru: (r: boolean, h: boolean, sc: string) => ({ title: r && h ? "Новый рейтинг и хайлайты 📊🎬" : r ? "Вышел новый рейтинг 📊" : "Вышли хайлайты 🎬", body: `${sc}. ` + (r && h ? "Смотри свою оценку и лучшие моменты игры" : r ? "Смотри свою оценку за игру" : "Смотри лучшие моменты игры") }),
    az: (r: boolean, h: boolean, sc: string) => ({ title: r && h ? "Yeni reytinq və ən yaxşı anlar 📊🎬" : r ? "Yeni reytinq çıxdı 📊" : "Oyunun ən yaxşı anları çıxdı 🎬", body: `${sc}. ` + (r && h ? "Qiymətinə və oyunun ən yaxşı anlarına bax" : r ? "Oyun üçün qiymətinə bax" : "Oyunun ən yaxşı anlarına bax") }),
    en: (r: boolean, h: boolean, sc: string) => ({ title: r && h ? "New ratings and highlights 📊🎬" : r ? "New ratings are out 📊" : "Highlights are out 🎬", body: `${sc}. ` + (r && h ? "See your rating and the best plays of the game" : r ? "See your rating for the game" : "Watch the best plays of the game") }),
  },
  test: {
    ru: () => ({ title: "Уведомления работают ✅", body: "Так будут выглядеть уведомления Softball Baku" }),
    az: () => ({ title: "Bildirişlər işləyir ✅", body: "Softball Baku bildirişləri belə görünəcək" }),
    en: () => ({ title: "Notifications work ✅", body: "This is how Softball Baku notifications look" }),
  },
};
const lg = (l: unknown): Lang => (l === "az" || l === "en" ? l : "ru");

// ---------- настройки и ключи ----------
type Cfg = { public_key: string; private_key: string; secret: string; fn_url: string };
let CFG: Cfg | null = null;
async function cfg(): Promise<Cfg> {
  if (CFG) return CFG;
  let { data, error } = await sb.from("push_config").select("*").eq("id", 1).maybeSingle();
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    const row = { id: 1, public_key: k.publicKey, private_key: k.privateKey, secret: crypto.randomUUID() + crypto.randomUUID(), fn_url: `${URL_}/functions/v1/push` };
    await sb.from("push_config").insert(row); // если параллельно уже создали — вставка не пройдёт, перечитаем
    ({ data, error } = await sb.from("push_config").select("*").eq("id", 1).maybeSingle());
  }
  if (!data) throw new Error("push_config: " + (error?.message || "таблица пуста") + " — проверь SQL 6u");
  if (!data.fn_url) await sb.from("push_config").update({ fn_url: `${URL_}/functions/v1/push` }).eq("id", 1);
  webpush.setVapidDetails("mailto:admin@softball.az", data.public_key, data.private_key);
  return (CFG = data as Cfg);
}

async function who(req: Request) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok) return null;
  const { data } = await sb.auth.getUser(tok);
  if (!data?.user) return null;
  const { data: pr } = await sb.from("profiles").select("id,role,player_id").eq("id", data.user.id).maybeSingle();
  return pr as { id: string; role: string; player_id: string | null } | null;
}

// ---------- отправка ----------
type Sub = { endpoint: string; p256dh: string; auth: string; prefs: Record<string, boolean> | null; lang: string | null; player_id: string | null; user_id: string | null };
type Msg = { title: string; body: string; url?: string; tag?: string };
async function sendTo(subs: Sub[], make: (s: Sub) => Msg | null) {
  await cfg();
  let sent = 0, gone = 0;
  const one = async (s: Sub) => {
    const m = make(s);
    if (!m) return;
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify({ ...m, url: m.url || SITE }), { TTL: 60 * 60 * 12, urgency: "high" });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) { gone++; await sb.from("push_subs").delete().eq("endpoint", s.endpoint); }
      else console.warn("push fail", code, (e as Error).message);
    }
  };
  for (let i = 0; i < subs.length; i += 20) await Promise.allSettled(subs.slice(i, i + 20).map(one));
  return { sent, gone };
}
async function subsFor(type: string) {
  const { data } = await sb.from("push_subs").select("endpoint,p256dh,auth,prefs,lang,player_id,user_id");
  return ((data || []) as Sub[]).filter((s) => !s.prefs || s.prefs[type] !== false);
}
// один раз на событие (повторный вызов триггера / кнопки не шлёт второй раз)
async function once(key: string) {
  const { error } = await sb.from("push_log").insert({ key });
  return !error;
}

// ---------- сценарии ----------
async function lineup(pollId: number) {
  const { data: p } = await sb.from("lineup_polls").select("id,game_date,options,winner,status").eq("id", pollId).maybeSingle();
  if (!p || p.status !== "closed" || p.winner == null) return { skipped: "no winner" };
  const o = (p.options || [])[p.winner] || {};
  const where: Record<string, { team: string; pos: string }> = {};
  for (const k of ["A", "B"] as const) for (const r of (o[k] || [])) where[Array.isArray(r) ? r[0] : r] = { team: TEAM[k], pos: Array.isArray(r) ? r[1] || "" : "" };
  return sendTo(await subsFor("lineup"), (s) => {
    const w = s.player_id ? where[s.player_id] : undefined;
    return { ...TX.lineup[lg(s.lang)](w?.team, w?.pos), url: SITE + "#teams", tag: "lineup-" + p.id };
  });
}
async function live() {
  return sendTo(await subsFor("live"), (s) => ({ ...TX.live[lg(s.lang)](), url: SITE, tag: "live" }));
}
async function tomorrow() {
  // «завтра» по Баку (UTC+4, без перехода на летнее время)
  const now = new Date(Date.now() + 4 * 3600e3);
  const d0 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1) - 4 * 3600e3);
  const d1 = new Date(d0.getTime() + 24 * 3600e3);
  const { data: evs } = await sb.from("events").select("id,starts_at,place,status").eq("status", "planned").gte("starts_at", d0.toISOString()).lt("starts_at", d1.toISOString()).order("starts_at").limit(1);
  const ev = evs?.[0];
  if (!ev) return { skipped: "no game tomorrow" };
  if (!(await once("game:" + ev.id))) return { skipped: "already sent" };
  const { data: rs } = await sb.from("rsvps").select("user_id").eq("event_id", ev.id);
  const answered = new Set((rs || []).map((r: { user_id: string }) => r.user_id));
  const t = new Date(new Date(ev.starts_at).getTime() + 4 * 3600e3);
  const hh = `${t.getUTCHours()}:${String(t.getUTCMinutes()).padStart(2, "0")}`;
  return sendTo(await subsFor("game"), (s) => {
    if (s.user_id && answered.has(s.user_id)) return null; // уже ответил «буду / не буду»
    const l = lg(s.lang), w = DAYS[l][t.getUTCDay()];
    return { ...TX.game[l](w.charAt(0).toUpperCase() + w.slice(1), hh, ev.place || "Əmircan"), url: SITE, tag: "game-" + ev.id };
  });
}

// рейтинг и хайлайты выходят вместе с файлом игры на сайте (GitHub), поэтому смотрим сам сайт
async function fresh() {
  const now = new Date(Date.now() + 4 * 3600e3), hr = now.getUTCHours();
  if (hr < 9 || hr >= 22) return { skipped: "night" };
  const get = async (f: string) => { const r = await fetch(`${SITE}data/${f}?t=${Date.now()}`); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };
  const id = String(((await get("index.json")).games || []).slice().sort().pop() || "");
  const age = (Date.parse(now.toISOString().slice(0, 10)) - Date.parse(id.slice(0, 10))) / 864e5;
  if (!(age >= 0 && age <= 10)) return { skipped: "no recent game" };
  const g = await get(`games/${id}.json`);
  let hl = !!g.video;
  if (!hl) { const { data } = await sb.from("game_media").select("highlights_url").eq("day", id.slice(0, 10)).maybeSingle(); hl = !!data?.highlights_url; }
  const r = (g.box || []).length > 0 && (await once("rating:" + id));
  const h = hl && (await once("hl:" + id));
  if (!r && !h) return { skipped: "nothing new" };
  const sc = `${g.teams.A.name} ${g.score.A}:${g.score.B} ${g.teams.B.name}`;
  return sendTo(await subsFor("fresh"), (s) => ({ ...TX.fresh[lg(s.lang)](r, h, sc), url: `${SITE}#game-${id}`, tag: "fresh-" + id }));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const b = await req.json().catch(() => ({}));
    const a = b.action;
    const c = await cfg();
    const fromDb = req.headers.get("x-push-secret") === c.secret;

    if (a === "key") return json({ key: c.public_key });

    if (a === "subscribe") {
      const s = b.sub;
      if (!s?.endpoint || !s?.keys?.p256dh || !s?.keys?.auth || !/^https:\/\//.test(s.endpoint)) return json({ error: "bad subscription" }, 400);
      const me = await who(req);
      const prefs = Object.fromEntries(TYPES.map((t) => [t, b.prefs?.[t] !== false]));
      const { error } = await sb.from("push_subs").upsert({ endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth, prefs, lang: lg(b.lang), user_id: me?.id || null, player_id: me?.player_id || null, updated_at: new Date().toISOString() }, { onConflict: "endpoint" });
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true, prefs });
    }
    if (a === "prefs" || a === "status" || a === "unsubscribe" || a === "test") {
      if (!b.endpoint) return json({ error: "endpoint" }, 400);
      if (a === "unsubscribe") { await sb.from("push_subs").delete().eq("endpoint", b.endpoint); return json({ ok: true }); }
      const { data: s } = await sb.from("push_subs").select("endpoint,p256dh,auth,prefs,lang,player_id,user_id").eq("endpoint", b.endpoint).maybeSingle();
      if (!s) return json({ found: false });
      if (a === "status") return json({ found: true, prefs: s.prefs });
      if (a === "test") return json(await sendTo([s as Sub], (x) => ({ ...TX.test[lg(x.lang)](), tag: "test" })));
      const prefs = Object.fromEntries(TYPES.map((t) => [t, b.prefs?.[t] !== false]));
      const me = await who(req);
      await sb.from("push_subs").update({ prefs, lang: lg(b.lang ?? s.lang), ...(me ? { user_id: me.id, player_id: me.player_id } : {}), updated_at: new Date().toISOString() }).eq("endpoint", b.endpoint);
      return json({ ok: true, prefs });
    }

    if (a === "event" || a === "cron" || a === "fresh") {
      if (!fromDb) return json({ error: "forbidden" }, 403);
      if (a === "cron") return json(await tomorrow());
      if (a === "fresh") return json(await fresh());
      if (b.type === "lineup") return json((await once("lineup:" + b.poll)) ? await lineup(+b.poll) : { skipped: "already sent" });
      if (b.type === "live") return json((await once("live:" + (b.day || new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10)))) ? await live() : { skipped: "already sent" });
      return json({ error: "type" }, 400);
    }

    if (a === "broadcast") {
      const me = await who(req);
      if (me?.role !== "admin") return json({ error: "admin only" }, 403);
      const title = String(b.title || "").slice(0, 80), body = String(b.body || "").slice(0, 240);
      if (!title) return json({ error: "title" }, 400);
      return json(await sendTo(await subsFor("game"), () => ({ title, body, url: typeof b.url === "string" && b.url.startsWith(SITE) ? b.url : SITE, tag: "news" })));
    }
    return json({ error: "unknown action" }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: (e as Error).message }, 500);
  }
});
