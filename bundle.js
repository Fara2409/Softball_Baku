/* ==== icons.js ==== */
/* Иконки интерфейса (22.12.2026): вместо эмодзи — один линейный набор (Lucide, ISC), одна толщина, цвет текста.
   Эмодзи в подписях остаются в коде как метки: при появлении на странице заменяются на svg из M → P.
   Не трогаем: комментарии людей, газету, поздравления, новогоднее оформление, поля ввода. Картинки (canvas) не затрагиваются. */
(function(){
  'use strict';
  const P={"shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>", "banknote": "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/> <circle cx=\"12\" cy=\"12\" r=\"2\"/> <path d=\"M6 12h.01M18 12h.01\"/>", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>", "biceps-flexed": "<path d=\"M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1\"/> <path d=\"M15 14a5 5 0 0 0-7.584 2\"/> <path d=\"M9.964 6.825C8.019 7.977 9.5 13 8 15\"/>", "book-open": "<path d=\"M12 5v16\"/> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>", "calendar": "<path d=\"M8 2v3\"/> <path d=\"M16 2v3\"/> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/> <path d=\"M3 9h18\"/>", "camera": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/> <circle cx=\"12\" cy=\"13\" r=\"3\"/>", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/> <path d=\"M18 17V9\"/> <path d=\"M13 17V5\"/> <path d=\"M8 17v-3\"/>", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"m16 9-5.5 5.5L8 12\"/>", "circle-x": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"m15 9-6 6\"/> <path d=\"m9 9 6 6\"/>", "clapperboard": "<path d=\"m12.296 3.464 3.02 3.956\"/> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\"/> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/> <path d=\"m6.18 5.276 3.1 3.899\"/>", "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/> <path d=\"M12 11h4\"/> <path d=\"M12 16h4\"/> <path d=\"M8 11h.01\"/> <path d=\"M8 16h.01\"/>", "cloud-sun": "<path d=\"M12 2v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"M20 12h2\"/> <path d=\"m19.07 4.93-1.41 1.41\"/> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/>", "download": "<path d=\"M12 15V3\"/> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/> <path d=\"m7 10 5 5 5-5\"/>", "eraser": "<path d=\"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21\"/> <path d=\"m5.082 11.09 8.828 8.828\"/>", "flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>", "footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\"/> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\"/> <path d=\"M16 17h4\"/> <path d=\"M4 13h4\"/>", "gift": "<path d=\"M12 7v14\"/> <path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/> <path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/> <rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>", "hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\"/> <path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\"/> <path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\"/> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>", "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"/> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"/> <path d=\"m21 3 1 11h-2\"/> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"/> <path d=\"M3 4h8\"/>", "hourglass": "<path d=\"M5 22h14\"/> <path d=\"M5 2h14\"/> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"/> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"/>", "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/> <circle cx=\"9\" cy=\"9\" r=\"2\"/> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>", "inbox": "<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/> <path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 16v-4\"/> <path d=\"M12 8h.01\"/>", "link": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/> <path d=\"m9 15 6-6\"/>", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/> <circle cx=\"12\" cy=\"10\" r=\"3\"/>", "medal": "<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\"/> <path d=\"M11 12 5.12 2.2\"/> <path d=\"m13 12 5.88-9.8\"/> <path d=\"M8 7h8\"/> <circle cx=\"12\" cy=\"17\" r=\"5\"/> <path d=\"M12 18v-2h-.5\"/>", "megaphone": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"/> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"/> <path d=\"M8 6v8\"/>", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>", "monitor": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/> <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/> <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/> <path d=\"m15 5 4 4\"/>", "plus": "<path d=\"M5 12h14\"/> <path d=\"M12 5v14\"/>", "pointer": "<path d=\"M22 14a8 8 0 0 1-8 8\"/> <path d=\"M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2\"/> <path d=\"M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1\"/> <path d=\"M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10\"/> <path d=\"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>", "radio": "<path d=\"M16.247 7.761a6 6 0 0 1 0 8.478\"/> <path d=\"M19.075 4.933a10 10 0 0 1 0 14.134\"/> <path d=\"M4.925 19.067a10 10 0 0 1 0-14.134\"/> <path d=\"M7.753 16.239a6 6 0 0 1 0-8.478\"/> <circle cx=\"12\" cy=\"12\" r=\"2\"/>", "repeat": "<path d=\"m17 2 4 4-4 4\"/> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/> <path d=\"m7 22-4-4 4-4\"/> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>", "scale": "<path d=\"M12 3v18\"/> <path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\"/> <path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\"/> <path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\"/> <path d=\"M7 21h10\"/>", "search": "<path d=\"m21 21-4.34-4.34\"/> <circle cx=\"11\" cy=\"11\" r=\"8\"/>", "send": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/> <path d=\"M20.7 3.3 9.34 14.66\"/>", "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/> <circle cx=\"12\" cy=\"12\" r=\"3\"/>", "share": "<path d=\"M12 2v13\"/> <path d=\"m16 6-4-4-4 4\"/> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/>", "shirt": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23\"/>", "smartphone": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"/> <path d=\"M12 18h.01\"/>", "sprout": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\"/> <path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\"/> <path d=\"M5 21h14\"/>", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\"/>", "sunrise": "<path d=\"M12 3v6\"/> <path d=\"M16 17a4 4 0 0 0-8 0\"/> <path d=\"m19.07 9.93-1.41 1.41\"/> <path d=\"M2 17h2\"/> <path d=\"M20 17h2\"/> <path d=\"M22 21H2\"/> <path d=\"m4.93 9.93 1.41 1.41\"/> <path d=\"m9 6 3-3 3 3\"/>", "swords": "<path d=\"m13 19 6-6\"/> <path d=\"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5\"/> <path d=\"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586\"/> <path d=\"m16 16 4 4\"/> <path d=\"m19 21 2-2\"/> <path d=\"m5 14 4 4\"/> <path d=\"m5 21-2-2\"/> <path d=\"M7.5 16.5 4 20\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <circle cx=\"12\" cy=\"12\" r=\"6\"/> <circle cx=\"12\" cy=\"12\" r=\"2\"/>", "telescope": "<path d=\"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44\"/> <path d=\"m13.56 11.747 4.332-.924\"/> <path d=\"m16 21-3.105-6.21\"/> <path d=\"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z\"/> <path d=\"m6.158 8.633 1.114 4.456\"/> <path d=\"m8 21 3.105-6.21\"/> <circle cx=\"12\" cy=\"13\" r=\"2\"/>", "trash-2": "<path d=\"M10 11v6\"/> <path d=\"M14 11v6\"/> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/> <path d=\"M3 6h18\"/> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/> <path d=\"M12 9v4\"/> <path d=\"M12 17h.01\"/>", "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"/> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"/> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"/> <path d=\"M4 22h16\"/> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"/>", "tv": "<path d=\"m17 2-5 5-5-5\"/> <rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\"/>", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/> <circle cx=\"12\" cy=\"7\" r=\"4\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/> <circle cx=\"9\" cy=\"7\" r=\"4\"/>", "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\"/> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/>", "vote": "<path d=\"m9 12 2 2 4-4\"/> <path d=\"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5z\"/> <path d=\"M22 19H2\"/>", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>", "zap": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>", "ball": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M6.2 5.2c2.6 3.7 2.6 9.900 0 13.600M17.800 5.200c-2.600 3.700-2.600 9.900 0 13.600\"/>", "snowflake": "<path d=\"m10 20-1.25-2.5L6 18\"/> <path d=\"M10 4 8.75 6.5 6 6\"/> <path d=\"m14 20 1.25-2.5L18 18\"/> <path d=\"m14 4 1.25 2.5L18 6\"/> <path d=\"m17 21-3-6h-4\"/> <path d=\"m17 3-3 6 1.5 3\"/> <path d=\"M2 12h6.5L10 9\"/> <path d=\"m20 10-1.5 2 1.5 2\"/> <path d=\"M22 12h-6.5L14 15\"/> <path d=\"m4 10 1.5 2L4 14\"/> <path d=\"m7 21 3-6-1.5-3\"/> <path d=\"m7 3 3 6h4\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 6v6l4 2\"/>", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>", "cloud-rain": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/> <path d=\"M16 14v6\"/> <path d=\"M8 14v6\"/> <path d=\"M12 16v6\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/> <path d=\"M12 2v2\"/> <path d=\"M12 20v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"m17.66 17.66 1.41 1.41\"/> <path d=\"M2 12h2\"/> <path d=\"M20 12h2\"/> <path d=\"m6.34 17.66-1.41 1.41\"/> <path d=\"m19.07 4.93-1.41 1.41\"/>", "cloud-lightning": "<path d=\"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973\"/> <path d=\"m13 12-3 5h4l-3 5\"/>", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\"/>", "cloud-snow": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/> <path d=\"M8 15h.01\"/> <path d=\"M8 19h.01\"/> <path d=\"M12 17h.01\"/> <path d=\"M12 21h.01\"/> <path d=\"M16 15h.01\"/> <path d=\"M16 19h.01\"/>", "umbrella": "<path d=\"M12 13v7a2 2 0 0 0 4 0\"/> <path d=\"M12 2v2\"/> <path d=\"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z\"/>", "cloud-sun-rain": "<path d=\"M12 2v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"M20 12h2\"/> <path d=\"m19.07 4.93-1.41 1.41\"/> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/> <path d=\"M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24\"/> <path d=\"M11 20v2\"/> <path d=\"M7 19v2\"/>", "cloud-fog": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/> <path d=\"M16 17H7\"/> <path d=\"M17 21H9\"/>", "wind": "<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\"/> <path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\"/> <path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\"/>", "bat": "<path d=\"M4 20l3-3M5.500 18.500L15 7.500c1.500-2 4-3.800 5-2.800s-.800 3.500-2.800 5L6.500 19z\"/>"};
  const M={"🛡": "shield", "📥": "inbox", "📋": "clipboard-list", "📤": "share", "⬇": "download", "⚡": "zap", "🎬": "clapperboard", "🎥": "video", "🧭": "compass", "🔮": "telescope", "🎁": "gift", "👆": "pointer", "💪": "biceps-flexed", "💥": "flame", "🔥": "flame", "🔁": "repeat", "🧤": "hand", "✋": "hand", "💰": "wallet", "🏆": "trophy", "🔔": "bell", "📣": "megaphone", "📢": "megaphone", "⚖": "scale", "📅": "calendar", "🗑": "trash-2", "🏅": "medal", "✅": "circle-check", "❌": "circle-x", "⚠": "triangle-alert", "🔗": "link", "📝": "pencil", "⚙": "settings", "➕": "plus", "📩": "mail", "📟": "monitor", "💬": "message-circle", "📍": "map-pin", "💸": "banknote", "🧢": "shirt", "👨": "users", "👤": "user", "📲": "smartphone", "📱": "smartphone", "📊": "chart-column", "🔍": "search", "⚔": "swords", "📖": "book-open", "🛠": "wrench", "📷": "camera", "📸": "camera", "🔴": "radio", "⭐": "star", "🖼": "image", "🎯": "target", "🤝": "handshake", "🧪": "send", "✨": "info", "🌱": "sprout", "🏃": "footprints", "🗳": "vote", "🔒": "lock", "🌤": "cloud-sun", "⏳": "hourglass", "🌅": "sunrise", "📺": "tv", "🧹": "eraser", "⚾": "ball", "🚀": "zap", "🌙": "moon", "☀": "sun", "🌞": "sun", "⛅": "cloud-sun", "🌦": "cloud-sun-rain", "🌧": "cloud-rain", "🌨": "cloud-snow", "❄": "snowflake", "⛈": "cloud-lightning", "🌫": "cloud-fog", "☁": "cloud", "☔": "umbrella", "💨": "wind", "🕗": "clock", "📆": "calendar", "🏏": "bat"};
  const SKIP='textarea,input,option,select,script,style,title,svg,.cm-list,.cm-t,.cm-form,[contenteditable],.np-wrap,[class^="np-"],[class^="bd-"],[class^="xm-"],[class^="cd-"],.fd-box';
  const RE=/(\p{Extended_Pictographic})(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu;
  window.IC=(n,s)=>`<svg class="ic" viewBox="0 0 24 24"${s?` style="width:${s}px;height:${s}px"`:''} fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||''}</svg>`;
  function text(n){
    const v=n.nodeValue; if(!v||v.length>600) return; RE.lastIndex=0; if(!RE.test(v)) return; const el=n.parentElement; if(!el||el.closest(SKIP)) return;
    RE.lastIndex=0; let i=0,m,hit=false; const f=document.createDocumentFragment();
    while((m=RE.exec(v))){ const k=M[m[1]]; if(!k) continue; hit=true; if(m.index>i) f.append(v.slice(i,m.index)); const t=document.createElement('template'); t.innerHTML=IC(k); f.append(t.content); i=m.index+m[0].length; }
    if(!hit) return; if(i<v.length) f.append(v.slice(i)); n.replaceWith(f);
  }
  function walk(r){ if(r.nodeType===3) return text(r); if(r.nodeType!==1||r.closest(SKIP)) return; const w=document.createTreeWalker(r,4), a=[]; while(w.nextNode()) a.push(w.currentNode); a.forEach(text); }
  const start=()=>{ walk(document.body); new MutationObserver(ms=>{ for(const m of ms) for(const n of m.addedNodes) if(n.isConnected) walk(n); }).observe(document.body,{childList:true,subtree:true}); };
  if(document.body) start(); else document.addEventListener('DOMContentLoaded',start);
})();
;
/* ==== install.js ==== */
/* «Открой как приложение»: кнопка в footer, баннер на телефоне и гайд для iPhone и Android.
   Не показывается, если сайт уже открыт как приложение (с экрана «Домой»). */
(function(){
const TX={
 ru:{btn:'Открой как приложение',banner:'Добавь Softball Baku на экран телефона',bannerGo:'Как?',
  title:'Softball Baku как приложение',sub:'Иконка на экране телефона, сайт открывается на весь экран, без адресной строки. Ничего скачивать из магазина не нужно.',
  install:'Установить',installHint:'Телефон сам предложит добавить иконку.',
  ios:[['Открой сайт в <b>Safari</b>','Если ссылка открылась внутри WhatsApp, нажми ⋯ или значок компаса и выбери «Открыть в Safari».'],
       ['Нажми <b>«Поделиться»</b> {share}','Кнопка внизу экрана (на iPad — сверху).'],
       ['Выбери <b>«На экран „Домой“»</b> {plus}','Если пункта не видно, пролистай список вниз.'],
       ['Нажми <b>«Добавить»</b>','Иконка Softball Baku появится на экране телефона.']],
  and:[['Открой сайт в <b>Chrome</b>','Если ссылка открылась внутри WhatsApp, нажми ⋮ и выбери «Открыть в Chrome».'],
       ['Нажми <b>меню</b> {dots}','Три точки в правом верхнем углу.'],
       ['Выбери <b>«Добавить на главный экран»</b> или <b>«Установить приложение»</b>','Название пункта зависит от версии Chrome.'],
       ['Нажми <b>«Установить»</b>','Иконка Softball Baku появится на экране телефона.']],
  done:'Готово! Теперь открывай Softball Baku с иконки.',already:'Сайт уже открыт как приложение 👍',close:'Понятно'},
 az:{btn:'Tətbiq kimi aç',banner:'Softball Baku-nu telefon ekranına əlavə et',bannerGo:'Necə?',
  title:'Softball Baku tətbiq kimi',sub:'Telefon ekranında ikon, sayt tam ekranda açılır, ünvan sətri olmadan. Mağazadan heç nə yükləmək lazım deyil.',
  install:'Quraşdır',installHint:'Telefon özü ikon əlavə etməyi təklif edəcək.',
  ios:[['Saytı <b>Safari</b>-də aç','Link WhatsApp-ın içində açılıbsa, ⋯ və ya kompas işarəsinə bas və «Safari-də aç» seç.'],
       ['<b>«Paylaş»</b> düyməsinə bas {share}','Düymə ekranın aşağısındadır (iPad-də — yuxarıda).'],
       ['<b>«Əsas ekrana əlavə et»</b> seç {plus}','Görünmürsə, siyahını aşağı sürüşdür.'],
       ['<b>«Əlavə et»</b> düyməsinə bas','Softball Baku ikonu telefon ekranında görünəcək.']],
  and:[['Saytı <b>Chrome</b>-da aç','Link WhatsApp-ın içində açılıbsa, ⋮ bas və «Chrome-da aç» seç.'],
       ['<b>Menyuya</b> bas {dots}','Sağ yuxarı küncdə üç nöqtə.'],
       ['<b>«Əsas ekrana əlavə et»</b> və ya <b>«Tətbiqi quraşdır»</b> seç','Bəndin adı Chrome versiyasından asılıdır.'],
       ['<b>«Quraşdır»</b> düyməsinə bas','Softball Baku ikonu telefon ekranında görünəcək.']],
  done:'Hazırdır! İndi Softball Baku-nu ikondan aç.',already:'Sayt artıq tətbiq kimi açılıb 👍',close:'Aydındır'},
 en:{btn:'Open as an app',banner:'Add Softball Baku to your home screen',bannerGo:'How?',
  title:'Softball Baku as an app',sub:'An icon on your phone, full screen, no address bar. Nothing to download from a store.',
  install:'Install',installHint:'Your phone will offer to add the icon.',
  ios:[['Open the site in <b>Safari</b>','If the link opened inside WhatsApp, tap ⋯ or the compass icon and choose “Open in Safari”.'],
       ['Tap <b>Share</b> {share}','The button at the bottom of the screen (at the top on iPad).'],
       ['Choose <b>Add to Home Screen</b> {plus}','If you don’t see it, scroll the list down.'],
       ['Tap <b>Add</b>','The Softball Baku icon appears on your home screen.']],
  and:[['Open the site in <b>Chrome</b>','If the link opened inside WhatsApp, tap ⋮ and choose “Open in Chrome”.'],
       ['Tap the <b>menu</b> {dots}','Three dots in the top right corner.'],
       ['Choose <b>Add to Home screen</b> or <b>Install app</b>','The wording depends on your Chrome version.'],
       ['Tap <b>Install</b>','The Softball Baku icon appears on your home screen.']],
  done:'Done! Open Softball Baku from the icon.',already:'The site is already open as an app 👍',close:'Got it'}
};
const tx=()=>TX[(typeof LANG!=='undefined'&&TX[LANG])?LANG:'az'];
const ICO={
 share:'<svg viewBox="0 0 24 24" class="ia-ic"><path d="M12 3v12M8 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11H5v10h14V11h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 plus:'<svg viewBox="0 0 24 24" class="ia-ic"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 dots:'<svg viewBox="0 0 24 24" class="ia-ic"><circle cx="12" cy="5" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="19" r="2" fill="currentColor"/></svg>',
 phone:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 18.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 apple:'<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9C6.1 7 4.5 8 3.6 9.5c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.3-.1 1.7-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3-2.5 1-1.4 1.4-2.8 1.4-2.8s-2.6-1-2.6-4.3zM14 5.3c.7-.8 1.2-2 1-3.2-1 0-2.3.7-3 1.5-.7.7-1.2 1.9-1.1 3.1 1.2.1 2.4-.6 3.1-1.4z"/></svg>',
 android:'<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M17.6 9.5l1.6-2.8a.4.4 0 00-.7-.4l-1.6 2.8a9.6 9.6 0 00-9.8 0L5.5 6.3a.4.4 0 00-.7.4l1.6 2.8A8.9 8.9 0 002 16.6h20a8.9 8.9 0 00-4.4-7.1zM7.5 14a1 1 0 110-2 1 1 0 010 2zm9 0a1 1 0 110-2 1 1 0 010 2z"/></svg>'
};
const ua=navigator.userAgent||'';
const isIOS=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isAndroid=/Android/.test(ua);
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let deferred=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;});
window.addEventListener('appinstalled',()=>{deferred=null;hideBanner();});

const css=`
.ia-btn{display:inline-flex;align-items:center;gap:8px;margin:12px 0 4px;padding:10px 16px;border-radius:999px;border:1px solid rgba(239,159,39,.55);
 background:linear-gradient(135deg,rgba(239,159,39,.22),rgba(216,90,48,.18));color:var(--text);font-weight:700;font-size:14px;line-height:1.1;font-family:inherit;cursor:pointer;transition:transform .15s,border-color .15s}
.ia-btn:hover{transform:translateY(-1px);border-color:var(--amber)}
.ia-btn svg{color:var(--amber)}
.ia-modal{position:fixed;inset:0;z-index:95;background:rgba(3,8,15,.8);display:flex;align-items:flex-end;justify-content:center;padding:12px}
@media(min-width:640px){.ia-modal{align-items:center}}
.ia-sheet{width:min(440px,100%);max-height:92vh;overflow:auto;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:22px 20px 18px;position:relative;animation:iaUp .22s ease-out}
@keyframes iaUp{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
.ia-x{position:absolute;top:10px;right:12px;background:none;border:0;color:var(--muted);font-size:24px;cursor:pointer;line-height:1}
.ia-head{display:flex;gap:14px;align-items:center;margin-bottom:8px}
.ia-head img{width:56px;height:56px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.4)}
.ia-head h3{margin:0;font-size:19px}
.ia-sub{color:var(--muted);font-size:14px;line-height:1.45;margin:6px 0 14px}
.ia-tabs{display:flex;gap:6px;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:4px;margin-bottom:14px}
.ia-tabs button{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:9px;border:0;border-radius:9px;background:none;color:var(--muted);font-weight:700;font-size:14px;line-height:1.1;font-family:inherit;cursor:pointer}
.ia-tabs button.on{background:var(--panel2);color:var(--text)}
.ia-steps{list-style:none;margin:0;padding:0;counter-reset:s}
.ia-steps li{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--line)}
.ia-steps li:first-child{border-top:0}
.ia-steps li::before{counter-increment:s;content:counter(s);flex:none;width:28px;height:28px;border-radius:50%;background:var(--amber);color:#1a1205;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}
.ia-steps b{color:var(--text)}
.ia-steps .t{font-size:15px;line-height:1.35}
.ia-steps .d{color:var(--muted);font-size:13px;line-height:1.4;margin-top:3px}
.ia-ic{width:20px;height:20px;vertical-align:-4px;margin-left:4px;color:var(--amber)}
.ia-native{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:12px;display:flex;align-items:center;gap:12px}
.ia-native span{color:var(--muted);font-size:13px;flex:1}
.ia-go{padding:10px 18px;border-radius:10px;border:0;background:var(--amber);color:#1a1205;font-weight:800;font-size:14px;line-height:1.1;font-family:inherit;cursor:pointer}
.ia-done{margin-top:12px;padding:10px 12px;border-radius:10px;background:rgba(47,174,102,.12);color:#8fe0b0;font-size:13px}
.ia-ok{width:100%;margin-top:14px;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);color:var(--text);font-weight:700;font-size:15px;line-height:1.1;font-family:inherit;cursor:pointer}
.ia-banner{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;
 background:rgba(15,27,45,.97);border:1px solid rgba(239,159,39,.5);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.45);animation:iaUp .25s ease-out;max-width:520px;margin:0 auto}
.ia-banner img{width:34px;height:34px;border-radius:9px}
.ia-banner span{flex:1;font-size:13.5px;font-weight:600;line-height:1.3}
.ia-banner .ia-go{padding:8px 14px}
.ia-banner .ia-bx{background:none;border:0;color:var(--muted);font-size:20px;cursor:pointer;padding:0 4px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

window.installBtnHTML=()=>standalone()?'':`<button class="ia-btn" type="button" onclick="openInstall()">${ICO.phone}${tx().btn}</button>`;

function steps(list){return `<ol class="ia-steps">${list.map(([t,d])=>`<li><div><div class="t">${t.replace(/\{(\w+)\}/g,(m,k)=>ICO[k]||'')}</div><div class="d">${d}</div></div></li>`).join('')}</ol>`;}
window.openInstall=function(os){
  hideBanner();
  const X=tx(); os=os||(isAndroid?'and':'ios');
  document.querySelector('.ia-modal')?.remove();
  const m=document.createElement('div'); m.className='ia-modal';
  const body=standalone()?`<div class="ia-done">${X.already}</div>`:
    `${deferred&&os==='and'?`<div class="ia-native"><span>${X.installHint}</span><button class="ia-go" data-act="native">${X.install}</button></div>`:''}
     <div class="ia-tabs"><button data-os="ios" class="${os==='ios'?'on':''}">${ICO.apple}iPhone</button><button data-os="and" class="${os==='and'?'on':''}">${ICO.android}Android</button></div>
     ${steps(os==='ios'?X.ios:X.and)}<div class="ia-done">${X.done}</div>`;
  m.innerHTML=`<div class="ia-sheet" role="dialog" aria-modal="true" aria-label="${X.title}"><button class="ia-x" aria-label="×" data-act="close">×</button>
    <div class="ia-head"><img src="icons/icon-192.png" alt=""><h3>${X.title}</h3></div><p class="ia-sub">${X.sub}</p>${body}
    <button class="ia-ok" data-act="close">${X.close}</button></div>`;
  m.addEventListener('click',async e=>{
    const t=e.target.closest('[data-act],[data-os]');
    if(e.target===m||(t&&t.dataset.act==='close')){m.remove();return;}
    if(t&&t.dataset.os){openInstall(t.dataset.os);return;}
    if(t&&t.dataset.act==='native'&&deferred){deferred.prompt();try{await deferred.userChoice;}catch(_){}deferred=null;m.remove();}
  });
  document.body.appendChild(m);
};
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.ia-modal')?.remove();});

/* Баннер: только на телефоне, не в режиме приложения, не в демо; после «×» не показывается 30 дней. */
const KEY='ia-banner-hidden';
function hideBanner(){document.querySelector('.ia-banner')?.remove();}
function showBanner(){
  if(standalone()||!(isIOS||isAndroid)||/[?&]demo=1/.test(location.search)) return;
  try{const v=+localStorage.getItem(KEY)||0; if(Date.now()-v<30*864e5) return;}catch(_){}
  if(document.querySelector('.ia-banner,.ia-modal,.cl-modal,.modal')){setTimeout(showBanner,5000);return;}
  if(location.hash==='#live') return;
  const X=tx(), b=document.createElement('div'); b.className='ia-banner';
  b.innerHTML=`<img src="icons/icon-192.png" alt=""><span>${X.banner}</span><button class="ia-go">${X.bannerGo}</button><button class="ia-bx" aria-label="×">×</button>`;
  b.querySelector('.ia-go').onclick=()=>openInstall();
  b.querySelector('.ia-bx').onclick=()=>{try{localStorage.setItem(KEY,Date.now())}catch(_){}hideBanner();};
  document.body.appendChild(b);
}
setTimeout(showBanner,4000);
})();
;
/* ==== app.js ==== */
// Softball Baku — статистика игроков.
// Данные: data/index.json (сезон и список игр), data/players.json (состав), data/games/*.json (протоколы игр).

/* ---------- Языки ---------- */
const I18N={
  ru:{rating:'Рейтинг',games:'Игры',players:'Игроки',lastGame:'Последняя игра',potg:'Игрок матча',leaders:'Лидеры сезона',perSeason:y=>`Сезон ${y}`,perOff:y=>`Межсезонье ${y}`,leadersOff:y=>`Лидеры межсезонья ${y}`,offChip:'межсезонье',seasonNoGames:'Сезон ещё не начался — статистика тестовых игр во вкладке «Межсезонье».',avgPerGame:'средний рейтинг за игру',
    table:'Рейтинг игроков',qualSep:n=>`Для попадания в рейтинг нужно минимум ${n} ${plural('ru',n)}`,fewG:(g,n)=>`мало игр: ${g} из ${n}`,podWait:n=>`Подиум появится, когда кто-то сыграет ${n} ${plural('ru',n)}.`,qualHint:n=>`в рейтинге — от ${n} ${plural('ru',n)} · нажмите на столбец для сортировки`,player:'Игрок',position:'Позиция',pos:'Поз.',
    youtube:'Смотреть на YouTube',boxscore:'Протокол игры',season:'Сезон',avgRating:'Средний рейтинг',rOff:'Нападение',rDef:'Защита',rOffS:'Нап.',rDefS:'Защ.',rSplit:b=>`старт ${b} + очки за нападение и защиту в среднем за игру`,noRating:'Рейтинг появится после первой игры',
    G:'Игры',W:'Победы',WL:'В-П',R:'Раны',PO:'Ауты в защите',pitching:'Подача',pitchHint:'очки питчера за подачу',pG:'Игр на подаче',pK:'Страйк-ауты',pBB:'BB отбивающим',pFO:'Флай-ауты после подачи',pGO:'Граунд-ауты после подачи',pTQ:'Быстрых иннингов (меньше 6 отбивающих)',pTE:'Очки за темп иннингов',pTH:'темп: +0.03 за отбивающего меньше 6, −0.03 за каждого больше (попавшие по ошибке защиты не считаются)',pPts:'Очки за подачу',byGame:'Рейтинг по играм',dashed:'пунктир — среднее за сезон',avgLbl:'среднее',allGames:'Все игры',
    date:'Дата',team:'Команда',result:'Итог',win:'Победа',loss:'Поражение',tie:'Ничья',winL:'победа',lossL:'поражение',tieL:'ничья',runs:'ран',
    seasonStarts:d=>`Сезон ${d.season} стартует ${d.start}`,daysLeft:n=>`До старта ${n} ${pluralDays('ru',n)}`,seasonGames:'Игры сезона',
    noGames:'Игр пока нет. Первая игра сезона появится здесь.',noStats:'Статистика появится после первой игры сезона.',mainPos:'основная позиция',rookie:'Новичок',rookieHint:(n,k)=>`Новичок: станет игроком после ${k} игр · сыграно ${n} из ${k}`,
    roster:'Состав',openProfile:'Открыть профиль',title:'софтбол и бейсбол в Баку | Baseball Baku',tagline:'Любительский софтбол в Баку. Рейтинг игроков, статистика и ролики каждой игры.',site:'Сайт',watch:'Смотреть',where:'Где играем',mapOpen:'Открыть в Google Maps',lastVideo:'Последняя игра на YouTube',channel:'Наш YouTube-канал',tiktok:'Мы в TikTok',place:'Амирджан, Баку, Азербайджан',seasonPill:d=>`Сезон ${d.season} · старт ${d.start}`,language:'Язык',firstGame:'Первая игра',videoSoon:'Видео скоро',final:'Итог',notFound:'Не найдено',loadErr:'Не удалось загрузить данные',footer:'рейтинг считается автоматически после каждой игры',mvp:'MVP',city:'Баку'},
  az:{rating:'Reytinq',games:'Oyunlar',players:'Oyunçular',lastGame:'Son oyun',potg:'Oyunun ən yaxşısı',leaders:'Mövsümün liderləri',perSeason:y=>`${y} mövsümü`,perOff:y=>`Mövsümlərarası ${y}`,leadersOff:y=>`Mövsümlərarası liderlər ${y}`,offChip:'mövsümlərarası',seasonNoGames:'Mövsüm hələ başlamayıb — sınaq oyunlarının statistikası «Mövsümlərarası» bölməsindədir.',avgPerGame:'oyun başına orta reytinq',
    table:'Oyunçuların reytinqi',qualSep:n=>`Reytinqə düşmək üçün ən azı ${n} oyun lazımdır`,fewG:(g,n)=>`az oyun: ${g} / ${n}`,podWait:n=>`Kimsə ${n} oyun oynayanda podium görünəcək.`,qualHint:n=>`reytinqdə — ən azı ${n} oyun · sıralamaq üçün sütuna toxunun`,player:'Oyunçu',position:'Mövqe',pos:'Mövqe',
    youtube:'YouTube-da izlə',boxscore:'Oyun protokolu',season:'Mövsüm',avgRating:'Orta reytinq',rOff:'Hücum',rDef:'Müdafiə',rOffS:'Hüc.',rDefS:'Müd.',rSplit:b=>`başlanğıc ${b} + oyun başına orta hücum və müdafiə balları`,noRating:'Reytinq ilk oyundan sonra görünəcək',
    G:'Oyunlar',W:'Qələbələr',WL:'Q-M',R:'Ranlar',PO:'Müdafiədə autlar',pitching:'Atış',pitchHint:'pitçerin atış xalları',pG:'Atışda oyunlar',pK:'Strayk-autlar',pBB:'Vuruşçuya BB',pFO:'Atışdan sonra flay-autlar',pGO:'Atışdan sonra qraund-autlar',pTQ:'Sürətli inninqlər (6-dan az vuruşçu)',pTE:'İnninq tempi xalları',pTH:'temp: 6-dan az hər vuruşçu +0.03, artıq hər biri −0.03 (müdafiə səhvi ilə çıxanlar sayılmır)',pPts:'Atış xalları',byGame:'Oyunlar üzrə reytinq',dashed:'qırıq xətt — mövsüm ortalaması',avgLbl:'orta',allGames:'Bütün oyunlar',
    date:'Tarix',team:'Komanda',result:'Nəticə',win:'Qələbə',loss:'Məğlubiyyət',tie:'Heç-heçə',winL:'qələbə',lossL:'məğlubiyyət',tieL:'heç-heçə',runs:'ran',
    seasonStarts:d=>`${d.season} mövsümü ${d.start} başlayır`,daysLeft:n=>`Başlanğıca ${n} gün qalıb`,seasonGames:'Mövsümün oyunları',
    noGames:'Hələ oyun yoxdur. Mövsümün ilk oyunu burada görünəcək.',noStats:'Statistika mövsümün ilk oyunundan sonra görünəcək.',mainPos:'əsas mövqe',rookie:'Yeni oyunçu',rookieHint:(n,k)=>`Yeni oyunçu: ${k} oyundan sonra əsas heyətə keçəcək · oynanılıb ${n} / ${k}`,
    roster:'Heyət',openProfile:'Profilə bax',title:'Bakıda softbol və beysbol | Baseball Baku',tagline:'Bakıda həvəskar softbol. Oyunçuların reytinqi, statistika və hər oyunun videosu.',site:'Sayt',watch:'İzlə',where:'Harada oynayırıq',mapOpen:'Google Maps-də aç',lastVideo:'Son oyun YouTube-da',channel:'YouTube kanalımız',tiktok:'TikTok-da biz',place:'Əmircan, Bakı, Azərbaycan',seasonPill:d=>`${d.season} mövsümü · ${d.start}`,language:'Dil',firstGame:'İlk oyun',videoSoon:'Video tezliklə',final:'Yekun',notFound:'Tapılmadı',loadErr:'Məlumatları yükləmək alınmadı',footer:'reytinq hər oyundan sonra avtomatik hesablanır',mvp:'MVP',city:'Bakı'},
  en:{rating:'Ratings',games:'Games',players:'Players',lastGame:'Last game',potg:'Player of the game',leaders:'Season leaders',perSeason:y=>`Season ${y}`,perOff:y=>`Off-season ${y}`,leadersOff:y=>`Off-season leaders ${y}`,offChip:'off-season',seasonNoGames:'The season hasn’t started yet — test games are under “Off-season”.',avgPerGame:'average rating per game',
    table:'Player ratings',qualSep:n=>`At least ${n} games are needed to enter the rating`,fewG:(g,n)=>`few games: ${g} of ${n}`,podWait:n=>`The podium appears once someone has played ${n} ${plural('en',n)}.`,qualHint:n=>`qualified — ${n}+ ${plural('en',n)} · click a column to sort`,player:'Player',position:'Position',pos:'Pos',
    youtube:'Watch on YouTube',boxscore:'Box score',season:'Season',avgRating:'Average rating',rOff:'Offense',rDef:'Defense',rOffS:'Off.',rDefS:'Def.',rSplit:b=>`start ${b} + average offense and defense points per game`,noRating:'Rating appears after the first game',
    G:'Games',W:'Wins',WL:'W-L',R:'Runs',PO:'Putouts',pitching:'Pitching',pitchHint:'pitcher points for pitching',pG:'Games pitched',pK:'Strikeouts',pBB:'Walks allowed',pFO:'Flyouts off his pitch',pGO:'Groundouts off his pitch',pTQ:'Quick innings (fewer than 6 batters)',pTE:'Inning tempo points',pTH:'tempo: +0.03 per batter under 6, −0.03 per batter over (reached on error not counted)',pPts:'Pitching points',byGame:'Rating by game',dashed:'dashed line — season average',avgLbl:'avg',allGames:'Game log',
    date:'Date',team:'Team',result:'Result',win:'Win',loss:'Loss',tie:'Tie',winL:'win',lossL:'loss',tieL:'tie',runs:'runs',
    seasonStarts:d=>`Season ${d.season} starts ${d.start}`,daysLeft:n=>`${n} ${n===1?'day':'days'} to go`,seasonGames:'Season games',
    noGames:'No games yet. The first game of the season will appear here.',noStats:'Stats will appear after the first game of the season.',mainPos:'primary position',rookie:'Rookie',rookieHint:(n,k)=>`Rookie: becomes a full player after ${k} games · played ${n} of ${k}`,
    roster:'Roster',openProfile:'View profile',title:'softball & baseball in Baku',tagline:'Amateur softball in Baku. Player ratings, stats and a video of every game.',site:'Site',watch:'Watch',where:'Where we play',mapOpen:'Open in Google Maps',lastVideo:'Latest game on YouTube',channel:'Our YouTube channel',tiktok:'Follow us on TikTok',place:'Amirajan, Baku, Azerbaijan',seasonPill:d=>`Season ${d.season} · from ${d.start}`,language:'Language',firstGame:'First game',videoSoon:'Video coming soon',final:'Final',notFound:'Not found',loadErr:'Could not load data',footer:'ratings are calculated automatically after every game',mvp:'MVP',city:'Baku'}
};
const POS_NAMES={
  ru:{P:'Питчер',C:'Кэтчер','1B':'1-я база','2B':'2-я база','3B':'3-я база',SS:'Шортстоп',LF:'Левый аутфилд',LCF:'Левый центр',CF:'Центральный аутфилд',SF:'Шорт-филдер (между полем и квадратом)',RCF:'Правый центр',RF:'Правый аутфилд'},
  az:{P:'Pitçer',C:'Ketçer','1B':'1-ci baza','2B':'2-ci baza','3B':'3-cü baza',SS:'Şortstop',LF:'Sol autfild',LCF:'Sol-mərkəz autfild',CF:'Mərkəzi autfild',SF:'Şort-filder (autfild ilə kvadrat arası)',RCF:'Sağ-mərkəz autfild',RF:'Sağ autfild'},
  en:{P:'Pitcher',C:'Catcher','1B':'First base','2B':'Second base','3B':'Third base',SS:'Shortstop',LF:'Left field',LCF:'Left-center field',CF:'Center field',SF:'Short fielder',RCF:'Right-center field',RF:'Right field'}
};
const LOCALE={ru:'ru-RU',az:'az-Latn-AZ',en:'en-GB'};
function plural(l,n){ if(l==='en') return n===1?'game':'games'; if(l==='az') return 'oyun';
  const m10=n%10,m100=n%100; return m10===1&&m100!==11?'игра':m10>=2&&m10<=4&&(m100<12||m100>14)?'игры':'игр'; }
function pluralDays(l,n){const m10=n%10,m100=n%100; return m10===1&&m100!==11?'день':m10>=2&&m10<=4&&(m100<12||m100>14)?'дня':'дней';}
let LANG='az';
try{ const s=localStorage.getItem('lang'); if(I18N[s]) LANG=s; }catch(e){}
const T=k=>I18N[LANG][k];

/* ---------- Логотип: бейсбольный мяч (крутится при наведении) ---------- */
const BALL_SEAM='M19 16C39 34 39 66 19 84 M81 16C61 34 61 66 81 84', BALL_ST='M19.3 22.2L23.3 22.3M25.8 16.9L25.1 20.8M22.9 26.9L26.8 27.5M30.1 22.5L28.9 26.3M25.8 31.9L29.5 33.1M33.5 28.6L31.7 32.1M27.9 37.2L31.4 38.9M36.0 35.0L33.8 38.3M29.2 42.7L32.5 44.9M37.5 41.6L34.9 44.6M29.8 48.4L32.8 51.0M38.2 48.4L35.2 51.0M29.6 54.1L32.3 57.1M38.0 55.2L34.6 57.4M28.7 59.7L30.9 63.0M36.8 61.9L33.2 63.7M27.0 65.2L28.8 68.8M34.7 68.5L31.0 69.7M24.6 70.4L25.8 74.2M31.8 74.8L27.8 75.4M21.4 75.3L22.0 79.2M27.8 80.7L23.9 80.8M74.2 16.9L74.9 20.8M80.7 22.2L76.7 22.3M69.9 22.5L71.1 26.3M77.1 26.9L73.2 27.5M66.5 28.6L68.3 32.1M74.2 31.9L70.5 33.1M64.0 35.0L66.2 38.3M72.1 37.2L68.6 38.9M62.5 41.6L65.1 44.6M70.8 42.7L67.5 44.9M61.8 48.4L64.8 51.0M70.2 48.4L67.2 51.0M62.0 55.2L65.4 57.4M70.4 54.1L67.7 57.1M63.2 61.9L66.8 63.7M71.3 59.7L69.1 63.0M65.3 68.5L69.0 69.7M73.0 65.2L71.2 68.8M68.2 74.8L72.2 75.4M75.4 70.4L74.2 74.2M72.2 80.7L76.1 80.8M78.6 75.3L78.0 79.2';
let _ballN=0;
function ballSVG(){ const i='b'+(++_ballN);
  return `<svg class="ball" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${i}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#f1ede4"/><stop offset="1" stop-color="#c9c2b3"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#${i})"/><g fill="none" stroke-linecap="round"><path d="${BALL_SEAM}" stroke="#c9302c" stroke-width="2.4" opacity=".55"/><path d="${BALL_ST}" stroke="#d2312b" stroke-width="3.6"/></g></svg>`; }
/* ---------- Performance score (0–10) ---------- */
// Формула v3 (07.11.2026). Абсолютная шкала: BASE + бита + защита (без бонуса за победу), предел 3–10.
// Ноябрь–декабрь 2026: тестовые игры, калибруем BASE и веса (цель: средний игрок ≈ 6.5).
// С 1 января 2027 формула заморожена на весь сезон.
// Защита: PO делится по типу розыгрыша:
//   FPO: сам сделал аут (поймал флай или аут по земле без передачи, напр. 1B сам наступил на базу)
//   PO кэтчера за страйк-аут (KPO) в рейтинг не идёт
//   остальные PO: принял бросок в цепочке (6-3 → PO первому бейсмену)
// PK: страйк-аут, пока этот игрок подавал (питчер), +0.25 (с 24.11.2026, было +0.2); PBB: уок, пока подавал, −0.05 (14.12.2026; было −0.1 с 09.11 — уок и так ухудшает темп иннинга)
// ROE: бьющий попал на базу по ошибке защиты, +0.15 (как уок), аутом не считается
// Кражи баз в нашей игре нет, в рейтинг не идут.
const BASE=6.0;
const W={'1B':.2,'2B':.4,'3B':.6,HR:.8,BB:.15,ROE:.15,FC:-.1,SAC:.05,R:.07,RBI:.1,OUT:-.25,K:-.35,
  FPO:.2,A:.1,RPO:.07,PK:.25,PBB:-.05,E:-.2,E2:-.25,E3:-.3,OFPO:.2,OFF2:.25,OFF3:.3,OFA:.2,OFPOS:.15,CPOS:.2,RA:.07,HA:.03,HPO:.2,BRE:-.2,PFO:0,PGO:0,TUP:.03,TDN:-.03,TNORM:6,TMIN:-.3}; // ТЕМП ИННИНГА питчеру (03.12.2026): отбивающих в полуиннинге без попавших по ошибке защиты (ROE) меньше 6 — +0.03 за каждого, больше 6 — −0.03 за каждого (03.12: +0.1/−0.05 → ±0.05 → ±0.02 → ±0.04 → +0.04/−0.03; 14.12: ±0.03); не меньше −0.3 за иннинг; незаконченный иннинг — только минус; // PFO/PGO (флай-/граунд-аут после подачи) — 0 с 03.12.2026: убраны решением пользователя, питчера награждает темп иннинга (было +0.02 с 01.12 / 03.12); поля в box остаются как статистика; // 01.12.2026: R .1→.07, RBI .15→.1 (раны/RBI зависят от команды, в 20:19 перекос), бонус кэтчеру CPOS .15→.25 (03.12: .25→.2); // BRE: явная ошибка бегуна на базах −0.2, только виновнику (01.12.2026, решение пользователя); // 26.11.2026: передача на аут A +0.1 (во всех играх, было +0.13); если мяч получил от партнёра — RA +0.07, а помощнику (первым обработал и отдал, в т.ч. филдеру) — HA +0.03; // CPOS: бонус кэтчеру за позицию +0.15 за игру (16.11.2026); HPO: кэтчер поймал бросок и выбил бегуна на доме +0.2 вместо +0.07 (26.11.2026); // 16.11.2026 баланс аутфилда: филдер (LF/CF/RF/LCF/RCF) — флай-аут по самому дальнему бегуну: пусто или 1-я база +0.2, 2-я +0.25 (OFF2 в box), 3-я +0.3 (OFF3), передача на аут +0.2, бонус за позицию +0.15 за игру; // 13.11.2026: ошибка по числу баз, отданных самому дальнему бегуну: 1 база −0.2, 2 базы −0.25, 3+ базы −0.3 (E2/E3 в box; остальные E — по 1 базе) // 12.11.2026: R .1, RBI .15 (меньше зависимость от команды), FPO .2, A .13, принятый бросок .07 (защита весомее) // E −0.2 с 09.11.2026 (было −0.4) // бонуса за победу нет (убран 07.11.2026)
const OF_POS=new Set(['LF','CF','RF','LCF','RCF','SF']);   // SF — между полем и квадратом, считается полевым (22.11.2026)
// Цена ошибки по позициям (26.11.2026): ошибка = EK × средняя цена удачного розыгрыша своей позиции,
// ×1.25 за 2 базы, ×1.5 за 3+. EK подбирается так, чтобы общий штраф по лиге был как при −0.2/−0.25/−0.3.
// Считается сама по играм межсезонья (до S.start): после каждой такой игры цены уточняются, с 1 января — заморожены.
// Позиции с малым числом розыгрышей (< 10, напр. C) — обычная цена −0.2.
const EPOS={};
const posGrp=pos=>{const p=String(pos||'').split(/[\/,\s]/)[0];return OF_POS.has(p)?'OF':p};
function calibrateErr(games,start){
  const G={};let cur=0;
  for(const g of games){ if(start&&g.date>=start) continue;
    for(const b of g.box||[]){ const k=posGrp(b.pos),of=k==='OF',x=G[k]=G[k]||{pl:0,pts:0,eu:0};
      const fpo=b.FPO||0,rpo=Math.max(0,(b.PO||0)-fpo-(b.KPO||0)),A=b.A||0,o2=b.OFF2||0,o3=b.OFF3||0;
      x.pl+=fpo+rpo+A; x.pts+=(of?W.OFPO*(fpo-o2-o3)+W.OFF2*o2+W.OFF3*o3+W.OFA*A:W.FPO*fpo+W.A*A)+W.RPO*rpo;
      const e1=(b.E||0)-(b.E2||0)-(b.E3||0),e2=b.E2||0,e3=b.E3||0; x.eu+=e1+1.25*e2+1.5*e3; cur+=W.E*e1+W.E2*e2+W.E3*e3; } }
  let units=0; for(const k in G){ const x=G[k]; x.avg=x.pl>=10?x.pts/x.pl:null; units+=x.eu*(x.avg??-W.E); }
  const EK=units>0?-cur/units:0;
  for(const k in EPOS) delete EPOS[k];
  for(const k in G) if(G[k].avg!=null&&EK>0) EPOS[k]=Math.round(EK*G[k].avg*100)/100;
  EPOS._k=Math.round(EK*100)/100; return EPOS;
}
const errUnit=pos=>EPOS[posGrp(pos)]??-W.E; // цена ошибки на 1 базу (положительное число)
/* b.EALT {позиция: единицы ошибок} — ошибки, сделанные не на основной позиции (play.epos), считаются по цене той позиции (21.12.2026) */
function errCost(b){ const u=((b.E||0)-(b.E2||0)-(b.E3||0))+1.25*(b.E2||0)+1.5*(b.E3||0); let a=0,c=0; for(const [p,v] of Object.entries(b.EALT||{})){a+=v;c+=errUnit(p)*v;} return errUnit(b.pos)*(u-a)+c; }
// Вклад в нападение и защиту (очки сверх BASE), без округления
function ratingParts(b){
  const roe=b.ROE||0, fc=b.FC||0, outs=Math.max(0,b.AB-b.H-b.K-roe-fc);  /* FC (выбор полевого): −0.1 (с 03.12.2026; было +0.1, затем +0.05) — бегун выбит, отбивающий на базе: хуже хита, мягче аута (−0.25); SAC (жертвенный) +0.05 + RBI, не аут (29.11.2026); в AVG/OBP — AB без хита, как в MLB */
  const off=W['1B']*b['1B']+W['2B']*b['2B']+W['3B']*b['3B']+W.HR*b.HR+W.BB*b.BB+W.ROE*roe+W.FC*fc+W.SAC*(b.SAC||0)+W.R*b.R+W.RBI*b.RBI+W.OUT*outs+W.K*b.K+W.BRE*(b.BRE||0);
  const fpo=b.FPO||0,kpo=b.KPO||0,rpo=Math.max(0,(b.PO||0)-fpo-kpo); // в старых протоколах без FPO/KPO все PO считаются принятыми бросками
  const of=OF_POS.has(String(b.pos||'').split(/[\/,\s]/)[0]); // аутфилд: реже получает мяч → ловля и передача дороже + бонус за позицию (16.11.2026)
  const def=(of?W.OFPO*(fpo-(b.OFF2||0)-(b.OFF3||0))+W.OFF2*(b.OFF2||0)+W.OFF3*(b.OFF3||0):W.FPO*fpo)+W.RPO*Math.max(0,rpo-(b.HPO||0))+W.HPO*(b.HPO||0)+((of?W.OFA:W.A)*Math.max(0,(b.A||0)-(b.RA||0)-(b.HA||0))+W.RA*(b.RA||0)+W.HA*(b.HA||0))+(of?W.OFPOS:0)+(String(b.pos||'').split(/[\/,\s]/)[0]==='C'?W.CPOS:0)+W.PFO*(b.PFO||0)+W.PGO*(b.PGO||0)+(b.PTE||0)+W.PK*(b.PK||0)+W.PBB*(b.PBB||0)-errCost(b); // ошибка — по цене своей позиции (26.11.2026); EALT — ошибки на другой позиции (21.12.2026)
  return {off,def};
}
function rating(b,won){
  const {off,def}=ratingParts(b);
  return Math.round(Math.min(10,Math.max(3,BASE+off+def+(won&&W.WIN?W.WIN:0)))*100)/100; // 2 знака после запятой (16.11.2026)
}
function rclass(r){return r==null?'na':r>=9?'elite':r>=8?'great':r>=7?'good':r>=6?'mid':r>=5?'avg':'low'}
const RCOL={low:'var(--r-low)',mid:'var(--r-mid)',avg:'var(--r-avg)',good:'var(--r-good)',great:'var(--r-great)',elite:'var(--r-elite)'}; // 9+ — бирюзово-фиолетовый градиент (12.11.2026)
const RFILL=c=>c==='elite'?'url(#rElite)':RCOL[c]; // для SVG
function rt(r,size=''){const c=rclass(r);return `<span class="rt ${size} ${c==='na'?'na':''}" style="${c!=='na'?`--rc:${RCOL[c]}`:''}">${r==null?'–':r.toFixed(2)}</span>`}
const avg3=x=>isFinite(x)?x.toFixed(3).replace(/^0/,''):'–';
const AZ_M=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
const AZ_ABL=['yanvardan','fevraldan','martdan','apreldən','maydan','iyundan','iyuldan','avqustdan','sentyabrdan','oktyabrdan','noyabrdan','dekabrdan'];
// HR с хоум-ранами за забор — особая карточка: мяч улетает за забор, вспышка, счётчик (15.12.2026)
function owKpi(v,n,ow){
  return `<div class="card kpi kpi-ow-card" title="${T('owHint')}"><svg class="ow-scene" viewBox="0 0 120 70" aria-hidden="true">
    <path class="ow-trail" d="M8 64 Q60 -18 128 24" pathLength="1"/><g class="ow-wall"><g class="ow-rail">${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<rect x="${71.5+i*3.7}" y="41" width=".9" height="9"/>`).join('')}<rect x="68" y="41" width="52" height="1"/></g>
      <rect class="ow-w" x="66" y="49" width="56" height="17" rx="1"/><path class="ow-stain" d="M74 57 q4 -2 8 1 t9 0 M96 62 q5 -3 10 0 M108 54 q4 2 8 0"/>
      ${[66,84,102,118].map(x=>`<rect class="ow-pil" x="${x-1}" y="38" width="6" height="28" rx=".8"/><rect class="ow-cap" x="${x-2}" y="36.5" width="8" height="2.6" rx=".8"/>`).join('')}</g>
    <g class="ow-ball"><circle r="5.2"/><path d="M-3 -3.6 Q-.6 0 -3 3.6 M3 -3.6 Q.6 0 3 3.6"/></g>
    <g class="ow-boom" transform="translate(128 24)">${[0,1,2,3,4,5,6,7].map(i=>`<line x1="0" y1="-7" x2="0" y2="-14" transform="rotate(${i*45})"/>`).join('')}</g></svg>
    <div class="v">${v}</div><div class="k">${n}</div><span class="kpi-ow"><b>💥 ${ow}</b> ${T('owShort')}</span></div>`;
}
function fmtDate(d,opt={day:'numeric',month:'long',year:'numeric'}){
  const dt=new Date(d+'T12:00:00');
  if(LANG==='az'){ const m=AZ_M[dt.getMonth()]; return `${dt.getDate()} ${opt.month==='short'?m.slice(0,3):m}${opt.year?' '+dt.getFullYear():''}`; }
  return dt.toLocaleDateString(LOCALE[LANG],opt);
}
const fromDate=d=>{const dt=new Date(d+'T12:00:00'); return LANG==='az'?`${dt.getDate()} ${AZ_ABL[dt.getMonth()]}`:fmtDate(d,{day:'numeric',month:'long'});};
const first=p=>p['first_'+LANG]||p.first, last=p=>p['last_'+LANG]||p.last||'';
const pname=p=>`${first(p)} ${last(p)}`.trim();
const initials=p=>(first(p)[0]+(last(p)[0]||'')).toUpperCase();
// маленькие аватарки — уменьшенные копии из players/sm/ (192 px, ~8 КБ вместо ~70 КБ); если копии нет — берём полное фото
const avSrc=(ph,size)=>size==='xl'||!/^players\/[^/]+$/.test(ph.split('?')[0])?ph:ph.replace(/^players\//,'players/sm/');
const av=(p,size='s')=>`<span class="av ${size} ${p.photo?'':'nophoto'}">${p.photo?`<img src="${avSrc(p.photo,size)}" alt="${pname(p)}" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${p.photo}'}">`:p.number}</span>`;
const S={players:{},games:[]};
/* Новичок (players.json: "rookie": true) — до ROOKIE_GAMES сыгранных игр (за всё время). Статистика и рейтинг считаются как у всех. */
const ROOKIE_GAMES=3;
const QUAL_GAMES=3; // столько игр за период нужно, чтобы попасть в рейтинг (место, подиум, награды)
const isRookie=p=>!!(p&&p.rookie&&(p.logAll||p.log||[]).length<ROOKIE_GAMES);
const rkBadge=(p,full)=>isRookie(p)?`<span class="rk" title="${T('rookieHint')((p.logAll||[]).length,ROOKIE_GAMES)}">${T('rookie')}${full?'':` ${(p.logAll||[]).length}/${ROOKIE_GAMES}`}</span>`:'';

/* ---------- Загрузка и расчёт ---------- */
async function load(){
  const get=u=>{ const p=window.PRE&&PRE[u]; if(p){ delete PRE[u]; return p.catch(()=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok) throw new Error(u); return r.json();})); } return fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok) throw new Error(u); return r.json();}); }; // PRE — ранняя загрузка из index.html
  const [idx,pl]=await Promise.all([get('data/index.json'),get('data/players.json')]);
  Object.assign(S,{clips:idx.clips_base||null,analytics:idx.analytics||{},links:idx.links||{},league:idx.league,season:idx.season,start:idx.season_start,demo:!!(idx.demo||pl.demo),scorer:idx.scorer!==false}); // scorer:false в index.json — счётчик временно отключён, кнопки на сайте скрыты
  pl.players.forEach(p=>S.players[p.id]={...p,number:p.number??'—',log:[]}); // номера ещё нет — показываем «—»
  if(window.DEMO_MODE&&window.makeDemoGames){ S.demo=true; S.games=makeDemoGames(Object.values(S.players)); }
  else S.games=await Promise.all((idx.games||[]).map(id=>get(`data/games/${id}.json`)));
  S.games.sort((a,b)=>a.date.localeCompare(b.date));
  // PFO (флай-ауты после подачи) — если в протоколе их нет (файл пересобран без поля), считаем по эпизодам FO
  for(const [F,R] of [['PFO','FO'],['PGO','GO']]) for(const g of S.games){ if(!g.plays||!g.plays.length||g.box.some(b=>b[F]!=null)) continue;
    const TM={},PT={}; g.box.forEach(b=>{TM[b.player]=b.team; if(String(b.pos||'').split(/[\/,\s]/)[0]==='P') PT[b.team]=b; });
    for(const x of g.plays) if(x.r===R&&TM[x.b]){ const pb=PT[TM[x.b]==='A'?'B':'A']; if(pb) pb[F]=(pb[F]||0)+1; } }
  // темп иннинга питчера — считается по протоколу (plays) каждой игры
  for(const g of S.games){ g.tempo={}; if(!g.plays||!g.plays.length) continue;
    const TM={},PT={}; g.box.forEach(b=>{TM[b.player]=b.team; b.PTE=0; b.PTI=0; b.PTQ=0; if(String(b.pos||'').split(/[\/,\s]/)[0]==='P') PT[b.team]=b; });
    // ошибка защиты не идёт против питчера: попавший по ошибке защиты не считается, остальные — как обычно;
    // когда «заработанных» аутов набралось 3, следующие отбивающие этого иннинга питчеру тоже не считаются (как незаработанные раны в бейсболе)
    for(const x of g.plays){ if(!TM[x.b]) continue; const k=x.i+x.h, pb=(x.pit&&g.box.find(b=>b.player===x.pit))||PT[TM[x.b]==='A'?'B':'A']; /* x.pit — смена питчера по ходу игры (13.12.2026) */ const t=g.tempo[k]||(g.tempo[k]={pit:pb?pb.player:null,n:0,o:0,last:0,eo:0,ue:0});
      if(x.r==='ROE') t.ue++; else t.n++; // попавший по ошибке защиты питчеру просто не считается (пример: 2 отбивающих, третий — ROE → на счету питчера по-прежнему 2)
      t.o=Math.max(t.o,x.o||0); t.last=x.n; }
    for(const k in g.tempo){ const t=g.tempo[k]; let v=t.n<W.TNORM?(W.TNORM-t.n)*W.TUP:-(t.n-W.TNORM)*-W.TDN; if(t.o+t.eo<3) v=Math.min(0,v); v=Math.max(W.TMIN,v); t.pts=Math.round(v*100)/100;
      const pb=g.box.find(b=>b.player===t.pit); if(pb){ pb.PTE+=t.pts; pb.PTI++; if(t.n<W.TNORM) pb.PTQ++; } } }
  calibrateErr(S.games,S.start); // цены ошибок по позициям — по играм межсезонья
  for(const g of S.games){
    g.winner=g.score.A>g.score.B?'A':g.score.B>g.score.A?'B':null;
    for(const b of g.box) b.OW=g.plays?g.plays.filter(x=>x.b===b.player&&x.r==='HR'&&x.ow).length:0; // хоум-раны за забор (play.ow, 15.12.2026)
    for(const b of g.box){ b.rating=rating(b,g.winner===b.team); const rp=ratingParts(b); b.rOff=rp.off; b.rDef=rp.def; S.players[b.player]?.log.push({game:g,b}); }
    g.stats=g.box.length>0; g.mvp=g.stats?[...g.box].sort((x,y)=>y.rating-x.rating)[0]:null;
  }
  // Межсезонье: игры до старта сезона (S.start) считаются отдельно от сезона
  for(const g of S.games) g.off=!!S.start&&g.date<S.start;
  for(const p of Object.values(S.players)) p.logAll=p.log;
  const hasSeason=S.games.some(g=>g.stats&&!g.off), hasOff=S.games.some(g=>g.stats&&g.off);
  applyPeriod(hasSeason||!hasOff?'season':'off');
}
const inPer=g=>S.period==='off'?g.off:!g.off;
const offYear=()=>S.start?String(+S.start.slice(0,4)-1):'';
const periodName=()=>S.period==='off'?T('perOff')(offYear()):T('perSeason')(S.season);
function periodTabs(){
  if(!S.games.some(g=>g.off&&g.stats)) return '';
  const b=(k,l)=>`<button class="per-b ${S.period===k?'on':''}" onclick="setPeriod('${k}')">${l}</button>`;
  return `<div class="per-tabs">${b('season',T('perSeason')(S.season))}${b('off',T('perOff')(offYear()))}</div>`;
}
function setPeriod(k){ if(S.period===k) return; applyPeriod(k); route(); }
function applyPeriod(per){
  S.period=per;
  S.qual=QUAL_GAMES; // в таблицу рейтинга — от 3 сыгранных игр за период (решение пользователя 23.11.2026; раньше 40% игр)
  for(const p of Object.values(S.players)){
    p.log=p.logAll.filter(x=>inPer(x.game));
    const t={G:0,PA:0,AB:0,H:0,'1B':0,'2B':0,'3B':0,HR:0,OW:0,BB:0,K:0,R:0,RBI:0,ROE:0,SAC:0,PO:0,A:0,E:0,W:0,L:0}, pos={};
    for(const {game,b} of p.log){ t.G++; for(const k in t) if(k in b) t[k]+=b[k];
      if(game.winner===b.team) t.W++; else if(game.winner) t.L++; pos[b.pos]=(pos[b.pos]||0)+1; }
    const TB=t['1B']+2*t['2B']+3*t['3B']+4*t.HR;
    t.AVG=t.H/t.AB; t.OBP=(t.H+t.BB+t.ROE)/(t.AB+t.BB+t.ROE+t.SAC); /* правило лиги (11.11.2026): как в бейсболе (H+BB+HBP)/(AB+BB+HBP+SF), вместо HBP — ROE (ошибка добавляется и в числитель, и в знаменатель сверх AB); SAC — сакрифайс, не входит в AB */ t.SLG=TB/t.AB; t.OPS=t.OBP+t.SLG;
    t.OFF=t.G?p.log.reduce((s,x)=>s+x.b.rOff,0)/t.G:null; t.DEF=t.G?p.log.reduce((s,x)=>s+x.b.rDef,0)/t.G:null;
    t.RAT=t.G?Math.round(p.log.reduce((s,x)=>s+x.b.rating,0)/t.G*100)/100:null;
    t.qual=p.logAll.length>=S.qual; p.t=t; // место в рейтинге — от 3 игр за всё время (с первой игры 01.11.2026); показатели — по периоду
    p.pos=Object.entries(pos).sort((a,b)=>b[1]-a[1]);
    if(!p.pos.length) p.pos=(p.positions||[]).map(x=>[x,0]);
  }
}

/* ---------- Общие куски ---------- */
const app=()=>document.getElementById('app');
const posChip=(x,i)=>`<span class="chip ${i?'':'main'}" title="${POS_NAMES[LANG][x[0]]||x[0]}">${x[0]}${x[1]?` · ${x[1]} ${plural(LANG,x[1])}`:''}</span>`;
function linescore(g){
  const n=Math.max(g.linescore.A.length,g.linescore.B.length);
  let h=`<table class="ls"><tr><th></th>${Array.from({length:n},(_,i)=>`<th>${i+1}</th>`).join('')}<th>R</th></tr>`;
  for(const k of ['A','B']) h+=`<tr class="${g.winner===k?'win':''}"><td class="tn"><i style="background:${g.teams[k].color}"></i>${g.teams[k].name}</td>${g.linescore[k].map(x=>`<td class="${x?'':'z'}">${x}</td>`).join('')}<td class="R">${g.score[k]}</td></tr>`;
  return h+'</table>';
}
function statLine(b){
  const p=[`${b.H}/${b.AB}`]; if(b.HR) p.push(`${b.HR} HR`); if(b['2B']) p.push(`${b['2B']} 2B`); if(b['3B']) p.push(`${b['3B']} 3B`);
  if(b.RBI) p.push(`${b.RBI} RBI`); if(b.R) p.push(`${b.R} R`); if(b.BB) p.push(`${b.BB} BB`); return p.join(' · ');
}
function seasonBanner(){
  const days=Math.ceil((new Date(S.start+'T00:00:00')-new Date())/864e5);
  return `<div class="card season"><div><span class="eyebrow">${S.league}</span>
    <h1>${T('seasonStarts')({season:S.season,start:fromDate(S.start)})}</h1>
    ${days>0?`<p class="muted">${T('daysLeft')(days)}</p>`:''}</div><div class="season-num">${S.season}</div></div>`;
}
function rosterGrid(){
  const ps=Object.values(S.players).sort((a,b)=>a.number-b.number);
  return `<div class="section-title"><h2>${T('roster')}</h2><span class="hint">${ps.length}</span></div><div class="roster">`+
    ps.map(p=>`<a class="card pcard" href="#player-${p.id}" data-peek="${p.id}"><span class="pc-num">${p.number}</span>${av(p,'m')}
      <div class="pc-txt"><div class="nm">${first(p)}${last(p)?`<br>${last(p)}`:''}</div><div class="sub">#${p.number} · ${p.pos[0]?.[0]||''}${rkBadge(p)}</div></div>
      ${p.t.RAT==null?'':rt(Math.round(p.t.RAT*100)/100,'lg')}</a>`).join('')+'</div>';
}
function ytId(u){ const m=(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m?m[1]:null; }
function ytThumbCheck(el){ if(el.naturalWidth<=120) ytThumbFail(el); }
function ytThumbFail(el){
  if(el.src.includes('maxresdefault')) el.src=`https://i.ytimg.com/vi/${el.dataset.yt}/hqdefault.jpg`;
  else if(el.dataset.local && !el.src.endsWith(el.dataset.local)){ el.onerror=null; el.src=el.dataset.local; }
}
function featureGame(g){
  const yt=ytId(g.video), alt=`${g.teams.A.name} vs ${g.teams.B.name}`;
  // обложка с YouTube; если нет HD-обложки — обычная; если YouTube недоступен — своя картинка
  const img=yt?`<img src="https://i.ytimg.com/vi/${yt}/maxresdefault.jpg" alt="${alt}" data-yt="${yt}" data-local="${g.image||''}" onload="ytThumbCheck(this)" onerror="ytThumbFail(this)">`
    :g.image?`<img src="${g.image}" alt="${alt}">`:'';
  const media=g.video?`<a class="gmedia" href="${g.video}" target="_blank" rel="noopener">${img}<span class="play">▶</span></a>`:`<div class="gmedia">${img}</div>`;
  return `<div class="card feature">${media}<div class="fbody"><div class="meta"><span class="eyebrow">${S.games.length===1?T('firstGame'):T('lastGame')}</span><span>${fmtDate(g.date)} · ${g.venue}</span></div>
    ${linescore(g)}<div class="btns">${g.video?`<a class="btn yt" href="${g.video}" target="_blank" rel="noopener">▶ ${T('youtube')}</a>`:`<span class="btn muted">${T('videoSoon')}</span>`}</div></div></div>`;
}

/* ---------- Страницы ---------- */
let sortKey='RAT', sortDir=-1;
function home(){
  const last=S.games[S.games.length-1];
  const ps=Object.values(S.players).filter(p=>p.t.G);
  let h='';
  if(!last||!last.stats){ app().innerHTML=(last?featureGame(last):'')+seasonBanner()+rosterGrid(); return; }
  const mvp=S.players[last.mvp.player], m=last.mvp, I=window.SBI||(()=>'');
  const res=k=>last.winner===k?T('winW')||T('win'):last.winner?T('lossW')||T('loss'):T('tieW')||T('tie');
  const bsTeam=(k,r)=>`<div class="bs-t${r?' r':''}"><i style="background:${last.teams[k].color}"></i><div><b>${last.teams[k].name}</b><span class="${last.winner===k?'w':''}">${res(k)}</span></div></div>`;
  h+=`<div class="sb-tag">${I('ball',16)}<b>${T('sbTag')||''}</b><span>${T('sbWhen')||''}</span></div>`;
  h+=`<div class="hero">
    <div class="card lastgame" style="cursor:pointer" onclick="location.hash='#game-${last.id}'"><div class="meta"><span class="eyebrow">${T('lastGame')}</span><span>${fmtDate(last.date)} · ${last.venue}</span></div>
      <div class="bigscore">${bsTeam('A')}<div class="bs-n"><em class="${last.winner==='A'?'w':''}">${last.score.A}</em><span>:</span><em class="${last.winner==='B'?'w':''}">${last.score.B}</em></div>${bsTeam('B',1)}</div>
      ${linescore(last)}<div class="btns">${last.video?`<a class="btn yt" href="${last.video}" target="_blank" rel="noopener" onclick="event.stopPropagation()">▶ ${T('youtube')}</a>`:''}<span class="btn">${T('boxscore')} →</span></div></div>
    <a class="card mvp mvp3" href="#player-${mvp.id}"><span class="mvp-ghost">${window.SB_BATS?SB_BATS('currentColor'):''}</span>
      <div class="mvp-top"><span class="eyebrow">${T('potg')}</span>${rt(m.rating,'lg')}</div>
      <div class="mvp-body">${mvp.photo?`<img class="mvp-ph" src="${mvp.photo}" alt="${pname(mvp)}">`:`<span class="mvp-ph nophoto">${mvp.number}</span>`}
        <div class="mvp-txt"><div class="mvp-pos">#${mvp.number} · ${POS_NAMES[LANG][m.pos]||m.pos}</div><div class="mvp-name ${(()=>{const L=Math.max(...pname(mvp).split(/\s+/).map(w=>w.length));return L>9?'l':L>7?'m':''})()}">${first(mvp)}${(mvp['last_'+LANG]||mvp.last)?`<br>${mvp['last_'+LANG]||mvp.last}`:''}</div></div></div>
      <div class="mvp-stats"><div><b>${m.H}/${m.AB}</b><span>${T('sbHits')||'H'}</span></div><div><b>${m.RBI}</b><span>RBI</span></div><div><b>${m.R}</b><span>${T('sbRuns')||'R'}</span></div><div><b>${m.HR}</b><span>HR</span></div></div></a></div>`;
  const top=ps.filter(p=>p.t.qual).sort((a,b)=>b.t.RAT-a.t.RAT).slice(0,3);
  h+=periodTabs();
  if(!ps.length){ app().innerHTML=h+`<div class="card empty">${T('seasonNoGames')}</div>`+seasonBanner(); return; }
  h+=`<div class="section-title"><h2>${S.period==='off'?T('leadersOff')(offYear()):`${T('leaders')} ${S.season}`}</h2><span class="hint">${T('avgPerGame')}</span></div><div class="podium">`;
  if(!top.length) h+=`<div class="card empty pod-wait">${T('podWait')(S.qual)}</div>`;
  top.forEach((p,i)=>h+=`<a class="card pod pod${i+1}" href="#player-${p.id}"><span class="pod-av">${av(p,'m')}<span class="medal md${i+1}" aria-label="${i+1}">${i+1}</span></span><div><div class="nm">${pname(p)}</div><div class="sub">#${p.number} · ${p.pos[0]?.[0]||''} · ${p.t.G} ${plural(LANG,p.t.G)}</div></div>${rt(p.t.RAT,'lg')}</a>`);
  h+=`</div><div class="section-title"><h2>${T('table')}</h2><span class="hint">${T('qualHint')(S.qual)}</span></div><div class="card tablewrap"><table class="lb" id="lb"></table></div>`;
  app().innerHTML=h; drawLB(ps);
}
function drawLB(ps){
  const COLS=[['RAT',T('rating')],['OFF',T('rOffS')],['DEF',T('rDefS')],['G',T('G')],['W',T('WL')],['AVG','AVG'],['OBP','OBP'],['OPS','OPS'],['HR','HR'],['RBI','RBI'],['R','R'],['E','E']];
  const val=(p,k)=>{const v=p.t[k];return v==null||!isFinite(v)?-1:v};
  ps.sort((a,b)=>(b.t.qual-a.t.qual)||sortDir*(val(a,sortKey)-val(b,sortKey))||(b.t.G-a.t.G));
  let h=`<thead><tr><th class="l">#</th><th class="l">${T('player')}</th><th class="l">${T('position')}</th>${COLS.map(([k,n])=>`<th data-k="${k}" class="${k===sortKey?'sorted':''}">${n}${k===sortKey?(sortDir<0?' ↓':' ↑'):''}</th>`).join('')}</tr></thead><tbody>`;
  let rank=0;
  let sep=false;
  for(const p of ps){ const t=p.t; if(t.qual) rank++;
    if(!t.qual&&!sep){ sep=true; h+=`<tr class="lb-sep"><td colspan="${COLS.length+3}"><span>ⓘ ${T('qualSep')(S.qual)}</span></td></tr>`; } // разделитель: ниже — те, у кого мало игр (25.11.2026)
    h+=`<tr data-peek="${p.id}" onclick="location.hash='#player-${p.id}'" style="${t.qual?'':'opacity:.55'}"><td class="l rank">${t.qual?rank:'–'}</td>
      <td class="l"><div class="pl"><span class="tr-wrap">${av(p)}${window.trendBadge?trendBadge(p):''}</span><div><div class="nm">${pname(p)}${rkBadge(p)}</div><div class="no">#${p.number}</div>${t.qual?'':`<div class="no few">${T('fewG')(p.logAll.length,S.qual)}</div>`}</div></div></td>
      <td class="l">${p.pos.slice(0,2).map((x,i)=>`<span class="chip ${i?'':'main'}">${x[0]}</span>`).join(' ')}</td>
      <td>${rt(t.RAT)}</td><td>${pts(t.OFF)}</td><td>${pts(t.DEF)}</td><td>${t.G}</td><td class="wl">${t.W}–${t.L}</td><td>${avg3(t.AVG)}</td><td>${avg3(t.OBP)}</td><td>${avg3(t.OPS)}</td><td>${t.HR}</td><td>${t.RBI}</td><td>${t.R}</td><td>${t.E}</td></tr>`; }
  const el=document.getElementById('lb'); el.innerHTML=h+'</tbody>';
  el.querySelectorAll('th[data-k]').forEach(th=>th.onclick=()=>{const k=th.dataset.k; if(k===sortKey) sortDir*=-1; else {sortKey=k; sortDir=-1;} drawLB(ps);});
}
function chart(p){
  const mob=innerWidth<700, L=mob?p.log.slice(-8):p.log, n=L.length; if(!n) return ''; // на телефоне — последние 8 игр, чтобы подписи читались
  const W0=mob?Math.max(360,n*50+92):1000,H0=mob?240:260,pad=mob?46:64,bw=Math.min(64,(W0-pad*2)/n*0.62),step=(W0-pad*2)/n, y=v=>H0-40-((v-3)/7)*(H0-70);
  let s=`<svg viewBox="0 0 ${W0} ${H0}" role="img" aria-label="${T('byGame')}"><defs><linearGradient id="rElite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B4BE0"/><stop offset="1" stop-color="#6B4BE0"/></linearGradient></defs>`;
  for(const g of [4,6,8,10]) s+=`<line x1="${pad}" x2="${W0-pad}" y1="${y(g)}" y2="${y(g)}" stroke="var(--line)"/><text x="${pad-10}" y="${y(g)+4}" fill="var(--dim)" font-size="12" text-anchor="end">${g}</text>`;
  L.forEach(({game,b},i)=>{const x=pad+step*i+(step-bw)/2;
    s+=`<g class="bar-go" role="button" tabindex="0" onclick="rbOpen('${game.id}','${p.id}')" onkeydown="if(event.key==='Enter')rbOpen('${game.id}','${p.id}')"><title>${T('rbOpen')}</title><rect x="${pad+step*i}" y="0" width="${step}" height="${H0}" fill="transparent"/><rect class="bar-r" x="${x}" y="${y(b.rating)}" width="${bw}" height="${y(3)-y(b.rating)}" rx="6" fill="${RFILL(rclass(b.rating))}"/>
    <text x="${x+bw/2}" y="${y(b.rating)-8}" fill="var(--text)" font-size="15" font-weight="700" text-anchor="middle" stroke="var(--panel,#fff)" stroke-width="5" paint-order="stroke">${b.rating.toFixed(2)}</text>
    <text x="${x+bw/2}" y="${H0-16}" fill="var(--muted)" font-size="12" text-anchor="middle">${mob?game.date.slice(8,10)+'.'+game.date.slice(5,7):fmtDate(game.date,{day:'numeric',month:'short'})}</text></g>`;});
  if(p.t.RAT!=null){ const ay=y(p.t.RAT), ln=`<line x1="${pad}" x2="${W0-pad+4}" y1="${ay}" y2="${ay}" stroke="var(--dim)" stroke-dasharray="4 5" stroke-width="1.500"/>`;
    s=s.replace('<g class="bar-go"',ln+'<g class="bar-go"')+`<text x="${W0-pad+10}" y="${ay-1}" fill="var(--muted)" font-size="12">${mob?'':`<tspan x="${W0-pad+10}">${T('avgLbl')}</tspan>`}<tspan x="${W0-pad+10}" dy="${mob?5:15}" font-weight="700" fill="var(--text)">${p.t.RAT.toFixed(2)}</tspan></text>`; }
  return s+'</svg>';
}
// ±очки (вклад) и разбивка рейтинга на нападение и защиту
function pts(v){ if(v==null) return '–'; const r=Math.round(v*100)/100; return `<span class="pts ${r>0?'pos':r<0?'neg':''}">${r>0?'+':r<0?'−':'±'}${Math.abs(r).toFixed(2)}</span>`; }
function rsplit(t){
  const cell=(lbl,ic,v)=>`<div class="rs-i"><span class="rs-l">${ic}${lbl}</span>${rt(Math.round(Math.min(10,Math.max(3,BASE+v))*100)/100)}${pts(v)}</div>`;
  return `<div class="rsplit">${cell(T('rOff'),'<svg viewBox="0 0 24 24"><path d="M4 20 18 6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="19.5" cy="4.5" r="2.5" fill="currentColor"/></svg>',t.OFF)}${cell(T('rDef'),'<svg viewBox="0 0 24 24"><path d="M7 21c-2-1-3-3-3-6V9a1.5 1.5 0 013 0V5a1.5 1.5 0 013 0V4a1.5 1.5 0 013 0v1a1.5 1.5 0 013 0v5l1-1a1.6 1.6 0 012.3 2.2L15 17c-1 2-3 4-6 4z" fill="currentColor"/></svg>',t.DEF)}</div>
    <div class="rs-hint">${T('rSplit')(BASE.toFixed(1))}</div>`;
}
function player(id){
  const p=S.players[id]; if(!p){app().innerHTML=`<p class="muted">${T('notFound')}</p>`;return;}
  const t=p.t, has=t.G>0, d=v=>has?v:'–';
  let h=periodTabs()+`<div class="card phead"><span class="bignum">${p.number}</span>${av(p,'xl')}
    <div><span class="eyebrow">#${p.number} · ${periodName()}</span><h1>${first(p)}<span>${last(p).toUpperCase()}</span></h1>
    <div class="posname">${POS_NAMES[LANG][p.pos[0]?.[0]]||''}${!has&&p.pos.length?` · <span class="muted">${T('mainPos')}</span>`:''}</div>
    <div class="chips">${p.pos.map(posChip).join('')}</div>${window.achTop?achTop(p):''}${isRookie(p)?`<div class="rk-line">${rkBadge(p,1)}<span>${T('rookieHint')(p.logAll.length,ROOKIE_GAMES).split(': ')[1]||''}</span><i style="--k:${p.logAll.length/ROOKIE_GAMES}"></i></div>`:''}</div>
    <div class="rbox">${rt(t.RAT==null?null:Math.round(t.RAT*100)/100,'xl')}<div class="lbl">${has?T('avgRating'):T('noRating')}</div>${has?rsplit(t):''}</div></div>
    <div class="kpis">${[[T('G'),t.G],[T('W'),d(`${t.W}-${t.L}`)],['AVG',d(avg3(t.AVG))],['OBP',d(avg3(t.OBP))],['SLG',d(avg3(t.SLG))],['OPS',d(avg3(t.OPS))],['HR',d(t.HR),t.OW],['RBI',d(t.RBI)],[T('R'),d(t.R)],[T('PO'),d(t.PO)]]
      .map(([n,v,ow])=>ow?owKpi(v,n,ow):`<div class="card kpi"><div class="v">${v}</div><div class="k">${n}</div></div>`).join('')}</div>`;
  const X=window.playerExtras||(()=>({top:'',bottom:''})), ex=X(p);
  h+=ex.top;
  if(!has){ app().innerHTML=h+`<div class="card empty">${T('noStats')}</div>`+ex.bottom; return; }
  { // подача: страйк-ауты, BB отбивающим, флай-ауты после подачи и очки за них (02.12.2026)
    const L=p.log.filter(({b})=>String(b.pos||'').split(/[\/,\s]/)[0]==='P'||b.PK||b.PBB||b.PFO||b.PGO);
    if(L.length){ const sum=k=>L.reduce((s,{b})=>s+(b[k]||0),0), pts=L.reduce((s,{b})=>s+W.PK*(b.PK||0)+W.PBB*(b.PBB||0)+W.PFO*(b.PFO||0)+W.PGO*(b.PGO||0)+(b.PTE||0),0), tmp=L.reduce((s,{b})=>s+(b.PTE||0),0);
      const sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(2);
      h+=`<div class="section-title"><h2>${T('pitching')}</h2><span class="hint">${T('pitchHint')}: K ${sg(W.PK)} · BB ${sg(W.PBB)} · ${T('pTH')}</span></div>
      <div class="kpis">${[[T('pG'),L.length],[T('pK'),sum('PK')],[T('pBB'),sum('PBB')],[T('pFO'),sum('PFO')],[T('pGO'),sum('PGO')],[T('pTQ'),`${sum('PTQ')} / ${sum('PTI')}`],[T('pTE'),sg(tmp)],[T('pPts'),sg(pts)]].map(([n,v])=>`<div class="card kpi"><div class="v">${v}</div><div class="k">${n}</div></div>`).join('')}</div>`; } }
  h+=`<div class="section-title"><h2>${T('byGame')}</h2><span class="hint">${T('dashed')}</span></div><div class="card chart">${chart(p)}</div>
    <div class="section-title"><h2>${T('allGames')}</h2><span class="hint">${window.rbOpen?`<span class="rb-tip">👆 ${T('rbTapHint')}</span>`:''}</span></div><div class="card tablewrap pg-log"><table class="lb"><thead><tr><th class="l">${T('date')}</th><th class="l">${T('team')}</th><th class="l">${T('pos')}</th><th>${T('rating')}</th><th title="${T('rOff')}">${T('rOffS')}</th><th title="${T('rDef')}">${T('rDefS')}</th><th>AB</th><th>R</th><th>H</th><th>1B</th><th>2B</th><th>3B</th><th>HR</th><th>RBI</th><th>BB</th><th>K</th><th>PO</th><th>A</th><th>E</th><th class="l">${T('result')}</th></tr></thead><tbody>`;
  for(const {game:g,b} of [...p.log].reverse()){
    const tm=g.teams[b.team], res=g.winner===b.team?`<b style="color:var(--r-good)">${T('win')}</b>`:g.winner?`<b style="color:var(--r-low)">${T('loss')}</b>`:T('tie');
    h+=`<tr onclick="location.hash='#game-${g.id}'"><td class="l nw">${fmtDate(g.date,innerWidth<700?{day:'numeric',month:'short'}:undefined)}</td><td class="l"><span class="chip" style="background:${tm.color}22;color:${tm.color}">${tm.name}</span></td><td class="l">${b.pos}</td><td><button type="button" class="rt-btn" title="${T('rbOpen')}" onclick="event.stopPropagation();rbOpen('${g.id}','${p.id}')">${rt(b.rating)}<span class="rt-go">${T('rbGo')}</span></button></td><td>${pts(b.rOff)}</td><td>${pts(b.rDef)}</td><td>${b.AB}</td><td>${b.R}</td><td>${b.H}</td><td>${b['1B']??(b.H-b['2B']-b['3B']-b.HR)}</td><td>${b['2B']}</td><td>${b['3B']}</td><td>${b.HR}</td><td>${b.RBI}</td><td>${b.BB}</td><td>${b.K}</td><td>${b.PO}</td><td>${b.A}</td><td>${b.E}</td><td class="l">${res} ${g.score[b.team]}:${g.score[b.team==='A'?'B':'A']}</td></tr>`;
  }
  app().innerHTML=h+'</tbody></table></div>'+ex.bottom;
}
function games(){
  let h=`<div class="section-title" style="margin-top:0"><h2>${T('games')}</h2><span class="hint">${S.games.length} ${plural(LANG,S.games.length)}</span></div>`;
  if(!S.games.length){ app().innerHTML=h+`<div class="card empty">${T('noGames')}</div>`; return; }
  h+=`<div class="${S.games.some(g=>g.stats)?'glist':'gstack'}">`;
  for(const g of [...S.games].reverse()) h+=!g.stats?featureGame(g):`<a class="card gcard" href="#game-${g.id}"><div class="d">${fmtDate(g.date)} · ${g.venue}${g.off?` <span class="off-chip">${T('offChip')}</span>`:''}</div>
      ${['A','B'].map(k=>`<div class="t ${g.winner===k?'win':''}"><span><i class="tbar" style="background:${g.teams[k].color}"></i>${g.teams[k].name}</span><b>${g.score[k]}</b></div>`).join('')}
      <div class="d" style="margin:10px 0 0">${T('potg')}: <b style="color:var(--text)">${pname(S.players[g.mvp.player])}</b> ${rt(g.mvp.rating)}</div></a>`;
  app().innerHTML=h+'</div>';
}
function game(id){
  const g=S.games.find(x=>x.id===id); if(g&&!g.stats){ app().innerHTML=featureGame(g); return; } if(!g){app().innerHTML=`<p class="muted">${T('notFound')}</p>`;return;}
  let h=`<span class="eyebrow">${fmtDate(g.date)} · ${g.venue}${g.off?` · ${T('offChip')}`:''}</span><div class="card lastgame" style="margin-top:12px">${linescore(g)}
    <div class="btns">${g.video?`<a class="btn yt" href="${g.video}" target="_blank" rel="noopener">▶ ${T('youtube')}</a>`:''}${window.shareGame?`<button class="btn" onclick="shareGame('${g.id}')">🖼 ${T('shGame')}</button>`:''}</div></div>`;
  if(window.gamePlays) h+=gamePlays(g);
  for(const k of ['A','B']){
    h+=`<div class="section-title"><h2 style="color:${g.teams[k].color}">${g.teams[k].name}</h2><span class="hint">${g.winner===k?T('winL'):g.winner?T('lossL'):T('tieL')} · ${g.score[k]} ${T('runs')}${k==='A'&&window.rbOpen&&g.plays?` · ${T('rbTapHint')}`:''}</span></div>
    <div class="card tablewrap" id="gbox-${k}">${gameBox(g,k)}</div>`;
  }
  if(window.gameHighlights) h+=gameHighlights(g);
  app().innerHTML=h; bindGameBox(g);
}
/* Таблицы команд на странице игры: сортировка по нажатию на столбец (как в рейтинге на главной). По умолчанию — рейтинг ↓. */
let gSortKey='rating', gSortDir=-1;
const GCOLS=[['rating',()=>T('rating')],['AB'],['R'],['H'],['1B'],['2B'],['3B'],['HR'],['RBI'],['BB'],['ROE'],['K'],['PO'],['A'],['E']];
function gameBox(g,k){
  const rows=g.box.filter(b=>b.team===k).map((b,i)=>({b,i}));
  if(gSortKey) rows.sort((x,y)=>gSortDir*(((x.b[gSortKey]||0)-(y.b[gSortKey]||0)))||(y.b.rating-x.b.rating)||(x.i-y.i));
  let h=`<table class="lb"><thead><tr><th class="l">${T('player')}</th><th class="l">${T('pos')}</th>${GCOLS.map(([c,n])=>`<th data-gk="${c}" class="${c===gSortKey?'sorted':''}" style="cursor:pointer">${n?n():c}${c===gSortKey?(gSortDir<0?' ↓':' ↑'):''}</th>`).join('')}</tr></thead><tbody>`;
  for(const {b} of rows){const p=S.players[b.player];
    h+=`<tr onclick="location.hash='#player-${p.id}'"><td class="l"><div class="pl">${av(p)}<div><div class="nm">${pname(p)}${g.mvp===b?` <span class="chip main">${T('mvp')}</span>`:''}${rkBadge(p)}</div><div class="no">#${p.number}</div></div></div></td><td class="l">${b.pos}</td><td><button type="button" class="rt-btn" title="${T('rbOpen')}" onclick="event.stopPropagation();rbOpen('${g.id}','${p.id}')">${rt(b.rating)}<span class="rt-go">${T('rbGo')}</span></button></td>${GCOLS.slice(1).map(([c])=>`<td>${b[c]||0}</td>`).join('')}</tr>`;}
  return h+'</tbody></table>';
}
function bindGameBox(g){
  for(const k of ['A','B']){ const el=document.getElementById('gbox-'+k); if(!el) continue;
    el.querySelectorAll('th[data-gk]').forEach(th=>th.onclick=e=>{ e.stopPropagation(); const c=th.dataset.gk;
      if(c===gSortKey) gSortDir*=-1; else { gSortKey=c; gSortDir=-1; }
      for(const kk of ['A','B']){ const x=document.getElementById('gbox-'+kk); if(x){ x.innerHTML=gameBox(g,kk); } }
      bindGameBox(g); if(window.sbDecorate) try{sbDecorate()}catch(_){}
      if(window.tipsBind) try{tipsBind()}catch(_){}
    }); }
}

/* ---------- Мини-превью игрока при наведении ---------- */
function peekHTML(p){
  const t=p.t, has=t.G>0, main=p.pos[0]?.[0];
  const big=p.photo?`<img src="${p.photo}" alt="">`:`<span>${p.number}</span>`;
  return `<div class="pk-top"><div class="pk-photo ${p.photo?'':'nophoto'}">${big}</div>
    <div class="pk-num">${p.number}</div></div>
    <div class="pk-body"><div class="pk-name">${first(p)}${last(p)?` <b>${last(p)}</b>`:''}</div>
    <div class="pk-pos">${main?`${POS_NAMES[LANG][main]||main}`:''}</div>
    <div class="pk-chips">${p.pos.map(posChip).join('')}</div>
    <div class="pk-rt">${rt(t.RAT==null?null:Math.round(t.RAT*100)/100,'lg')}<span>${has?T('avgRating'):T('noRating')}</span></div>
    ${has?`<div class="pk-split"><span>${T('rOff')} ${pts(t.OFF)}</span><span>${T('rDef')} ${pts(t.DEF)}</span></div>`:''}
    ${has?`<div class="pk-stats">${[[T('G'),t.G],['AVG',avg3(t.AVG)],['OPS',avg3(t.OPS)],['HR',t.HR],['RBI',t.RBI]].map(([k,v])=>`<div><b>${v}</b><i>${k}</i></div>`).join('')}</div>`:''}
    <div class="pk-go">${T('openProfile')} →</div></div>`;
}
const PEEK={el:null,timer:null,cur:null};
function initPeek(){
  if(!window.matchMedia||!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  PEEK.el=document.createElement('div'); PEEK.el.className='peek'; document.body.appendChild(PEEK.el);
  document.addEventListener('mouseover',e=>{
    if(e.target.closest('.tr-b')){ PEEK.cur=null; clearTimeout(PEEK.timer); PEEK.el.classList.remove('on'); return; } // над стрелкой тренда мини-профиль не нужен
    const a=e.target.closest('[data-peek]'); if(!a||a===PEEK.cur) return;
    PEEK.cur=a; clearTimeout(PEEK.timer);
    PEEK.timer=setTimeout(()=>showPeek(a),180);
  });
  document.addEventListener('mouseout',e=>{
    const a=e.target.closest('[data-peek]'); if(!a||a.contains(e.relatedTarget)) return;
    PEEK.cur=null; clearTimeout(PEEK.timer); PEEK.el.classList.remove('on');
  });
  window.addEventListener('scroll',()=>{PEEK.el.classList.remove('on');PEEK.cur=null;},{passive:true});
  window.addEventListener('hashchange',()=>{PEEK.el.classList.remove('on');PEEK.cur=null;});
}
function showPeek(a){
  const p=S.players[a.dataset.peek]; if(!p||PEEK.cur!==a) return;
  const el=PEEK.el; el.innerHTML=peekHTML(p); el.classList.add('measure');
  // строка таблицы рейтинга широкая — карточку ставим справа от имени игрока, а не поверх аватара и стрелки тренда (04.12.2026)
  const anc=a.tagName==='TR'?(a.querySelector('.pl')||a):a, r=anc.getBoundingClientRect(), W=el.offsetWidth, H=el.offsetHeight, gap=14, vw=innerWidth, vh=innerHeight;
  let x=r.right+gap; if(x+W>vw-8) x=r.left-gap-W; if(x<8) x=Math.min(vw-W-8,Math.max(8,r.left));
  let y=r.top+r.height/2-H/2; y=Math.max(8,Math.min(vh-H-8,y));
  el.style.left=(x+scrollX)+'px'; el.style.top=(y+scrollY)+'px';
  el.classList.remove('measure'); requestAnimationFrame(()=>el.classList.add('on'));
}

/* ---------- Навигация и язык ---------- */
function chrome(){
  document.documentElement.lang=LANG;
  document.title=`${S.league||'Softball Baku'} — ${T('title')}`; // ключевые слова для поиска (23.11.2026)
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=T(el.dataset.t));
  document.querySelectorAll('.top .lang button').forEach(b=>b.classList.toggle('active',b.dataset.lang===LANG));
  document.getElementById('foot').innerHTML=footer();
  mapLazy(); // карта Google тяжёлая — грузим, только когда футер на экране
  if(window.CL&&CL.redraw) CL.redraw(); // заполнить «Следующую игру» в футере
  document.querySelectorAll('.foot .lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
}
const SOC_ICON={youtube:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="#c4302b"/><path d="M10 9l5 3-5 3z" fill="#fff"/></svg>',
    tiktok:'<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#010101"/><g transform="translate(5.2 4.6) scale(.58)"><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#25F4EE" transform="translate(-.9 -.7)"/><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#FE2C55" transform="translate(.9 .7)"/><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#fff"/></g></svg>',
    whatsapp:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#25D366"/><path d="M8.5 7.5c.3-.4.8-.4 1 0l.9 1.9c.1.3 0 .6-.2.8l-.6.6c.6 1.3 1.7 2.4 3 3l.6-.6c.2-.2.5-.3.8-.2l1.9.9c.4.2.4.7 0 1-1 1.1-2.4 1.3-3.7.6-2-1-3.6-2.6-4.6-4.6-.7-1.3-.5-2.7.9-3.4z" fill="#fff"/></svg>'};
window.SOC_ICON=SOC_ICON;
Object.assign(I18N.ru,{qrT:'Наведи камеру',qrS:'сайт на телефоне',qrTm:'Покажи другу',qrSm:'пусть наведёт камеру — откроется наш сайт',qrShare:'Поделиться',qrBigT:'Наведи камеру телефона',qrCopied:'Ссылка скопирована',qrShareTxt:'Softball Baku — любительский софтбол в Баку: рейтинг игроков, статистика и видео игр'});
Object.assign(I18N.az,{qrT:'Kameranı yönəlt',qrS:'sayt telefonda',qrTm:'Dostuna göstər',qrSm:'kameranı yönəltsin — saytımız açılacaq',qrShare:'Paylaş',qrBigT:'Telefonun kamerasını yönəlt',qrCopied:'Link kopyalandı',qrShareTxt:'Softball Baku — Bakıda həvəskar softbol: oyunçu reytinqi, statistika və oyun videoları'});
Object.assign(I18N.en,{qrT:'Scan with camera',qrS:'site on your phone',qrTm:'Show a friend',qrSm:'they scan it — our site opens',qrShare:'Share',qrBigT:'Point your phone camera',qrCopied:'Link copied',qrShareTxt:'Softball Baku — amateur softball in Baku: player ratings, stats and game videos'});
// QR крупно на весь экран (удобно показать другу) и «Поделиться» (15.12.2026)
window.qrBig=function(){
  const svg=document.querySelector('.foot-qr .fq-code svg'); if(!svg) return;
  const d=document.createElement('div'); d.className='qr-big'; d.innerHTML=`<div class="qr-big-in"><b>${T('qrBigT')}</b>${svg.outerHTML}<span>softball.az</span><button type="button" class="fq-share" onclick="qrShare()">${T('qrShare')}</button></div>`;
  const close=()=>{ d.remove(); document.removeEventListener('keydown',k); }, k=e=>{ if(e.key==='Escape') close(); };
  d.onclick=e=>{ if(!e.target.closest('.fq-share')) close(); }; document.addEventListener('keydown',k); document.body.appendChild(d);
};
window.qrShare=async function(){
  const url='https://softball.az', data={title:'Softball Baku',text:T('qrShareTxt'),url};
  try{ if(navigator.share){ await navigator.share(data); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
  try{ await navigator.clipboard.writeText(url); }catch(e){}
  if(window.toast) toast('✓ '+T('qrCopied')); else alert(T('qrCopied'));
};
function mapLazy(){
  const f=document.querySelector('#foot .foot-map iframe[data-src]'); if(!f) return;
  const go=()=>{ if(f.dataset.src){ f.src=f.dataset.src; f.removeAttribute('data-src'); } };
  if(!('IntersectionObserver' in window)) return go();
  const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); go(); } },{rootMargin:'100px'}); io.observe(f);
}
function footer(){
  const lg=S.league||'Softball Baku', vid=[...(S.games||[])].reverse().find(g=>g.video)?.video;
  const startTxt=S.start?(LANG==='en'?fmtDate(S.start,{day:'numeric',month:'long'}):fromDate(S.start)):'';
  const L=S.links||{};
  const ICON=SOC_ICON;
  const socials=Object.entries(ICON).filter(([k])=>L[k]).map(([k,svg])=>`<a class="soc" href="${L[k]}" target="_blank" rel="noopener" aria-label="${k}" title="${k==='youtube'?T('channel'):k==='tiktok'?T('tiktok'):'WhatsApp'}">${svg}</a>`).join('');
  const langs=['az','ru','en'].map(l=>`<button data-lang="${l}" class="${l===LANG?'active':''}">${l.toUpperCase()}</button>`).join('');
  return `<div class="foot-stripe"><i style="background:var(--bina)"></i><i style="background:var(--amber)"></i><i style="background:var(--flames)"></i></div>
  <div class="foot-inner">
    <div class="foot-brand">
      <a class="brand" href="#rating"><span class="brand-mark">${ballSVG()}</span><span class="brand-text">SOFTBALL <b>BAKU</b></span></a>
      <p>${T('tagline')}</p>
      ${socials?`<div class="socials">${socials}</div>`:''}
      ${window.installBtnHTML?installBtnHTML():''}
      ${S.season?`<span class="foot-pill">${T('seasonPill')({season:S.season,start:startTxt})}</span>`:''}
    </div>
    <div class="foot-col"><h4>${T('watch')}</h4>${L.youtube?`<a href="${L.youtube}" target="_blank" rel="noopener"><span class="ft-ic">${SOC_ICON.youtube}</span>${T('channel')}</a>`:''}${L.tiktok?`<a href="${L.tiktok}" target="_blank" rel="noopener"><span class="ft-ic">${SOC_ICON.tiktok}</span>${T('tiktok')}</a>`:''}${vid?`<a href="${vid}" target="_blank" rel="noopener"><span class="ft-ic">${SOC_ICON.youtube}</span>${T('lastVideo')}</a>`:(L.youtube?'':`<span class="muted">${T('videoSoon')}</span>`)}</div>
    <div class="foot-col"><h4>${T('where')}</h4>${I18N[LANG].jnNav?`<a class="foot-join" href="#join">⚾ ${T('jnNav')}</a>`:''}${I18N[LANG].guNav?`<a class="foot-join" href="#guide">🧭 ${T('guNav')}</a>`:''}<a class="foot-loc" href="https://maps.google.com/?q=40.4306275,49.9843899" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>${T('place')}</span></a></div>
    <div class="foot-map"><iframe data-src="https://maps.google.com/maps?q=40.4306275,49.9843899&t=k&z=17&hl=${LANG}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="${T('where')}" tabindex="-1"></iframe>
      <a class="foot-map-open" href="https://www.google.com/maps?q=40.4306275,49.9843899&z=17" target="_blank" rel="noopener">${T('mapOpen')} ↗</a></div>
    <div class="foot-side"><div id="foot-next"></div>
      <div class="foot-qr"><button type="button" class="fq-code" onclick="qrBig()" aria-label="QR"><svg viewBox="-2 -2 29 29" shape-rendering="crispEdges" aria-hidden="true"><rect x="-2" y="-2" width="29" height="29" rx="2" fill="#fff"/><path d="M0 0h7v1h-7zM8 0h1v1h-1zM11 0h4v1h-4zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h6v1h-6zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h2v1h-2zM13 3h3v1h-3zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM12 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM12 8h3v1h-3zM16 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM0 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM12 9h2v1h-2zM15 9h2v1h-2zM18 9h2v1h-2zM21 9h1v1h-1zM23 9h2v1h-2zM2 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM11 10h1v1h-1zM15 10h2v1h-2zM21 10h2v1h-2zM24 10h1v1h-1zM0 11h2v1h-2zM3 11h1v1h-1zM5 11h1v1h-1zM8 11h2v1h-2zM11 11h3v1h-3zM16 11h3v1h-3zM21 11h1v1h-1zM1 12h1v1h-1zM3 12h4v1h-4zM8 12h2v1h-2zM12 12h2v1h-2zM16 12h1v1h-1zM18 12h1v1h-1zM24 12h1v1h-1zM1 13h1v1h-1zM3 13h2v1h-2zM7 13h1v1h-1zM10 13h1v1h-1zM12 13h1v1h-1zM15 13h2v1h-2zM18 13h2v1h-2zM23 13h2v1h-2zM0 14h3v1h-3zM4 14h3v1h-3zM12 14h4v1h-4zM18 14h1v1h-1zM21 14h2v1h-2zM24 14h1v1h-1zM3 15h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM9 15h1v1h-1zM11 15h2v1h-2zM14 15h1v1h-1zM18 15h4v1h-4zM0 16h5v1h-5zM6 16h3v1h-3zM13 16h8v1h-8zM23 16h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM13 17h2v1h-2zM16 17h1v1h-1zM20 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h1v1h-1zM11 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM10 19h1v1h-1zM13 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM23 19h2v1h-2zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM9 20h5v1h-5zM15 20h6v1h-6zM23 20h2v1h-2zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM9 21h1v1h-1zM12 21h1v1h-1zM16 21h2v1h-2zM20 21h1v1h-1zM22 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM10 22h1v1h-1zM12 22h5v1h-5zM19 22h3v1h-3zM23 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM11 23h2v1h-2zM14 23h1v1h-1zM16 23h2v1h-2zM19 23h2v1h-2zM0 24h7v1h-7zM8 24h1v1h-1zM10 24h1v1h-1zM13 24h2v1h-2zM16 24h3v1h-3zM21 24h1v1h-1zM24 24h1v1h-1z" fill="#0B1626"/></svg></button>
        <span class="fq-txt"><b class="fq-pc">${T('qrT')}</b><b class="fq-ph">${T('qrTm')}</b><i class="fq-pc">${T('qrS')}</i><i class="fq-ph">${T('qrSm')}</i>
        <button type="button" class="fq-share" onclick="qrShare()"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>${T('qrShare')}</button></span></div></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${lg} · ${T('footer')}</span>
    <span class="foot-set"><button type="button" class="thm-btn thm-foot up-btn" onclick="sbUp()" aria-label="Up"></button><button type="button" class="thm-btn thm-foot" onclick="sbTheme()" aria-label="Theme"></button><span class="lang" role="group" aria-label="${T('language')}">${langs}</span></span></div>`;
}
/* ---------- Счётчик посещений (GoatCounter, без cookies) ---------- */
function countView(){ try{ if(window.goatcounter&&window.goatcounter.count) window.goatcounter.count({path:'/'+((location.hash||'').slice(1)||'rating')}); }catch(e){} }
function initAnalytics(){
  const code=S.analytics&&S.analytics.goatcounter; if(!code) return;
  window.goatcounter={no_onload:true};
  const sc=document.createElement('script'); sc.async=true; sc.src='https://gc.zgo.at/count.js';
  sc.dataset.goatcounter=`https://${code}.goatcounter.com/count`; sc.onload=countView; document.head.appendChild(sc);
}
function setLang(l){ LANG=l; try{localStorage.setItem('lang',LANG);}catch(e){} if(S.demo&&I18N[LANG].demoBanner) document.getElementById('demo-banner').innerHTML=T('demoBanner'); chrome(); route(); }
function route(){
  const h=(location.hash||'').slice(1), i=h.indexOf('-');
  const page=i<0?h:h.slice(0,i), id=i<0?'':h.slice(i+1);
  const navKey={games:'games',game:'games',teams:'teams',records:'records',rules:'rules',compare:'compare'}[page]||'home';
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.nav===navKey));
  const FR=window.FEATURE_ROUTES||{};
  if(page==='player') player(id); else if(page==='game') game(id); else if(page==='games') games(); else if(FR[page]) FR[page](id); else home();
}
document.querySelectorAll('.top .lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
function start(){ load().then(()=>{const db=document.getElementById('demo-banner'); db.hidden=!S.demo; if(S.demo&&I18N[LANG].demoBanner) db.innerHTML=T('demoBanner'); chrome(); route(); initAnalytics(); initPeek(); window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0);countView();});})
  .catch(e=>{chrome(); app().innerHTML=`<p class="muted">${T('loadErr')}: ${e.message}</p>`;}); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
;
/* ==== theme.js ==== */
/* Оформление «Ночной матч · снаряжение» (вариант A3, 10.11.2026):
   значки софтбола (бита, перчатка, мяч, база, кепка), полоса значков под шапкой,
   подпись «Любительский софтбол в Баку». Значки — window.SBI(name, size). */
(function(){
  const P={
    glove:'<path d="M7 21v-7.5a1.5 1.5 0 0 1 3 0V5a1.5 1.5 0 0 1 3 0V3.8a1.5 1.5 0 0 1 3 0V5.5a1.5 1.5 0 0 1 3 0v7.5c0 4.5-2.7 8-6.5 8z"/><path d="M7 15.5L4.2 12.6a1.6 1.6 0 0 1 2.3-2.2L7 11"/><path d="M10 14h6"/>',
    plate:'<path d="M4 4h16v9l-8 7-8-7z"/>',
    bat:'<path d="M4.5 19.5l2-2"/><path d="M6.5 17.5L18 6a2.5 2.5 0 0 1 3.5 3.5L10 21z"/>',
    ball:'<circle cx="12" cy="12" r="9"/><path d="M6.5 5c2 2.5 2 11.5 0 14M17.5 5c-2 2.5-2 11.5 0 14"/>',
    hr:'<circle cx="16" cy="9" r="5"/><path d="M13 5.5c1 1.5 1 5.5 0 7M19 5.5c-1 1.5-1 5.5 0 7"/><path d="M3 20l6-6M3 15l4-4M8 21l3-3"/>',
    star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    cap:'<path d="M3 15c0-5 4-9 9-9s8 3.5 8.5 8H3z"/><path d="M12 6v8M20.5 14l2 1H3"/>',
    fire:'<path d="M12 21c-4 0-6-2.5-6-6 0-4 4-6 4-10 3 2 4 4 4 6 1-1 1.5-2 1.5-3 2 2 2.5 4.5 2.5 7 0 3.5-2 6-6 6z"/>',
    trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    diamond:'<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 21v-2"/>',
    news:'<rect x="3" y="4.5" width="14.5" height="15.5" rx="2"/><path d="M17.5 8.5H20a1 1 0 0 1 1 1V18a2 2 0 0 1-2 2H5.5"/><path d="M6.5 8.5h7.5M6.5 12h7.5M6.5 15.5h4.5"/>',
    sun:'<circle cx="8.5" cy="8" r="3"/><path d="M8.5 2.5v1M3 8h1M4.6 4.1l.7.7M12.4 4.1l-.7.7"/><path d="M7.5 20.5h10a4 4 0 0 0 .4-8 5.2 5.2 0 0 0-9.9 1.4 3.3 3.3 0 0 0-.5 6.6z"/>',
    medal:'<path d="M7.5 2.5h3l2 5M16.5 2.5h-3l-1.2 3"/><circle cx="12" cy="14.5" r="6.5"/><path d="M12 11l1.1 2.2 2.4.35-1.75 1.7.42 2.4L12 16.5l-2.17 1.15.42-2.4-1.75-1.7 2.4-.35z"/>',
    pulse:'<path d="M2.5 12h4l2.5-6.5 4.5 13 3-8.5 1.5 2H21.5"/>',
    chart:'<path d="M3 20.5h18"/><rect x="4.5" y="11" width="3.5" height="7.5" rx="1"/><rect x="10.25" y="4.5" width="3.5" height="14" rx="1"/><rect x="16" y="14" width="3.5" height="4.5" rx="1"/>',
    field:'<path d="M12 21.5L2.8 12.3a13 13 0 0 1 18.4 0z"/><path d="M12 21.5l-4.2-4.2L12 13l4.2 4.3z"/>',
    cal:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2"/>',
    users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.6 3-5.5 6-5.5s5.4 1.9 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c2.6.2 4.1 2 4.5 5"/>',
    list:'<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/>',
    play:'<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
    chat:'<path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17H10l-5 4v-4H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5z"/>',
    live:'<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>',
    shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    book:'<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>'
  };
  window.SBI=(n,s=20,w=2)=>`<svg class="sbi" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||P.ball}</svg>`;
  // бита: набалдашник, тонкая ручка, плавное расширение к бочке, скруглённый конец (ось x, длина ~92)
  const BAT='<ellipse cx="7.5" cy="50" rx="3.2" ry="5.4"/><path d="M9.5 48.1L42 47.7C56 47.1 64 44.1 78 43.8L90 43.8Q96.5 43.8 96.5 50Q96.5 56.2 90 56.2L78 56.2C64 55.9 56 52.9 42 52.3L9.5 51.9Z"/>';
  window.SB_BAT=BAT;
  // скрещённые биты (бочками вверх) и мяч над перекрестьем
  window.SB_BATS=(c,seam)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${c}"><g transform="rotate(-45 50 50)">${BAT}</g><g transform="rotate(-135 50 50)">${BAT}</g></g>`+
    `<circle cx="50" cy="27" r="11" fill="${c}"/><path d="M43.5 18.5c3 4.5 3 12.5 0 17M56.5 18.5c-3 4.5-3 12.5 0 17" fill="none" stroke="${seam||'#FFFFFF'}" stroke-width="1.6" stroke-linecap="round"/></svg>`;

  Object.assign(I18N.ru,{sbTag:'Любительский софтбол в Баку',sbWhen:'по воскресеньям · 08:00 · Əmircan',sbHits:'хиты',sbRuns:'пробежки',winW:'Победа',lossW:'Поражение',tieW:'Ничья'});
  Object.assign(I18N.az,{sbTag:'Bakıda həvəskar softbol',sbWhen:'bazar günləri · 08:00 · Əmircan',sbHits:'hitlər',sbRuns:'qaçışlar',winW:'Qələbə',lossW:'Məğlubiyyət',tieW:'Heç-heçə'});
  Object.assign(I18N.en,{sbTag:'Amateur softball in Baku',sbWhen:'Sundays · 08:00 · Əmircan',sbHits:'hits',sbRuns:'runs',winW:'Win',lossW:'Loss',tieW:'Tie'});

  // полоса значков под шапкой
  // полоса бейсбольных значков под шапкой (14.11.2026): двухцветные — контур тёмно-синий, детали красные
  const STRIP={
    // мяч: два шва со стежками
    ball:'<circle cx="16" cy="16" r="12.5" class="o"/><path class="r" d="M9.6 6.6c3.4 3 3.4 15.8 0 18.8M22.4 6.6c-3.4 3-3.4 15.8 0 18.8"/><path class="r t" d="M10.4 9.6l2.2-.7M11.3 13l2.3-.3M11.3 19l2.3.3M10.4 22.4l2.2.7M21.6 9.6l-2.2-.7M20.7 13l-2.3-.3M20.7 19l-2.3.3M21.6 22.4l-2.2.7"/>',
    // скрещённые биты
    bats:'<path class="o" d="M6.2 26.6l2.6-2.6M8.8 24L21.9 9.4a2.6 2.6 0 0 1 3.7 3.7L11 26.2zM25.8 26.6l-2.6-2.6M23.2 24L10.1 9.4a2.6 2.6 0 0 0-3.7 3.7L21 26.2z"/><circle cx="5.6" cy="27.2" r="1.3" class="r f"/><circle cx="26.4" cy="27.2" r="1.3" class="r f"/>',
    // ловушка (перчатка) с мячом
    glove:'<path class="o" d="M9 28c-2.6-1.4-4-4-4-7.4V12a2 2 0 0 1 4 0V7.6a2 2 0 0 1 4 0V6.2a2 2 0 0 1 4 0v1.4a2 2 0 0 1 4 0v6.2l1.6-1.5a2.2 2.2 0 0 1 3 3.2L19.8 22c-1.8 3.9-4.8 6-8.6 6z"/><path class="r" d="M9 13v5.5M13 9v8M17 8v8"/><circle cx="23.6" cy="23.6" r="4.2" class="o w"/><path class="r" d="M21.2 20.7c1 1 1 4.8 0 5.8M26 20.7c-1 1-1 4.8 0 5.8"/>',
    // «дом»
    plate:'<path class="o" d="M7 6.5h18v11.2L16 26.5l-9-8.8z"/><path class="r" d="M10.5 10h11"/>',
    // шлем отбивающего
    helmet:'<path class="o" d="M5.5 20.5C5.5 13 10 7.5 16.5 7.5c5.3 0 9.5 3.7 10 9.5l-.3 3.5z"/><path class="o" d="M5.5 20.5h22l-1.5 3H9.5z"/><path class="r" d="M15 12.5c1.6-1.5 4.2-1.9 6.2-.9"/><circle cx="12.5" cy="17" r="1.6" class="r f"/>',
    // поле-ромб с базами
    diamond:'<path class="o" d="M16 4.5L27.5 16 16 27.5 4.5 16z"/><circle cx="16" cy="16" r="2.2" class="r"/><rect x="14.4" y="2.9" width="3.2" height="3.2" rx=".6" transform="rotate(45 16 4.5)" class="r f"/><rect x="25.9" y="14.4" width="3.2" height="3.2" rx=".6" transform="rotate(45 27.5 16)" class="r f"/><rect x="2.9" y="14.4" width="3.2" height="3.2" rx=".6" transform="rotate(45 4.5 16)" class="r f"/>',
    // кепка
    cap:'<path class="o" d="M5 19.5C5 12.6 9.8 8 16 8s10.5 4.2 11 10.5"/><path class="o" d="M5 19.5h23.5c1.2 0 1.7 1.5.7 2.2l-1.2.8H5z"/><path class="r" d="M16 8v11.5M10.5 10.5c1.2 2.7 1.6 5.8 1.3 9M21.5 10.5c-1.2 2.7-1.6 5.8-1.3 9"/><circle cx="16" cy="7.4" r="1.1" class="r f"/>'
  };
  const stripIc=n=>`<svg class="eq" viewBox="0 0 32 32" aria-hidden="true">${STRIP[n]}</svg>`;
  function strip(){
    const el=document.getElementById('eq-strip'); if(!el||el.childElementCount) return;
    const set=['ball','bats','glove','plate','helmet','diamond','cap'];
    let h=''; for(let i=0;i<42;i++) h+=stripIc(set[i%set.length]);
    el.innerHTML=h;
  }
  // ---------- значки у всех заголовков разделов (одного размера) ----------
  // ключ перевода заголовка → значок; заголовок узнаём по тексту на текущем языке
  const TITLE_IC={roster:'users',leaders:'medal',leadersOff:'medal',table:'chart',byGame:'chart',allGames:'list',games:'cal',
    cNext:'cal',cPlays:'list',cLiveBox:'chart',cComments:'chat',cRequests:'users',cSchedule:'cal',cLiveAdmin:'live',cUsers:'users',
    pitching:'ball',scTitle:'shield',mvAdmin:'medal',bgTitle:'star',rcAwards:'trophy',rcGame:'star',rcSeason:'cal',rcBadges:'star',achT:'star',achGallery:'medal',chTitle:'users',hlTitle:'play',hlGame:'play',pbT:'list',
    fdTitle:'news',spTitle:'field',wxTitle2:'sun',wxTitle:'sun',nwTitle:'news',glTitle:'play'};
  function titleIcon(txt){
    const L=I18N[LANG]||{};
    for(const [k,ic] of Object.entries(TITLE_IC)){
      let v=L[k]; if(typeof v==='function'){ try{ v=v(new Date().getFullYear()); }catch(e){ v=null; } }
      if(typeof v==='string'&&v&&(txt===v||txt.startsWith(v.split(' ')[0]+' ')&&k.startsWith('leaders'))) return ic;
      if(typeof v==='string'&&v&&txt.startsWith(v)) return ic;
    }
    return null;
  }
  let decorate=function(){
    document.querySelectorAll('#app .section-title h2').forEach(h=>{
      const ic=h.dataset.ic||titleIcon(h.textContent.trim()); if(!ic) return;
      const old=h.querySelector(':scope > svg.sbi');
      if(old&&old.dataset.ic===ic) return;
      if(old) old.remove();
      h.insertAdjacentHTML('afterbegin',SBI(ic,28,2.1).replace('<svg ',`<svg data-ic="${ic}" `));
    });
  };
  // маленькие значки у подзаголовков карточек («Последняя игра», «Игрок матча», «Следующая игра», «Сейчас отбивает»)
  const EYE_IC={lastGame:'cal',firstGame:'cal',potg:'medal',cNextOne:'cal',cAtBat:'bat',cProfile:'users'};
  function decorateEyebrows(){
    const L=I18N[LANG]||{};
    document.querySelectorAll('#app .card .eyebrow').forEach(el=>{
      if(el.querySelector('svg.sbi')) return;
      const t=el.textContent.trim();
      for(const [k,ic] of Object.entries(EYE_IC)){ const v=L[k]; if(typeof v==='string'&&v&&t.startsWith(v)){ el.insertAdjacentHTML('afterbegin',SBI(ic,15,2.3)); el.classList.add('eb-ic'); break; } }
    });
  }
  decorate=function(){}; // 22.12.2026: значки у заголовков разделов и подзаголовков убраны — они были не у всех и ничего не поясняли
  window.sbDecorate=decorate;
  let decT=0; const decLater=()=>{ cancelAnimationFrame(decT); decT=requestAnimationFrame(decorate); };

  // ---------- нижние вкладки в приложении на телефоне ----------
  const TI={
    home:'<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    games:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    teams:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.6 3-5.5 6-5.5s5.4 1.9 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c2.6.2 4.1 2 4.5 5"/>',
    records:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
    rules:'<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>',
    me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4-6.4 8-6.4s7 2.2 8 6.4"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    live:'<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
    admin:'<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    compare:'<path d="M7 4v16M17 4v16"/><path d="M3 8l4-4 4 4M13 16l4 4 4-4"/>',
    close:'<path d="M6 6l12 12M18 6L6 18"/>'
  };
  const tico=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TI[n]}</svg>`;
  Object.assign(I18N.ru,{tbHome:'Главная',tbGames:'Игры',tbTeams:'Составы',tbRecords:'Рекорды',tbRules:'Правила',tbMe:'Профиль',tbIn:'Войти'});
  Object.assign(I18N.az,{tbHome:'Əsas',tbGames:'Oyunlar',tbTeams:'Heyət',tbRecords:'Rekordlar',tbRules:'Qaydalar',tbMe:'Profil',tbIn:'Daxil ol'});
  Object.assign(I18N.en,{tbHome:'Home',tbGames:'Games',tbTeams:'Teams',tbRecords:'Records',tbRules:'Rules',tbMe:'Profile',tbIn:'Log in'});
  Object.assign(I18N.ru,{tbMenu:'Меню',mnTitle:'Все разделы',mnHome:'Рейтинг',mnHomeD:'таблица, лидеры, галерея',mnGames:'Игры',mnGamesD:'результаты и протоколы',mnTeams:'Составы',mnTeamsD:'деление на команды, голосование',mnRecords:'Рекорды',mnRecordsD:'лучшие показатели',mnRules:'Правила',mnRulesD:'как играем и считаем рейтинг',mnCompareD:'два игрока бок о бок',mnLive:'Прямой эфир',mnLiveD:'счёт идущей игры',mnMe:'Мой профиль',mnMeD:'аккаунт, дата рождения',mnIn:'Войти',mnInD:'или зарегистрироваться',mnAdmin:'Админ',mnAdminD:'управление сайтом',mnLang:'Язык',mnTheme:'Тема'});
  Object.assign(I18N.az,{tbMenu:'Menyu',mnTitle:'Bütün bölmələr',mnHome:'Reytinq',mnHomeD:'cədvəl, liderlər, qalereya',mnGames:'Oyunlar',mnGamesD:'nəticələr və protokollar',mnTeams:'Komandalar',mnTeamsD:'heyətlərə bölgü, səsvermə',mnRecords:'Rekordlar',mnRecordsD:'ən yaxşı göstəricilər',mnRules:'Qaydalar',mnRulesD:'necə oynayırıq və reytinq',mnCompareD:'iki oyunçu yan-yana',mnLive:'Canlı',mnLiveD:'gedən oyunun hesabı',mnMe:'Profilim',mnMeD:'hesab, doğum tarixi',mnIn:'Daxil ol',mnInD:'və ya qeydiyyat',mnAdmin:'Admin',mnAdminD:'saytın idarəsi',mnLang:'Dil',mnTheme:'Mövzu'});
  Object.assign(I18N.en,{tbMenu:'Menu',mnTitle:'All sections',mnHome:'Rating',mnHomeD:'table, leaders, gallery',mnGames:'Games',mnGamesD:'results and box scores',mnTeams:'Teams',mnTeamsD:'team split, voting',mnRecords:'Records',mnRecordsD:'best performances',mnRules:'Rules',mnRulesD:'how we play and rate',mnCompareD:'two players side by side',mnLive:'Live',mnLiveD:'score of the game in progress',mnMe:'My profile',mnMeD:'account, birthday',mnIn:'Log in',mnInD:'or sign up',mnAdmin:'Admin',mnAdminD:'site management',mnLang:'Language',mnTheme:'Theme'});
  const appMode=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||/[?&]app=1/.test(location.search);
  function section(){
    const h=location.hash||'#rating';
    if(/^#(games|game-|live)/.test(h)) return 'games';
    if(/^#teams/.test(h)) return 'teams';
    if(/^#records/.test(h)) return 'records';
    if(/^#rules/.test(h)) return 'rules';
    if(/^#(me|admin)/.test(h)) return 'me';
    return 'home';
  }
  // нижнее меню — в приложении и на любом телефоне (21.11.2026); последняя вкладка «Меню» открывает все разделы
  const tabMode=()=>appMode()||matchMedia('(max-width:820px)').matches;
  function drawTabs(){
    const de=document.documentElement;
    if(!tabMode()){ de.classList.remove('tab-mode'); return; }
    if(appMode()) de.classList.add('app-mode');
    de.classList.add('tab-mode');
    let bar=document.getElementById('tabbar');
    if(!bar){ bar=document.createElement('nav'); bar.id='tabbar'; bar.className='tabbar'; bar.setAttribute('aria-label','Menu'); document.body.appendChild(bar); }
    const player=!!(window.CL&&CL.canDecide&&CL.canDecide());
    const logged=!!document.querySelector('#acct .acct-me');
    const failed=!!document.querySelector('#acct .acct-off');
    const tabs=[['home','#rating','tbHome'],['games','#games','tbGames'],player?['teams','#teams','tbTeams']:['rules','#rules','tbRules'],['records','#records','tbRecords']];
    const cur=section(), inMenu=!tabs.some(t=>t[0]===cur)&&cur!=='home';
    bar.style.gridTemplateColumns='repeat(5,minmax(0,1fr))'; bar.classList.remove('t6');
    bar.innerHTML=tabs.map(([k,href,t])=>`<a href="${href}" class="${cur===k?'on':''}"${cur===k?' aria-current="page"':''}>${tico(k)}<span>${T(t)}</span></a>`).join('')+
      `<button type="button" class="tb-menu${inMenu||document.getElementById('sb-menu')?' on':''}" onclick="sbMenu()" aria-haspopup="dialog">${tico('menu')}<span>${T('tbMenu')}</span></button>`;
    const m=document.getElementById('sb-menu'); if(m) fillMenu(m);
  }
  function fillMenu(m){
    const player=!!(window.CL&&CL.canDecide&&CL.canDecide()), logged=!!document.querySelector('#acct .acct-me'), failed=!!document.querySelector('#acct .acct-off');
    const adm=!!(window.CL&&CL.ctx&&(()=>{ try{ return CL.ctx().isAdmin(); }catch(e){ return false; } })());
    const cur=section();
    const it=(k,href,t,d,on)=>`<a class="mn-it${on?' on':''}" href="${href}" onclick="sbMenu(false)"><span class="mn-ic">${tico(k)}</span><span class="mn-tx"><b>${T(t)}</b><small>${T(d)}</small></span></a>`;
    const rows=[it('home','#rating','mnHome','mnHomeD',cur==='home'),it('games','#games','mnGames','mnGamesD',cur==='games'),
      player?it('teams','#teams','mnTeams','mnTeamsD',cur==='teams'):'',it('records','#records','mnRecords','mnRecordsD',cur==='records'),
      ...[['predict',window.PRED,'pr'],['hall',window.HALL,'ha']].map(([k,m,t])=>m?`<a class="mn-it${location.hash==='#'+k?' on':''}" href="#${k}" onclick="sbMenu(false)"><span class="mn-ic">${m.ico}</span><span class="mn-tx"><b>${T(t+'Nav')}</b><small>${T(t+'NavD')}</small></span></a>`:''),it('compare','#compare','navCompare','mnCompareD',/^#compare/.test(location.hash)),it('rules','#rules','mnRules','mnRulesD',cur==='rules'),it('live','#live','mnLive','mnLiveD',/^#live/.test(location.hash)),
      logged?it('me','#me','mnMe','mnMeD',/^#me/.test(location.hash)):`<button class="mn-it" type="button" onclick="sbMenu(false);${failed?'CL.oldBrowser()':"CL.auth('login')"}"><span class="mn-ic">${tico('me')}</span><span class="mn-tx"><b>${T('mnIn')}</b><small>${T('mnInD')}</small></span></button>`,
      window.PUSH&&PUSH.ok()?`<button class="mn-it" type="button" onclick="sbMenu(false);PUSH.open()"><span class="mn-ic">${PUSH.ico}</span><span class="mn-tx"><b>${T('puNav')}</b><small>${T('puNavD')}</small></span></button>`:'',
      adm?it('admin','#admin','mnAdmin','mnAdminD',/^#admin/.test(location.hash)):''].join('');
    const dk=document.documentElement.classList.contains('theme-dark');
    m.innerHTML=`<div class="mn-back" onclick="sbMenu(false)"></div><div class="mn-sheet" role="dialog" aria-modal="true" aria-label="${T('mnTitle')}">
      <div class="mn-grab"></div><div class="mn-head"><b>${T('mnTitle')}</b><button type="button" class="mn-x" onclick="sbMenu(false)" aria-label="✕">${tico('close')}</button></div>
      ${window.GUIDE?`<a class="mn-guide" href="#guide" onclick="sbMenu(false)"><span>🧭</span><b>${T('guNav')}</b><small>${T('guNavD')}</small><em>›</em></a>`:''}<div class="mn-list">${rows}</div>
      <div class="mn-foot"><div class="mn-lang"><span>${T('mnLang')}</span>${['az','ru','en'].map(l=>`<button type="button" class="${LANG===l?'on':''}" onclick="setLang('${l}');sbMenu(true)">${l.toUpperCase()}</button>`).join('')}</div>
        <button type="button" class="mn-thm" onclick="sbTheme();sbMenu(true)">${dk?'☀️':'🌙'} ${T(dk?'thmToLight':'thmToDark')}</button></div></div>`;
  }
  window.sbMenu=function(open){
    let m=document.getElementById('sb-menu');
    if(open===undefined) open=!m;
    if(!open){ if(m){ m.classList.remove('show'); setTimeout(()=>{ m.remove(); drawTabs(); },180); document.documentElement.classList.remove('mn-open'); } return; }
    if(!m){ m=document.createElement('div'); m.id='sb-menu'; document.body.appendChild(m); requestAnimationFrame(()=>m.classList.add('show')); }
    document.documentElement.classList.add('mn-open'); fillMenu(m); drawTabs();
  };
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&document.getElementById('sb-menu')) sbMenu(false); });
  window.drawTabs=drawTabs;
  function init(){
    strip();
    const appEl=document.getElementById('app'); if(appEl) new MutationObserver(decLater).observe(appEl,{childList:true,subtree:true}); decLater();
    drawTabs();
    window.addEventListener('hashchange',()=>{ const m=document.getElementById('sb-menu'); if(m) m.remove(), document.documentElement.classList.remove('mn-open'); drawTabs(); });
    matchMedia('(max-width:820px)').addEventListener?.('change',drawTabs);
    const acct=document.getElementById('acct');
    if(acct) new MutationObserver(()=>drawTabs()).observe(acct,{childList:true});
    if(typeof window.chrome==='function'){ const oc=window.chrome; window.chrome=function(){ const r=oc.apply(this,arguments); drawTabs(); return r; }; }
  }
  // ---------- переключатель темы: светлая (по умолчанию) / тёмная (14.11.2026) ----------
  Object.assign(I18N.ru,{thmToDark:'Тёмная тема',thmToLight:'Светлая тема',toTop:'Наверх'});
  Object.assign(I18N.az,{thmToDark:'Tünd mövzu',thmToLight:'İşıqlı mövzu',toTop:'Yuxarı'});
  Object.assign(I18N.en,{thmToDark:'Dark theme',thmToLight:'Light theme',toTop:'Back to top'});
  const MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
  const UP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></svg>';
  window.sbUp=function(){ try{ window.scrollTo({top:0,behavior:'smooth'}); }catch(e){ window.scrollTo(0,0); } };
  const isDark=()=>document.documentElement.classList.contains('theme-dark');
  function drawThm(){
    const d=isDark(), t=T(d?'thmToLight':'thmToDark');
    const up=T('toTop');
    document.querySelectorAll('.up-btn').forEach(b=>{ b.innerHTML=UP+`<span>${up}</span>`; b.title=up; b.setAttribute('aria-label',up); });
    document.querySelectorAll('.thm-btn:not(.up-btn)').forEach(b=>{ b.innerHTML=(d?SUN:MOON)+(b.classList.contains('thm-foot')?`<span>${t}</span>`:''); b.title=t; b.setAttribute('aria-label',t); });
  }
  window.sbTheme=function(){
    const d=!isDark(), l=document.getElementById('light-css');
    document.documentElement.classList.toggle('theme-dark',d);
    const m=document.querySelector('meta[name=theme-color]'); if(m) m.content=d?'#070D18':'#FFFFFF';
    try{ localStorage.setItem('sb.theme',d?'dark':'light'); }catch(e){}
    drawThm();
  };
  window.addEventListener('hashchange',()=>setTimeout(drawThm,0));
  if(typeof window.chrome==='function'){ const oc2=window.chrome; window.chrome=function(){ const r=oc2.apply(this,arguments); drawThm(); return r; }; }
  const _setL=window.setLang; if(typeof _setL==='function') window.setLang=function(){ const r=_setL.apply(this,arguments); drawThm(); return r; };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>{drawThm();}); else drawThm();
  setTimeout(drawThm,500);

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

/* Автообновление (21.11.2026): приложение с домашнего экрана iPhone держит старую страницу в кеше.
   При запуске и при возврате в приложение (не чаще раза в 5 минут) сверяем версии файлов (?v=) с сайтом;
   если на сайте новее — обновляем кеш страницы и перезагружаем один раз. */
(function(){
  const vers=html=>[...html.matchAll(/\b([\w-]+\.(?:js|css))\?v=(\d+)/g)].map(m=>m[1]+m[2]).sort().join(',');
  let last=0;
  async function check(){
    if(Date.now()-last<5*60e3||!navigator.onLine) return; last=Date.now();
    try{
      const url=location.pathname.replace(/[^/]*$/,'')+'index.html';
      const r=await fetch(url,{cache:'no-cache'}); if(!r.ok) return;
      const fresh=vers(await r.text()), cur=vers(document.documentElement.outerHTML);
      if(!fresh||fresh===cur) return;
      const k='sb.upd.'+fresh.length+'.'+fresh.slice(-40); if(sessionStorage.getItem(k)) return; sessionStorage.setItem(k,'1');
      await fetch(url,{cache:'reload'}).catch(()=>{}); await fetch(location.pathname,{cache:'reload'}).catch(()=>{});
      if(document.querySelector('.modal.open,#cl-modal input:focus')) return;
      location.reload();
    }catch(e){}
  }
  addEventListener('load',()=>setTimeout(check,1500));
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden) check(); });
})();
;
/* ==== features.js ==== */
// Softball Baku — дополнительные разделы сайта (работают без сервера, всё считается в браузере).
// Составы (балансировщик), рекорды/достижения/награды, партнёры и соперники,
// моменты из видео, картинка карточки для WhatsApp, демо-режим (?demo=1).
'use strict';

/* ---------- Переводы ---------- */
Object.assign(I18N.ru,{
  rtg:'Рейтинг',navTeams:'Составы',navRecords:'Рекорды',navRules:'Правила',
  demoBanner:'ДЕМО: статистика вымышленная, игроки настоящие · <a href="./">выйти из демо</a>',
  tmTitle:'Разделить на команды',tmSub:'Отметьте, кто пришёл, — сайт разделит всех на две равные команды по рейтингу и позициям.',
  tmEditHint:'✎ Перетащите игрока на нужную позицию (в том числе в другую команду) — игроки поменяются местами. Позицию можно сменить, нажав на неё, а «+ Добавить позицию» создаёт пустую ячейку.',tmDropHere:'перетащите сюда игрока',tmAddSlot:'Добавить позицию',tmDelSlot:'Убрать пустую позицию',tmEditReset:'Вернуть позиции программы',tmEdited:'изменено вручную',tmAll:'Выбрать всех',tmNone:'Очистить',tmPresent:n=>`Пришли: ${n}`,tmGo:'Разделить',tmAgain:'Другой вариант',tmCopy:'Скопировать для WhatsApp',tmCopied:'Скопировано',tmScorer:'Начать игру в счётчике',tmScorerLink:'Ссылка на счётчик с этими составами',tmLinkCopied:'Ссылка скопирована: откройте её на телефоне',
  tmNeed:'Отметьте хотя бы 4 игроков',tmPC:'Питчер и кэтчер в каждой команде',tmLevels:'Уровень игроков',tmLevelsHint:'Для игроков без статистики сила — ваша оценка (по умолчанию 6.5). После игр берётся настоящий рейтинг.',
  tmBalance:'Баланс',tmSubC:'сменный кэтчер — ловит любой свободный игрок',tmSubCs:'сменный',tmAvg:'средняя сила',tmEH:'EH',tmEst:'оценка',
  rcTitle:'Рекорды и награды',rcAwards:'Награды сезона',rcLeader:'текущий лидер',rcGame:'Рекорды одной игры',rcSeason:'Рекорды сезона',rcBadges:'Достижения',rcEmpty:'Рекорды и награды появятся после первых игр сезона.',
  rcEarned:n=>`получили: ${n}`,rcNobody:'пока никто',
  bgTitle:'Достижения',bgOf:(a,b)=>`${a} из ${b}`,
  chTitle:'С кем ты побеждаешь',chBest:'Лучшие партнёры',chHard:'Неудобные соперники',chHint:'от 2 игр вместе / против',chNone:'Нужно больше игр, чтобы посчитать.',chWith:'вместе',chVs:'против',
  hlTitle:'Моменты на видео',hlGame:'Моменты игры',
  shGame:'Итоги игры картинкой',shGameT:'Итоги игры',shFinal:'Итог игры',shBest:'Лучшие игроки',shBtn:'Поделиться карточкой',shTitle:'Карточка для WhatsApp',shShare:'Отправить',shDownload:'Скачать картинку',shClose:'Закрыть',shSeason:d=>`Сезон ${d.season} стартует ${d.start}`,
  pbT:'Протокол игры',pbAll:'Развернуть всё',pbNone:'Свернуть',pbTop:'верх',pbBot:'низ',pbInn:'иннинг',pbRuns:n=>`${n} ${n===1?'ран':n>=2&&n<=4?'рана':'ранов'}`,pbHits:n=>`${n} ${n===1?'хит':n>=2&&n<=4?'хита':'хитов'}`,pbScored:'забили',pbOut:'аут',pbOuts:'аута',pbDP:'двойной аут',pbErr:'ошибка',pbBases:'базы',pbOutBases:'потом аут на базах',pbSelf:'сам',
  owShort:'за забор',owHint:'из них хоум-раны за забор',pbOW:'хоум-ран за забор',pbIP:'хоум-ран в поле',recOW:'Больше всего HR за забор',
  pbR:{'1B':'сингл','2B':'дабл','3B':'трипл',HR:'хоум-ран',BB:'BB',K:'страйк-аут',GO:'аут по земле',FO:'аут в воздухе',SAC:'сакрифайс',FC:'выбор полевого',RUN:'аут бегуна',ADV:'продвижение бегуна',ROE:'на базе по ошибке',E:'на базе по ошибке'},
  hlPrev:'Предыдущий',hlNext:'Следующий',hlOpen:'Открыть на YouTube',hlDl:'Скачать момент',
  hlTypes:{HR:'Хоум-ран','3B':'Трипл','2B':'Дабл','1B':'Сингл',K:'Страйк-аут',catch:'Поймал флай',DP:'Дабл-плей',SB:'Кража базы',play:'Момент'},
  awMVP:'MVP сезона',awMVPd:'лучший средний рейтинг',awBat:'Лучший отбивающий',awBatd:'самый высокий OPS',awHR:'Король хоум-ранов',awHRd:'больше всего HR',awRBI:'Король RBI',awRBId:'больше всего RBI',
  awGlove:'Золотая перчатка',awGloved:'лучшая игра в защите',awIron:'Железный человек',awIrond:'больше всего игр',awWin:'Победитель',awWind:'лучший процент побед',awSpeed:'Самые быстрые ноги',awSpeedd:'больше всего краж баз',awProg:'Прогресс сезона',awProgd:'рост рейтинга',
  recH:'Больше всего хитов',recHR:'Больше всего HR',recRBI:'Больше всего RBI',recR:'Больше всего ранов',recRat:'Лучший рейтинг',recSB:'Больше всего краж',recPO:'Больше всего аутов в защите',recStreak:'Самая длинная серия игр с хитом',recMulti:'Больше всего игр с 2+ хитами',
  games_:n=>`${n} ${plural('ru',n)}`
});
Object.assign(I18N.az,{
  rtg:'Reytinq',navTeams:'Komandalar',navRecords:'Rekordlar',navRules:'Qaydalar',
  demoBanner:'DEMO: statistika uydurmadır, oyunçular realdır · <a href="./">demodan çıx</a>',
  tmTitle:'Komandalara böl',tmSub:'Gələnləri qeyd edin — sayt hamını reytinq və mövqelərə görə iki bərabər komandaya bölər.',
  tmEditHint:'✎ Oyunçunu lazımi mövqeyə sürükləyin (digər komandaya da) — oyunçular yer dəyişəcək. Mövqeni basaraq dəyişmək olar, «+ Mövqe əlavə et» boş yer yaradır.',tmDropHere:'oyunçunu bura sürükləyin',tmAddSlot:'Mövqe əlavə et',tmDelSlot:'Boş mövqeni sil',tmEditReset:'Proqramın mövqelərini qaytar',tmEdited:'əl ilə dəyişdirilib',tmAll:'Hamısını seç',tmNone:'Təmizlə',tmPresent:n=>`Gələnlər: ${n}`,tmGo:'Böl',tmAgain:'Başqa variant',tmCopy:'WhatsApp üçün kopyala',tmCopied:'Kopyalandı',tmScorer:'Oyunu hesablayıcıda başla',tmScorerLink:'Bu heyətlərlə hesablayıcı linki',tmLinkCopied:'Link kopyalandı: telefonda açın',
  tmNeed:'Ən azı 4 oyunçu seçin',tmPC:'Hər komandada pitçer və ketçer',tmLevels:'Oyunçuların səviyyəsi',tmLevelsHint:'Statistikası olmayan oyunçular üçün güc — sizin qiymətiniz (standart 6.5). Oyunlardan sonra real reytinq götürülür.',
  tmBalance:'Balans',tmSubC:'növbəli ketçer — boş olan istənilən oyunçu tutur',tmSubCs:'növbəli',tmAvg:'orta güc',tmEH:'EH',tmEst:'qiymət',
  rcTitle:'Rekordlar və mükafatlar',rcAwards:'Mövsümün mükafatları',rcLeader:'hazırkı lider',rcGame:'Bir oyunun rekordları',rcSeason:'Mövsüm rekordları',rcBadges:'Nailiyyətlər',rcEmpty:'Rekordlar və mükafatlar mövsümün ilk oyunlarından sonra görünəcək.',
  rcEarned:n=>`qazananlar: ${n}`,rcNobody:'hələ heç kim',
  bgTitle:'Nailiyyətlər',bgOf:(a,b)=>`${b}-dən ${a}`,
  chTitle:'Kiminlə qalib gəlirsən',chBest:'Ən yaxşı tərəfdaşlar',chHard:'Çətin rəqiblər',chHint:'birlikdə / qarşı ən azı 2 oyun',chNone:'Hesablamaq üçün daha çox oyun lazımdır.',chWith:'birlikdə',chVs:'qarşı',
  hlTitle:'Videoda anlar',hlGame:'Oyunun anları',
  shGame:'Oyunun yekunu şəkil kimi',shGameT:'Oyunun yekunu',shFinal:'Oyunun yekunu',shBest:'Ən yaxşı oyunçular',shBtn:'Kartı paylaş',shTitle:'WhatsApp üçün kart',shShare:'Göndər',shDownload:'Şəkli yüklə',shClose:'Bağla',shSeason:d=>`${d.season} mövsümü ${d.start} başlayır`,
  pbT:'Oyunun protokolu',pbAll:'Hamısını aç',pbNone:'Bağla',pbTop:'yuxarı',pbBot:'aşağı',pbInn:'inninq',pbRuns:n=>`${n} ran`,pbHits:n=>`${n} hit`,pbScored:'evə gəldi',pbOut:'aut',pbOuts:'aut',pbDP:'ikiqat aut',pbErr:'səhv',pbBases:'baza',pbOutBases:'sonra bazalarda aut',pbSelf:'özü',
  owShort:'hasardan',owHint:'onlardan hasardan aşan homeranlar',pbOW:'hasardan aşan homeran',pbIP:'meydanda homeran',recOW:'Ən çox hasardan aşan HR',
  pbR:{'1B':'sinql','2B':'dabl','3B':'tripl',HR:'homeran',BB:'BB',K:'strayk-aut',GO:'yerdən aut',FO:'havadan aut',SAC:'sakrifays',FC:'müdafiəçinin seçimi',RUN:'qaçışçı aut',ADV:'qaçışçı irəlilədi',ROE:'səhvlə bazada',E:'səhvlə bazada'},
  hlPrev:'Əvvəlki',hlNext:'Növbəti',hlOpen:'YouTube-da aç',hlDl:'Anı yüklə',
  hlTypes:{HR:'Homeran','3B':'Tripl','2B':'Dabl','1B':'Sinql',K:'Strayk-aut',catch:'Flayı tutdu',DP:'Dabl-pley',SB:'Baza oğurluğu',play:'An'},
  awMVP:'Mövsümün MVP-si',awMVPd:'ən yüksək orta reytinq',awBat:'Ən yaxşı vuran',awBatd:'ən yüksək OPS',awHR:'Homeran kralı',awHRd:'ən çox HR',awRBI:'RBI kralı',awRBId:'ən çox RBI',
  awGlove:'Qızıl əlcək',awGloved:'ən yaxşı müdafiə',awIron:'Dəmir adam',awIrond:'ən çox oyun',awWin:'Qalib',awWind:'ən yüksək qələbə faizi',awSpeed:'Ən sürətli ayaqlar',awSpeedd:'ən çox baza oğurluğu',awProg:'Mövsümün irəliləyişi',awProgd:'reytinqin artımı',
  recH:'Ən çox hit',recHR:'Ən çox HR',recRBI:'Ən çox RBI',recR:'Ən çox ran',recRat:'Ən yüksək reytinq',recSB:'Ən çox oğurluq',recPO:'Müdafiədə ən çox aut',recStreak:'Hitli oyunların ən uzun seriyası',recMulti:'2+ hitli ən çox oyun',
  games_:n=>`${n} oyun`
});
Object.assign(I18N.en,{
  rtg:'Rating',navTeams:'Teams',navRecords:'Records',navRules:'Rules',
  demoBanner:'DEMO: made-up stats, real players · <a href="./">exit demo</a>',
  tmTitle:'Split into teams',tmSub:'Tick who showed up — the site splits everyone into two even teams by rating and positions.',
  tmEditHint:'✎ Drag a player onto any position (also to the other team) — the players swap. Tap a position to change it; “+ Add position” creates an empty slot.',tmDropHere:'drop a player here',tmAddSlot:'Add position',tmDelSlot:'Remove empty position',tmEditReset:'Restore suggested positions',tmEdited:'edited manually',tmAll:'Select all',tmNone:'Clear',tmPresent:n=>`Present: ${n}`,tmGo:'Split',tmAgain:'Another option',tmCopy:'Copy for WhatsApp',tmCopied:'Copied',tmScorer:'Start game in scorer',tmScorerLink:'Scorer link with these lineups',tmLinkCopied:'Link copied: open it on the phone',
  tmNeed:'Select at least 4 players',tmPC:'Pitcher and catcher on each team',tmLevels:'Player levels',tmLevelsHint:'For players without stats, strength is your estimate (default 6.5). After games the real rating is used.',
  tmBalance:'Balance',tmSubC:'rotating catcher — any free player catches',tmSubCs:'rotating',tmAvg:'avg strength',tmEH:'EH',tmEst:'estimate',
  rcTitle:'Records and awards',rcAwards:'Season awards',rcLeader:'current leader',rcGame:'Single-game records',rcSeason:'Season records',rcBadges:'Achievements',rcEmpty:'Records and awards will appear after the first games of the season.',
  rcEarned:n=>`earned by ${n}`,rcNobody:'nobody yet',
  bgTitle:'Achievements',bgOf:(a,b)=>`${a} of ${b}`,
  chTitle:'Who you win with',chBest:'Best teammates',chHard:'Toughest opponents',chHint:'2+ games together / against',chNone:'Not enough games yet.',chWith:'together',chVs:'against',
  hlTitle:'Video moments',hlGame:'Game moments',
  shGame:'Game recap image',shGameT:'Game recap',shFinal:'Final',shBest:'Top players',shBtn:'Share card',shTitle:'Card for WhatsApp',shShare:'Share',shDownload:'Download image',shClose:'Close',shSeason:d=>`Season ${d.season} starts ${d.start}`,
  pbT:'Play-by-play',pbAll:'Expand all',pbNone:'Collapse',pbTop:'top',pbBot:'bottom',pbInn:'inning',pbRuns:n=>`${n} run${n===1?'':'s'}`,pbHits:n=>`${n} hit${n===1?'':'s'}`,pbScored:'scored',pbOut:'out',pbOuts:'outs',pbDP:'double play',pbErr:'error',pbBases:'bases',pbOutBases:'then out on the bases',pbSelf:'unassisted',
  owShort:'over the fence',owHint:'of them over the fence',pbOW:'home run over the fence',pbIP:'inside-the-park home run',recOW:'Most HR over the fence',
  pbR:{'1B':'single','2B':'double','3B':'triple',HR:'home run',BB:'walk',K:'strikeout',GO:'groundout',FO:'flyout',SAC:'sacrifice',FC:'fielder\'s choice',RUN:'runner out',ADV:'runner advanced',ROE:'reached on error',E:'reached on error'},
  hlPrev:'Previous',hlNext:'Next',hlOpen:'Open on YouTube',hlDl:'Download clip',
  hlTypes:{HR:'Home run','3B':'Triple','2B':'Double','1B':'Single',K:'Strikeout',catch:'Fly catch',DP:'Double play',SB:'Stolen base',play:'Moment'},
  awMVP:'Season MVP',awMVPd:'best average rating',awBat:'Best hitter',awBatd:'highest OPS',awHR:'Home run king',awHRd:'most HR',awRBI:'RBI king',awRBId:'most RBI',
  awGlove:'Gold glove',awGloved:'best defense',awIron:'Iron man',awIrond:'most games',awWin:'Winner',awWind:'best win percentage',awSpeed:'Fastest legs',awSpeedd:'most stolen bases',awProg:'Most improved',awProgd:'rating growth',
  recH:'Most hits',recHR:'Most HR',recRBI:'Most RBI',recR:'Most runs',recRat:'Best rating',recSB:'Most steals',recPO:'Most putouts',recStreak:'Longest hitting streak',recMulti:'Most multi-hit games',
  games_:n=>`${n} ${plural('en',n)}`
});
const FIELD_POS=['P','C','1B','2B','3B','SS','LF','LCF','CF','RCF','RF','SF'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=(w,n)=>n?Math.round(w/n*100):0;
function lsGet(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function toast(msg){const d=document.createElement('div');d.className='toast';d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.classList.add('out'),1600);setTimeout(()=>d.remove(),2100);}
function shuffle(a,rng){ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const playersArr=()=>Object.values(S.players).sort((a,b)=>a.number-b.number);
const statGames=()=>S.games.filter(g=>g.stats&&inPer(g));
const mainPos=p=>(p.pos&&p.pos[0]&&p.pos[0][0])||(p.positions||[])[0]||'';
const canPlay=(p,pos)=>(p.pos||[]).some(x=>x[0]===pos)||(p.positions||[]).includes(pos);

/* =====================================================================
   1. БАЛАНСИРОВЩИК КОМАНД
   ===================================================================== */
// strength: настоящий средний рейтинг, если есть игры, иначе оценка организатора (localStorage) или 6.5
const LV_KEY='sb.levels', PRESENT_KEY='sb.present';
function strengthOf(p){ if(p.t&&p.t.G) return {v:p.t.RAT,est:false}; const lv=lsGet(LV_KEY,{}); return {v:lv[p.id]??p.level??6.5,est:true}; }
function splitTeams(list,rng,needPC){
  // list: [{p,s}] → лучший раздел из случайных стартов + обмены
  const n=list.length, nA=Math.ceil(n/2);
  // бита и защита отдельно (23.11.2026): средний вклад за игру t.OFF / t.DEF; у кого игр нет — середина пришедших ± половина отличия силы
  const known=list.filter(x=>x.p.t&&x.p.t.G&&x.p.t.OFF!=null), mean=(a,f)=>a.length?a.reduce((t,x)=>t+f(x),0)/a.length:0;
  const mO=mean(known,x=>x.p.t.OFF), mD=mean(known,x=>x.p.t.DEF), mS=known.length?mean(known,x=>x.s):6.5;
  list.forEach(x=>{ const k=x.p.t&&x.p.t.G&&x.p.t.OFF!=null; x.o=k?x.p.t.OFF:mO+(x.s-mS)/2; x.d=k?x.p.t.DEF:mD+(x.s-mS)/2; });
  // условия админа (teamrules.js): только те, чьи игроки пришли
  const R=window.TR?TR.applicable(list.map(x=>x.p.id)):[];
  const isP=x=>canPlay(x.p,'P'), isC=x=>canPlay(x.p,'C');
  const cost=(A,B)=>{
    const sa=A.reduce((t,x)=>t+x.s,0)/A.length, sb=B.reduce((t,x)=>t+x.s,0)/B.length;
    let c=Math.abs(sa-sb)*10;
    if(needPC){ const pa=A.filter(isP).length,pb=B.filter(isP).length,ca=A.filter(isC).length,cb=B.filter(isC).length;
      if(pa+pb>=2&&(!pa||!pb)) c+=5; if(ca+cb>=2&&(!ca||!cb)) c+=5; c+=Math.abs(pa-pb)*.3+Math.abs(ca-cb)*.3; }
    // основные позиции: игроки с одной основной позицией делятся поровну между командами
    const cnt={}; for(const x of A){const m=mainPos(x.p); if(m) (cnt[m]=cnt[m]||[0,0])[0]++;} for(const x of B){const m=mainPos(x.p); if(m) (cnt[m]=cnt[m]||[0,0])[1]++;}
    for(const k in cnt){ const [a,b]=cnt[k]; c+=Math.max(0,Math.abs(a-b)-((a+b)%2))*POS_W; }
    const av=(T,f)=>T.reduce((t,x)=>t+f(x),0)/T.length;
    c+=(Math.abs(av(A,x=>x.o)-av(B,x=>x.o))+Math.abs(av(A,x=>x.d)-av(B,x=>x.d)))*OD_W;
    if(R.length) c+=TR.cost(A,B,R);
    return c;
  };
  const sols=[];
  for(let r=0;r<160;r++){
    const sh=shuffle(list,rng); let A=sh.slice(0,nA), B=sh.slice(nA), c=cost(A,B);
    for(let it=0;it<60;it++){ let improved=false;
      for(let i=0;i<A.length&&!improved;i++) for(let j=0;j<B.length;j++){
        const A2=[...A],B2=[...B]; [A2[i],B2[j]]=[B2[j],A2[i]]; const c2=cost(A2,B2);
        if(c2<c-1e-9){A=A2;B=B2;c=c2;improved=true;break;} }
      if(!improved) break; }
    const key=A.map(x=>x.p.id).sort().join(',');
    if(!sols.some(s=>s.key===key||s.keyB===key)) sols.push({A,B,c,key,keyB:B.map(x=>x.p.id).sort().join(',')});
  }
  sols.sort((a,b)=>a.c-b.c);
  const best=sols[0].c, good=sols.filter(s=>s.c<=best+0.3).slice(0,12);
  return good;
}
const POS_W=0.6; // штраф за неравный раздел игроков одной основной позиции
const OD_W=6;    // штраф за перевес по бите или по защите (разница средних вкладов за игру)
const POS_GROUP={P:'B',C:'B','1B':'I','2B':'I','3B':'I',SS:'I',LF:'O',LCF:'O',CF:'O',RCF:'O',RF:'O',SF:'O'};
function fitScore(p,pos){ // насколько игроку подходит позиция
  if(mainPos(p)===pos) return 10;
  if(canPlay(p,pos)) return 6;
  const m=mainPos(p); if(m&&POS_GROUP[m]&&POS_GROUP[m]===POS_GROUP[pos]&&POS_GROUP[pos]!=='B') return 2;
  return 0;
}
function assignPositions(team){
  // оптимальная расстановка (перебор по маске позиций): все позиции заняты, сумма «подходит ли позиция» максимальна;
  // основная позиция игрока важнее всего, затем позиции, где он уже играл / указан, затем та же зона (инфилд / аутфилд)
  // Настоящий кэтчер обычно один (Седияр). В команде без кэтчера C не занимаем полевым игроком:
  // ловит любой свободный игрок (subC = true), а все стоят на своих позициях.
  const hasC=team.some(x=>canPlay(x.p,'C'));
  // хватает игроков на 4 аутфилдера (LF, LCF, RCF, RF) — ставим четверых, иначе троих (LF, CF, RF)
  const OF=team.length>=(hasC?10:9)?['LF','LCF','RCF','RF']:['CF','LF','RF'];
  const POS=['P','C','SS','1B','2B','3B',...OF].filter(p=>hasC||p!=='C').slice(0,Math.min(hasC?10:9,team.length));
  const n=team.length, M=1<<POS.length, NEG=-1e9;
  const fp=window.TR?TR.pitcherOf(team):null; // условие «эти игроки — питчеры»: в команде подаёт он
  const bonus=(i,k)=>!fp||POS[k]!=='P'?0:team[i].p.id===fp?1000:-50;
  let dp=new Array(M).fill(NEG); dp[0]=0; const choice=[];
  for(let i=0;i<n;i++){
    const nd=new Array(M).fill(NEG), ch=new Array(M).fill(-2);
    for(let m=0;m<M;m++){ if(dp[m]===NEG) continue;
      if(dp[m]>nd[m]){nd[m]=dp[m];ch[m]=-1;}                       // запасной (EH)
      for(let k=0;k<POS.length;k++){ if(m&(1<<k)) continue; const m2=m|(1<<k), v=dp[m]+100+fitScore(team[i].p,POS[k])+bonus(i,k);
        if(v>nd[m2]){nd[m2]=v;ch[m2]=k;} } }
    choice.push(ch); dp=nd;
  }
  let m=0; for(let x=1;x<M;x++) if(dp[x]>dp[m]) m=x;
  const pos=new Array(n);
  for(let i=n-1;i>=0;i--){ const k=choice[i][m]; if(k>=0){pos[i]=POS[k]; m&=~(1<<k);} else pos[i]='EH'; }
  const out=team.map((x,i)=>({...x,pos:pos[i]})), ord=[...POS,'EH'];
  const res=out.sort((a,b)=>ord.indexOf(a.pos)-ord.indexOf(b.pos)); res.subC=!hasC; return res;
}
let TM={sols:[],idx:0,rng:mulberry32(Date.now()%1e9)};
function teamsPage(){
  const ps=playersArr(), present=new Set(lsGet(PRESENT_KEY,[]).filter(id=>S.players[id]));
  const showLv=lsGet('sb.showLv',false), lv=lsGet(LV_KEY,{}), needPC=lsGet('sb.needPC',true);
  let h=`<div class="pagehead"><span class="eyebrow">${S.league}</span><h1>${T('tmTitle')}</h1><p class="muted">${T('tmSub')}</p></div>
  <div class="card tm-pick"><div class="tm-bar"><b id="tmCount">${T('tmPresent')(present.size)}</b>
    <div class="tm-actions"><button class="btn sm" onclick="tmAll(1)">${T('tmAll')}</button><button class="btn sm" onclick="tmAll(0)">${T('tmNone')}</button>
    <label class="tgl"><input type="checkbox" ${needPC?'checked':''} onchange="lsSet('sb.needPC',this.checked)"> ${T('tmPC')}</label>
    <label class="tgl"><input type="checkbox" ${showLv?'checked':''} onchange="lsSet('sb.showLv',this.checked);teamsPage()"> ${T('tmLevels')}</label></div></div>
    ${showLv?`<p class="muted small">${T('tmLevelsHint')}</p>`:''}
    <div class="tm-grid">`;
  for(const p of ps){ const st=strengthOf(p), on=present.has(p.id);
    h+=`<div class="tm-p ${on?'on':''}" onclick="tmToggle('${p.id}',event)">${av(p)}<div class="tm-n"><b>${esc(first(p))}</b><span>#${p.number} · ${mainPos(p)}</span></div>
      ${showLv&&st.est?`<div class="lv" onclick="event.stopPropagation()"><button onclick="tmLv('${p.id}',-0.5)">−</button><b>${(lv[p.id]??p.level??6.5).toFixed(1)}</b><button onclick="tmLv('${p.id}',0.5)">+</button></div>`
        :`<span class="tm-s ${st.est?'est':''}" title="${st.est?T('tmEst'):T('avgRating')}">${st.est?'≈':''}${st.v.toFixed(2)}</span>`}
      <span class="tm-check">✓</span></div>`; }
  h+=`</div><button class="btn pri big" onclick="tmSplit(true)">${T('tmGo')}</button></div><div id="tmOut"></div>`;
  app().innerHTML=h;
  if(TM.sols.length) tmRender();
}
function tmToggle(id){ const s=new Set(lsGet(PRESENT_KEY,[])); s.has(id)?s.delete(id):s.add(id); lsSet(PRESENT_KEY,[...s]); TM.sols=[];
  const el=[...document.querySelectorAll('.tm-p')].find(e=>e.getAttribute('onclick').includes(`'${id}'`)); if(el) el.classList.toggle('on');
  document.getElementById('tmCount').textContent=T('tmPresent')(s.size); document.getElementById('tmOut').innerHTML=''; }
function tmAll(on){ lsSet(PRESENT_KEY,on?playersArr().map(p=>p.id):[]); TM.sols=[]; teamsPage(); }
function tmLv(id,d){ const lv=lsGet(LV_KEY,{}); lv[id]=Math.max(3,Math.min(10,(lv[id]??S.players[id].level??6.5)+d)); lsSet(LV_KEY,lv); TM.sols=[]; teamsPage(); }
function tmSplit(fresh){
  const ids=lsGet(PRESENT_KEY,[]).filter(id=>S.players[id]);
  if(ids.length<4){ toast(T('tmNeed')); return; }
  if(fresh||!TM.sols.length){ TM.man={}; TM.sols=splitTeams(ids.map(id=>({p:S.players[id],s:strengthOf(S.players[id]).v})),TM.rng,lsGet('sb.needPC',true)); TM.idx=0; }
  else TM.idx=(TM.idx+1)%TM.sols.length;
  tmRender(); document.getElementById('tmOut').scrollIntoView({behavior:'smooth',block:'start'});
}
const TEAM_DEF=[{name:'Bina Warriors',color:'#D85A30'},{name:'Gilavar Baku',color:'#1f6fc0'}];
// ручные позиции админа: TM.man[номер варианта][команда] = {игрок: позиция}
const TM_POS=['P','C','1B','2B','3B','SS','LF','LCF','CF','RCF','RF','SF','EH'];
const tmAdmin=()=>{ try{ return !!(window.CL&&CL.ctx&&CL.ctx().isAdmin()); }catch(e){ return false; } };
// Ручная расстановка админа: позиции-ячейки стоят на месте, игроков перетаскивают между ячейками (и между командами).
// TM.man[номер варианта] = [ячейки команды A, ячейки команды B], ячейка = {pos, pid|null}. Пустые ячейки — «добавленные позиции».
function tmTeams(){ const s=TM.sols[TM.idx], man=(TM.man||{})[TM.idx];
  if(!man) return [assignPositions(s.A),assignPositions(s.B)].map(t=>{ t.slots=t.map(x=>({pos:x.pos,pid:x.p.id})); return t; });
  const by=Object.fromEntries([...s.A,...s.B].map(x=>[x.p.id,x]));
  return man.map(sl=>{ const out=sl.filter(z=>z.pid&&by[z.pid]).map(z=>({...by[z.pid],pos:z.pos}));
    out.slots=sl; out.edited=true; out.subC=!sl.some(z=>z.pos==='C'); return out; }); }
function tmMan(){ TM.man=TM.man||{}; if(!TM.man[TM.idx]) TM.man[TM.idx]=tmTeams().map(t=>t.slots.map(z=>({...z}))); return TM.man[TM.idx]; }
function tmSlotPos(k,i,pos){ tmMan()[k][i].pos=pos; tmRender(); }
function tmMove(k1,i1,k2,i2){ if(k1===k2&&i1===i2) return; const m=tmMan(), a=m[k1][i1], b=m[k2][i2]; [a.pid,b.pid]=[b.pid,a.pid]; tmRender(); }
function tmAddSlot(k){ tmMan()[k].push({pos:'EH',pid:null}); tmRender(); }
function tmDelSlot(k,i){ const m=tmMan(); if(!m[k][i].pid) m[k].splice(i,1); tmRender(); }
function tmResetPos(){ if(TM.man) delete TM.man[TM.idx]; tmRender(); }
// перетаскивание: мышью — за всю строку, пальцем — за «⠿» (чтобы страница прокручивалась)
function tmDrag(e){
  const row=e.target.closest('.tm-slot'); if(!row||!row.dataset.pid||e.button>0||e.target.closest('select,button')) return;
  if(e.pointerType!=='mouse'&&!e.target.closest('.tm-grip')) return;
  e.preventDefault(); const r=row.getBoundingClientRect(), ox=e.clientX-r.left, oy=e.clientY-r.top, sx=e.clientX, sy=e.clientY;
  let ghost=null, over=null, raf=0, vy=0;
  const scroll=()=>{ if(vy){ scrollBy(0,vy); raf=requestAnimationFrame(scroll); } else raf=0; };
  const mv=ev=>{
    if(!ghost){ if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<6) return;
      ghost=row.cloneNode(true); ghost.classList.add('tm-ghost'); ghost.style.width=r.width+'px'; document.body.appendChild(ghost); row.classList.add('tm-src'); document.body.classList.add('tm-dragging'); }
    ghost.style.left=(ev.clientX-ox)+'px'; ghost.style.top=(ev.clientY-oy)+'px';
    const t=(document.elementFromPoint(ev.clientX,ev.clientY)||{closest:()=>null}).closest('.tm-slot'), nt=t&&t!==row?t:null;
    if(nt!==over){ over&&over.classList.remove('tm-over'); over=nt; over&&over.classList.add('tm-over'); }
    vy=ev.clientY<90?-14:ev.clientY>innerHeight-70?14:0; if(vy&&!raf) raf=requestAnimationFrame(scroll);
  };
  const up=()=>{ removeEventListener('pointermove',mv); removeEventListener('pointerup',up); removeEventListener('pointercancel',up); vy=0;
    document.body.classList.remove('tm-dragging'); row.classList.remove('tm-src'); if(ghost) ghost.remove();
    if(over){ over.classList.remove('tm-over'); tmMove(+row.dataset.k,+row.dataset.i,+over.dataset.k,+over.dataset.i); } };
  addEventListener('pointermove',mv); addEventListener('pointerup',up); addEventListener('pointercancel',up);
}
function tmRender(){
  const teams=tmTeams(), avg=t=>t.length?t.reduce((a,x)=>a+x.s,0)/t.length:0;
  const avgF=(t,f)=>t.length?t.reduce((a,x)=>a+(f(x)||0),0)/t.length:0, sg=v=>(v>=0?'+':'−')+Math.abs(v).toFixed(2), rkN=t=>t.filter(x=>isRookie(x.p)).length;
  const adm=tmAdmin(), edited=teams.some(t=>t.edited);
  const a=avg(teams[0]), b=avg(teams[1]), bal=Math.max(0,Math.round(100-Math.abs(a-b)/(Math.max(a,b)||1)*100*4));
  let h=`<div class="tm-res"><div class="tm-bal"><span>${T('tmBalance')}</span><div class="meter"><i style="width:${bal}%"></i></div><b>${bal}%</b>
    <span class="muted small">${TM.sols.length>1?`${TM.idx+1}/${TM.sols.length}`:''}</span></div>
    ${adm?`<div class="tm-edit"><span>${T('tmEditHint')}</span>${edited?`<b>${T('tmEdited')}</b><button class="btn sm" onclick="tmResetPos()">↺ ${T('tmEditReset')}</button>`:''}</div>`:''}<div class="tm-teams">`;
  teams.forEach((t,k)=>{ const d=TEAM_DEF[k];
    h+=`<div class="card tm-team"><div class="tm-head" style="border-color:${d.color}"><i style="background:${d.color}"></i><b>${d.name}</b><span>${T('tmAvg')} ${avg(t).toFixed(2)} · ${t.length}</span></div>
      <div class="tm-od"><span>${T('rOff')} <b>${sg(avgF(t,x=>x.o))}</b></span><span>${T('rDef')} <b>${sg(avgF(t,x=>x.d))}</b></span>${rkN(t)?`<span>${T('rookie')}: <b>${rkN(t)}</b></span>`:''}</div>`;
    if(adm){ const by=Object.fromEntries(t.map(x=>[x.p.id,x]));
      h+=`<div class="tm-slots" onpointerdown="tmDrag(event)">`;
      t.slots.forEach((z,i)=>{ const x=z.pid&&by[z.pid];
        const sel=`<select class="chip tm-pos ${z.pos==='EH'?'':'main'}" aria-label="${T('position')||'pos'}" onchange="tmSlotPos(${k},${i},this.value)">${TM_POS.map(q=>`<option ${q===z.pos?'selected':''}>${q}</option>`).join('')}</select>`;
        h+=x?`<div class="tm-row tm-slot" data-k="${k}" data-i="${i}" data-pid="${x.p.id}">${sel}<span class="tm-grip" aria-hidden="true">⠿</span>${av(x.p)}<span class="nm">${esc(pname(x.p))}</span><span class="no">#${x.p.number}</span>${rt(Math.round(x.s*100)/100)}</div>`
          :`<div class="tm-row tm-slot empty" data-k="${k}" data-i="${i}">${sel}<span class="nm muted">${T('tmDropHere')}</span><button class="tm-del" title="${T('tmDelSlot')}" onclick="tmDelSlot(${k},${i})">✕</button></div>`; });
      h+=`</div><button class="tm-add" onclick="tmAddSlot(${k})">+ ${T('tmAddSlot')}</button></div>`;
      return; }
    const ci=t[0]&&t[0].pos==='P'?1:0; t.forEach((x,i)=>{ if(t.subC&&i===ci) h+=`<div class="tm-row tm-subc"><span class="chip">C</span><span class="nm muted">${T('tmSubC')}</span></div>`;
      h+=`<div class="tm-row" data-peek="${x.p.id}"><span class="chip ${x.pos==='EH'?'':'main'}">${x.pos}</span>${av(x.p)}<span class="nm">${esc(pname(x.p))}</span><span class="no">#${x.p.number}</span>${rt(Math.round(x.s*100)/100)}</div>`; });
    h+=`</div>`; });
  h+=`</div><div class="btns center"><button class="btn" onclick="tmSplit(false)">↻ ${T('tmAgain')}</button><button class="btn wa" onclick="tmCopy(this)">${T('tmCopy')}</button></div>
    ${S.scorer===false?'':`<div class="btns center"><button class="btn pri" onclick="tmScorer()">▶ ${T('tmScorer')}</button><button class="btn" title="${T('tmScorerLink')}" aria-label="${T('tmScorerLink')}" onclick="tmScorerLink()">🔗</button></div>`}</div>`;
  document.getElementById('tmOut').innerHTML=h;
}
// составы → счётчик: передаём в ссылке scorer/#lineup=… (работает и на другом телефоне, если переслать ссылку)
function tmScorerUrl(){
  const o={v:1}; tmTeams().forEach((t,k)=>{ o['AB'[k]]={n:TEAM_DEF[k].name,c:TEAM_DEF[k].color,l:t.map(x=>[x.p.id,x.pos])}; });
  const b64=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  return new URL('scorer/#lineup='+b64,location.href.split('#')[0]).href;
}
function tmScorer(){ location.href=tmScorerUrl(); }
async function tmScorerLink(){
  const u=tmScorerUrl();
  try{ await navigator.clipboard.writeText(u); }
  catch(e){ const ta=document.createElement('textarea'); ta.value=u; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy')}catch(_){} ta.remove(); }
  toast(T('tmLinkCopied'));
}
function tmText(){
  const teams=tmTeams();
  return teams.map((t,k)=>`⚾ *${TEAM_DEF[k].name}*\n`+(t.subC?[`C   — ${T('tmSubCs')}`]:[]).concat(t.map(x=>`${x.pos.padEnd(3)} #${x.p.number} ${pname(x.p)}`)).join('\n')).join('\n\n')+`\n\n${location.origin}${location.pathname}`;
}
async function tmCopy(btn){
  const txt=tmText();
  try{ await navigator.clipboard.writeText(txt); }
  catch(e){ const ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy')}catch(_){} ta.remove(); }
  toast(T('tmCopied'));
}

/* =====================================================================
   2. ДОСТИЖЕНИЯ, РЕКОРДЫ, НАГРАДЫ
   ===================================================================== */
// достижения — ach.js (щиты-эмблемы с уровнями, 10.12.2026)
function maxStreak(p){ let m=0,c=0; for(const {b} of p.log){ if(b.H>=1){c++;m=Math.max(m,c)} else c=0 } return m; }
function awardsList(){
  const ps=playersArr().filter(p=>p.t.G), q=ps.filter(p=>p.t.qual);
  const top=(arr,f,min)=>{ const s=arr.filter(p=>isFinite(f(p))&&(min==null||f(p)>min)).sort((a,b)=>f(b)-f(a)); return s[0]?{p:s[0],v:f(s[0])}:null; };
  const def=p=>p.log.reduce((t,{b})=>t+(b.FPO??b.PO??0)*1+(b.A||0)*.8+(b.PK||0)*.5-(b.E||0)*1.5,0)/p.t.G;
  const prog=p=>{ const r=p.log.map(x=>x.b.rating); if(r.length<6) return NaN; const k=Math.floor(r.length/2), a=r.slice(0,k), b=r.slice(-k); return b.reduce((x,y)=>x+y,0)/k-a.reduce((x,y)=>x+y,0)/k; };
  return [
    ['awMVP','awMVPd',top(q,p=>p.t.RAT),v=>v.toFixed(2),'★'],
    ['awBat','awBatd',top(q,p=>p.t.OPS),avg3,'OPS'],
    ['awHR','awHRd',top(ps,p=>p.t.HR,0),v=>v,'HR'],
    ['awRBI','awRBId',top(ps,p=>p.t.RBI,0),v=>v,'RBI'],
    ['awGlove','awGloved',top(q,def,0),v=>v.toFixed(1),'✋'],
    ['awIron','awIrond',top(ps,p=>p.t.G),v=>T('games_')(v),'G'],
    ['awWin','awWind',top(q,p=>p.t.W/(p.t.W+p.t.L||1)),v=>Math.round(v*100)+'%','W'],
    ['awProg','awProgd',top(ps,prog,0),v=>'+'+v.toFixed(2),'↑'],
  ];
}
function recordsData(){
  const recs=[], ps=playersArr().filter(p=>p.t.G);
  const single=(key,label,fmt=v=>v)=>{ let best=null;
    for(const g of statGames()) for(const b of g.box){ const v=b[key]; if(v>0&&(!best||v>best.v)) best={v,b,g}; }
    if(best) recs.push({label:T(label),v:fmt(best.v),p:S.players[best.b.player],g:best.g}); };
  single('H','recH'); single('HR','recHR'); single('RBI','recRBI'); single('R','recR'); single('rating','recRat',v=>v.toFixed(2)); single('PO','recPO'); single('OW','recOW');
  const season=[];
  const st=ps.map(p=>({p,v:maxStreak(p)})).sort((a,b)=>b.v-a.v)[0]; if(st&&st.v>=2) season.push({label:T('recStreak'),v:T('games_')(st.v),p:st.p});
  const mh=ps.map(p=>({p,v:p.log.filter(x=>x.b.H>=2).length})).sort((a,b)=>b.v-a.v)[0]; if(mh&&mh.v) season.push({label:T('recMulti'),v:mh.v,p:mh.p});
  return {recs,season};
}
function recordsPage(){
  let h=periodTabs()+`<div class="pagehead"><span class="eyebrow">${periodName()}</span><h1>${T('rcTitle')}</h1></div>`;
  if(!statGames().length){ app().innerHTML=h+`<div class="card empty">${T('rcEmpty')}</div>`+achGallery(); return; }
  h+=`<div class="section-title"><h2>${T('rcAwards')}</h2><span class="hint">${T('rcLeader')}</span></div><div class="awards">`;
  for(const [t,d,w,fmt,ic] of awardsList()){
    h+=`<div class="card award">${achAward(ic)}<div class="aw-t"><b>${T(t)}</b><span>${T(d)}</span></div>
      ${w?`<a class="aw-p" href="#player-${w.p.id}" data-peek="${w.p.id}">${av(w.p,'m')}<div><b>${esc(pname(w.p))}</b><span>${fmt(w.v)}</span></div></a>`:`<div class="aw-p muted">${T('rcNobody')}</div>`}</div>`; }
  const {recs,season}=recordsData();
  h+=`</div><div class="rec-cols"><div><div class="section-title"><h2>${T('rcGame')}</h2></div><div class="card reclist">`;
  for(const r of recs) h+=`<a class="rec" href="#game-${r.g.id}"><span class="rl">${r.label}</span><b class="rv">${r.v}</b>${av(r.p)}<span class="rp">${esc(pname(r.p))}<i>${fmtDate(r.g.date,{day:'numeric',month:'short'})}</i></span></a>`;
  h+=`</div></div><div><div class="section-title"><h2>${T('rcSeason')}</h2></div><div class="card reclist">`;
  for(const r of season) h+=`<a class="rec" href="#player-${r.p.id}"><span class="rl">${r.label}</span><b class="rv">${r.v}</b>${av(r.p)}<span class="rp">${esc(pname(r.p))}</span></a>`;
  h+=`</div></div></div>`+achGallery();
  app().innerHTML=h;
}
/* =====================================================================
   3. С КЕМ ПОБЕЖДАЕШЬ, МОМЕНТЫ
   ===================================================================== */
function chemistry(p){
  const with_={}, vs={};
  for(const {game:g,b} of p.log){ if(!g.winner) continue; const won=g.winner===b.team;
    for(const o of g.box){ if(o.player===p.id) continue; const m=o.team===b.team?with_:vs; const r=m[o.player]=m[o.player]||{g:0,w:0}; r.g++; if(won) r.w++; } }
  const arr=m=>Object.entries(m).filter(([id,r])=>r.g>=2&&S.players[id]).map(([id,r])=>({p:S.players[id],...r,pc:r.w/r.g}));
  return {best:arr(with_).sort((a,b)=>b.pc-a.pc||b.g-a.g).slice(0,3),hard:arr(vs).sort((a,b)=>a.pc-b.pc||b.g-a.g).slice(0,3)};
}
function chemBlock(p){
  if(!p.t.G) return '';
  const {best,hard}=chemistry(p);
  const row=(x,lbl)=>`<a class="ch-row" href="#player-${x.p.id}" data-peek="${x.p.id}">${av(x.p)}<span class="nm">${esc(pname(x.p))}</span><span class="rec2">${x.w}-${x.g-x.w}</span><span class="pc ${x.pc>=.5?'good':'bad'}">${Math.round(x.pc*100)}%</span></a>`;
  if(!best.length&&!hard.length) return `<div class="section-title"><h2>${T('chTitle')}</h2></div><div class="card empty">${T('chNone')}</div>`;
  return `<div class="section-title"><h2>${T('chTitle')}</h2><span class="hint">${T('chHint')}</span></div><div class="ch-cols">
    <div class="card ch"><h3>${T('chBest')}</h3>${best.map(x=>row(x)).join('')||`<p class="muted small">${T('chNone')}</p>`}</div>
    <div class="card ch"><h3>${T('chHard')}</h3>${hard.map(x=>row(x)).join('')||`<p class="muted small">${T('chNone')}</p>`}</div></div>`;
}
// моменты: g.highlights = [{player, t: секунды в ролике YouTube, type: 'HR'|'3B'|'catch'|..., note?}]
const fmtT=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function ytAt(url,t){ const id=ytId(url); return id?`https://youtu.be/${id}?t=${Math.floor(t)}`:url; }
/* Клипы «скачать момент» (23.11.2026): каждый эпизод — отдельный mp4 в Cloudflare R2 (index.json: clips_base; у игры g.clips=true).
   Файл: <clips_base>/<id>/<id>_NNN.mp4, NNN — номер розыгрыша n. Нарезка — tools/make_clips.py → .bat на компьютере. */
window.clipUrl=(g,n)=>S.clips&&g&&g.clips&&n?`${S.clips}/${g.id}/${g.id}_${String(n).padStart(3,'0')}${g.clips>1?'_v'+g.clips:''}.mp4`:'';   // g.clips=2 — клипы с начала эпизода (23.11.2026)
const clipOfT=(g,t,pid)=>{ const x=(g.plays||[]).find(x=>x.t===t&&(!pid||x.b===pid||x.fpo===pid))||(g.plays||[]).find(x=>x.t===t); return x?clipUrl(g,x.n):''; };
window.clipA=(url)=>url?`<a class="pb-dl" href="${url}" download title="${T('hlDl')}" aria-label="${T('hlDl')}" onclick="event.stopPropagation()">⬇</a>`:'';
function hlRow(h,g,showPlayer){
  const p=S.players[h.player], type=(T('hlTypes')[h.type]||T('hlTypes').play);
  return `<a class="hl" href="${ytAt(g.video,h.t)}" target="_blank" rel="noopener" data-yt="${ytId(g.video)||''}" data-t="${Math.floor(h.t)}" data-clip="${clipOfT(g,h.t,h.player)}" data-lbl="${esc(type)}${p?' · '+esc(pname(p)):''}"><span class="hl-t">▶ ${fmtT(h.t)}</span><span class="hl-ty">${esc(type)}</span>
    ${showPlayer&&p?`${av(p)}<span class="nm">${esc(pname(p))}</span>`:`<span class="nm">${fmtDate(g.date,{day:'numeric',month:'short'})}</span>`}${h.note?`<span class="muted small">${esc(h.note)}</span>`:''}</a>`;
}
function hlBlock(p){
  const items=[]; for(const g of S.games) for(const x of (g.highlights||[])) if(x.player===p.id&&g.video) items.push({x,g});
  const own=new Set(window.MYP?MYP.moments(p).map(m=>m.g.id+m.x.t):[]); if(items.every(({x,g})=>own.has(g.id+x.t))) return ''; // всё это уже есть в «Мои хайлайты»
  return `<div class="section-title"><h2>${T('hlTitle')}</h2><span class="hint">${items.length}</span></div><div class="card hls">${items.reverse().map(({x,g})=>hlRow(x,g,false)).join('')}</div>`;
}
window.gameHighlights=function(g){
  const hs=(g.highlights||[]).filter(x=>g.video); if(!hs.length) return '';
  return `<div class="section-title"><h2>${T('hlGame')}</h2><span class="hint">${hs.length}</span></div><div class="card hls">${hs.map(x=>hlRow(x,g,true)).join('')}</div>`;
};
window.playerExtras=function(p){
  const top=`<div class="btns pextra"><button class="btn" onclick="shareCard('${p.id}')">⇪ ${T('shBtn')}</button></div>`;
  return {top, bottom:achBlock(p)+hlBlock(p)+chemBlock(p)};
};
/* =====================================================================
   4. КАРТИНКА КАРТОЧКИ ДЛЯ WHATSAPP / INSTAGRAM (1080×1350)
   ===================================================================== */
async function shareCard(id){
  const p=S.players[id]; if(!p) return;
  const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="sheet"><div class="sh-h"><b>${T('shTitle')}</b><button class="x" onclick="this.closest('.modal').remove()">×</button></div><div class="sh-img">…</div><div class="btns center" id="shBtns"></div></div>`;
  m.onclick=e=>{ if(e.target===m) m.remove(); }; document.body.appendChild(m);
  const blob=await drawCard(p), url=URL.createObjectURL(blob), file=new File([blob],`softball-baku-${p.id}.png`,{type:'image/png'});
  m.querySelector('.sh-img').innerHTML=`<img src="${url}" alt="">`;
  const canShare=navigator.canShare&&navigator.canShare({files:[file]});
  const bt=m.querySelector('#shBtns');
  if(canShare){ const b=document.createElement('button'); b.className='btn wa'; b.textContent=T('shShare'); b.onclick=()=>navigator.share({files:[file],title:pname(p)}).catch(()=>{}); bt.appendChild(b); }
  const a=document.createElement('a'); a.className='btn'; a.href=url; a.download=file.name; a.textContent=T('shDownload'); bt.appendChild(a);
}
// Итоги игры одной картинкой (1080×1350) — для WhatsApp и Instagram
async function shareGame(id){
  const g=S.games.find(x=>x.id===id); if(!g) return;
  const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="sheet"><div class="sh-h"><b>${T('shGameT')}</b><button class="x" onclick="this.closest('.modal').remove()">×</button></div><div class="sh-img">…</div><div class="btns center" id="shBtns"></div></div>`;
  m.onclick=e=>{ if(e.target===m) m.remove(); }; document.body.appendChild(m);
  const blob=await drawGameCard(g), url=URL.createObjectURL(blob), file=new File([blob],`softball-baku-${g.id}.png`,{type:'image/png'});
  m.querySelector('.sh-img').innerHTML=`<img src="${url}" alt="">`;
  const bt=m.querySelector('#shBtns');
  if(navigator.canShare&&navigator.canShare({files:[file]})){ const b=document.createElement('button'); b.className='btn wa'; b.textContent=T('shShare'); b.onclick=()=>navigator.share({files:[file],title:`${g.teams.A.name} ${g.score.A}:${g.score.B} ${g.teams.B.name}`}).catch(()=>{}); bt.appendChild(b); }
  const a=document.createElement('a'); a.className='btn'; a.href=url; a.download=file.name; a.textContent=T('shDownload'); bt.appendChild(a);
}
window.shareGame=shareGame;
async function drawGameCard(g){
  const W=1080,H=1350, c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  try{ await Promise.all(['900 italic 80px Inter','800 40px Inter','700 30px Inter'].map(f=>document.fonts.load(f))); }catch(e){}
  const F=(w,s,it)=>`${it?'italic ':''}${w} ${s}px Inter, "Inter Display", system-ui, sans-serif`;
  const fit=(txt,max,w,size,it)=>{ let z=size; do{ x.font=F(w,z,it); z-=2; }while(x.measureText(txt).width>max&&z>14); };
  const M=70;
  const bg=x.createLinearGradient(0,0,W,H); bg.addColorStop(0,'#16263f'); bg.addColorStop(.6,'#0b1626'); bg.addColorStop(1,'#060d18'); x.fillStyle=bg; x.fillRect(0,0,W,H);
  x.save(); x.globalAlpha=.035; x.strokeStyle='#fff'; x.lineWidth=3; for(let i=-H;i<W+H;i+=60){x.beginPath();x.moveTo(i,0);x.lineTo(i-H*.47,H);x.stroke();} x.restore();
  ['#D85A30','#EF9F27','#1f6fc0'].forEach((col,i)=>{x.fillStyle=col;x.fillRect(i*W/3,0,W/3,14);});
  // бренд и дата
  x.textAlign='left'; drawBall(x,M+22,95,24); x.fillStyle='#eef2f8'; x.font=F(800,40); x.fillText('SOFTBALL',M+60,108); x.fillStyle='#EF9F27'; x.fillText('BAKU',x.measureText('SOFTBALL ').width+M+60,108);
  x.textAlign='right'; x.fillStyle='#8fa0b8'; x.font=F(700,30); x.fillText(fmtDate(g.date),W-M,104);
  x.textAlign='left'; x.fillStyle='#EF9F27'; x.font=F(800,28); x.letterSpacing='6px'; x.fillText(T('shFinal').toUpperCase(),M,200); x.letterSpacing='0px';
  // счёт
  const win=g.winner||(g.score.A>g.score.B?'A':g.score.B>g.score.A?'B':null);
  ['A','B'].forEach((k,i)=>{ const y=235+i*150, t=g.teams[k], w=win===k;
    x.fillStyle=t.color||'#8fa0b8'; roundRect(x,M,y+14,14,104,7); x.fill();
    x.textAlign='right'; x.fillStyle=w?'#EF9F27':'#c9d3e1'; x.font=F(900,130,1); const sc=String(g.score[k]); x.fillText(sc,W-M,y+114); const sw=x.measureText(sc).width;
    x.textAlign='left'; x.fillStyle=w?'#ffffff':'#aeb9c9'; fit(t.name,W-2*M-sw-80,900,70,1); x.fillText(t.name,M+44,y+92); });
  // счёт по иннингам
  const LA=(g.linescore&&g.linescore.A)||[], LB=(g.linescore&&g.linescore.B)||[], n=Math.max(LA.length,LB.length);
  let y0=545;
  if(n){ roundRect(x,M,y0,W-2*M,176,20); x.fillStyle='rgba(255,255,255,.04)'; x.fill();
    const nameW=250, rW=90, cw=(W-2*M-nameW-rW-30)/n, fs=n>9?26:32;
    x.textAlign='center'; x.fillStyle='#5f6f88'; x.font=F(700,22);
    for(let i=0;i<n;i++) x.fillText(String(i+1),M+nameW+cw*i+cw/2,y0+40);
    x.fillText('R',W-M-rW/2-10,y0+40);
    ['A','B'].forEach((k,r)=>{ const yy=y0+92+r*56, L=k==='A'?LA:LB;
      x.textAlign='left'; x.fillStyle=g.teams[k].color||'#8fa0b8'; roundRect(x,M+22,yy-24,8,30,4); x.fill();
      x.fillStyle='#eef2f8'; fit(g.teams[k].name,nameW-60,800,28); x.fillText(g.teams[k].name,M+42,yy);
      x.textAlign='center'; x.font=F(800,fs);
      for(let i=0;i<n;i++){ const v=L[i]; x.fillStyle=v?'#ffffff':'#5f6f88'; x.fillText(v==null?'–':String(v),M+nameW+cw*i+cw/2,yy); }
      x.fillStyle=win===k?'#EF9F27':'#ffffff'; x.font=F(900,36); x.fillText(String(g.score[k]),W-M-rW/2-10,yy+2); }); }
  // игрок матча и лучшие
  const box=(g.box||[]).filter(b=>b.rating!=null&&S.players[b.player]).sort((a,b)=>b.rating-a.rating||b.RBI-a.RBI);
  const line=b=>{ const a=[`${b.H}/${b.AB}`]; if(b.HR) a.push(`${b.HR} HR`); if(b.RBI) a.push(`${b.RBI} RBI`); if(b.R) a.push(`${b.R} R`); if(b.BB) a.push(`${b.BB} BB`); return a.join(' · '); };
  const badge=(v,X,Y,w,h,fs)=>{ x.fillStyle=rFillCanvas(x,v,X,Y,w,h); roundRect(x,X,Y,w,h,h*.22); x.fill(); x.fillStyle='#fff'; x.textAlign='center'; x.font=F(900,fs*.8,1); x.fillText(v.toFixed(2),X+w/2,Y+h/2+fs*.28); };
  const face=async(p,cx,cy,r,ring)=>{ const img=await loadImg(p.photo);
    x.save(); x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.closePath(); x.fillStyle='#14233a'; x.fill(); x.clip();
    if(img) x.drawImage(img,cx-r,cy-r,r*2,r*2); else { x.fillStyle='#EF9F27'; x.font=F(900,r*.9,1); x.textAlign='center'; x.fillText(String(p.number),cx,cy+r*.32); }
    x.restore(); x.lineWidth=ring; x.strokeStyle='#EF9F27'; x.beginPath(); x.arc(cx,cy,r+ring/2,0,Math.PI*2); x.stroke(); };
  const mvp=g.mvp&&box.includes(g.mvp)?g.mvp:box[0];
  if(mvp){ const p=S.players[mvp.player], Y=752;
    roundRect(x,M,Y,W-2*M,250,24); const mg=x.createLinearGradient(M,Y,W-M,Y+250); mg.addColorStop(0,'rgba(239,159,39,.16)'); mg.addColorStop(1,'rgba(239,159,39,.03)'); x.fillStyle=mg; x.fill();
    x.lineWidth=2; x.strokeStyle='rgba(239,159,39,.45)'; roundRect(x,M,Y,W-2*M,250,24); x.stroke();
    await face(p,M+135,Y+125,92,7);
    x.textAlign='left'; x.fillStyle='#EF9F27'; x.font=F(800,26); x.letterSpacing='5px'; x.fillText(('★ '+T('mvp')).toUpperCase(),M+260,Y+66); x.letterSpacing='0px';
    x.fillStyle='#ffffff'; fit(pname(p),W-2*M-260-200,900,58,1); x.fillText(pname(p),M+260,Y+135);
    x.fillStyle=g.teams[mvp.team].color||'#8fa0b8'; x.beginPath(); x.arc(M+270,Y+183,9,0,Math.PI*2); x.fill();
    x.fillStyle='#c9d3e1'; x.font=F(700,30); x.fillText(`#${p.number} · ${mvp.pos||''} · ${line(mvp)}`,M+292,Y+194);
    badge(mvp.rating,W-M-180,Y+75,150,100,64);
    const rest=box.filter(b=>b!==mvp).slice(0,3);
    if(rest.length){ x.textAlign='left'; x.fillStyle='#8fa0b8'; x.font=F(800,22); x.letterSpacing='4px'; x.fillText(T('shBest').toUpperCase(),M,Y+294); x.letterSpacing='0px'; }
    for(let i=0;i<rest.length;i++){ const b=rest[i], q=S.players[b.player], yy=Y+346+i*72;
      x.textAlign='left'; x.fillStyle='#5f6f88'; x.font=F(900,30,1); x.fillText(String(i+2),M+6,yy+10);
      await face(q,M+82,yy,28,3);
      x.fillStyle=g.teams[b.team].color||'#8fa0b8'; roundRect(x,M+126,yy-22,6,44,3); x.fill();
      x.textAlign='left'; x.fillStyle='#eef2f8'; fit(pname(q),360,800,32); x.fillText(pname(q),M+146,yy+11);
      x.textAlign='right'; x.fillStyle='#8fa0b8'; x.font=F(700,26); x.fillText(line(b),W-M-130,yy+10);
      badge(b.rating,W-M-104,yy-27,104,54,34); }
  } else if(g.video){ x.textAlign='center'; x.fillStyle='#8fa0b8'; x.font=F(700,34); x.fillText('▶ YouTube · @softball_baku',W/2,900); }
  x.textAlign='center'; x.fillStyle='#5f6f88'; x.font=F(700,24); x.fillText((location.host+location.pathname).replace(/\/$/,''),W/2,1322);
  return await new Promise(r=>c.toBlob(r,'image/png'));
}
function loadImg(src){ return new Promise(r=>{ if(!src) return r(null); const i=new Image(); i.onload=()=>r(i); i.onerror=()=>r(null); i.src=src; }); }
async function drawCard(p){
  const W=1080,H=1350, c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  try{ await Promise.all(['900 italic 80px Inter','800 40px Inter','700 30px Inter'].map(f=>document.fonts.load(f))); }catch(e){}
  const F=(w,s,it)=>`${it?'italic ':''}${w} ${s}px Inter, "Inter Display", system-ui, sans-serif`;
  // фон
  const g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,'#16263f'); g.addColorStop(.6,'#0b1626'); g.addColorStop(1,'#060d18'); x.fillStyle=g; x.fillRect(0,0,W,H);
  x.save(); x.globalAlpha=.035; x.strokeStyle='#fff'; x.lineWidth=3; for(let i=-H;i<W+H;i+=60){x.beginPath();x.moveTo(i,0);x.lineTo(i-H*.47,H);x.stroke();} x.restore();
  ['#D85A30','#EF9F27','#1f6fc0'].forEach((col,i)=>{x.fillStyle=col;x.fillRect(i*W/3,0,W/3,14);});
  // номер-водяной знак
  x.font=F(900,560,1); x.fillStyle='rgba(239,159,39,.08)'; x.textAlign='right'; x.fillText(String(p.number),W+20,560);
  // бренд
  x.textAlign='left'; drawBall(x,92,95,24); x.fillStyle='#eef2f8'; x.font=F(800,40); x.fillText('SOFTBALL',130,108); x.fillStyle='#EF9F27'; x.fillText('BAKU',x.measureText('SOFTBALL ').width+130,108);
  // фото
  const cx=W/2, cy=470, r=230, img=await loadImg(p.photo);
  x.save(); x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.closePath(); x.fillStyle='#14233a'; x.fill(); x.clip();
  if(img) x.drawImage(img,cx-r,cy-r,r*2,r*2); else { x.fillStyle='#EF9F27'; x.font=F(900,200,1); x.textAlign='center'; x.fillText(String(p.number),cx,cy+70); }
  x.restore(); x.lineWidth=10; x.strokeStyle='#EF9F27'; x.beginPath(); x.arc(cx,cy,r+5,0,Math.PI*2); x.stroke();
  // имя
  x.textAlign='center'; x.fillStyle='#ffffff'; x.font=F(900,96,1); x.fillText(first(p),cx,850);
  if(last(p)){ x.fillStyle='#8fa0b8'; x.font=F(800,44); x.letterSpacing='8px'; x.fillText(last(p).toUpperCase(),cx,915); x.letterSpacing='0px'; }
  x.fillStyle='#EF9F27'; x.font=F(800,36); x.fillText(`#${p.number} · ${POS_NAMES[LANG][mainPos(p)]||mainPos(p)}`,cx,985);
  // рейтинг и статистика
  const t=p.t;
  if(t.G){
    const rv=Math.round(t.RAT*100)/100, rc=getComputedStyle(document.documentElement).getPropertyValue('--r-'+rclass(rv)).trim()||'#2fae66';
    x.fillStyle=rFillCanvas(x,rv,cx-120,1030,240,110); roundRect(x,cx-120,1030,240,110,22); x.fill(); x.fillStyle='#fff'; x.font=F(900,74,1); x.fillText(rv.toFixed(2),cx,1112);
    const st=[[T('G'),t.G],['AVG',avg3(t.AVG)],['OPS',avg3(t.OPS)],['HR',t.HR],['RBI',t.RBI]], w=W/st.length;
    st.forEach(([k,v],i)=>{ x.fillStyle='#ffffff'; x.font=F(900,48); x.fillText(String(v),w*i+w/2,1225); x.fillStyle='#8fa0b8'; x.font=F(700,24); x.fillText(String(k).toUpperCase(),w*i+w/2,1262); });
  } else {
    x.fillStyle='#8fa0b8'; x.font=F(700,34); x.fillText(T('shSeason')({season:S.season,start:fromDate(S.start)}),cx,1100);
  }
  x.fillStyle='#5f6f88'; x.font=F(700,24); x.fillText((location.host+location.pathname).replace(/\/$/,''),cx,1318);
  return await new Promise(r=>c.toBlob(r,'image/png'));
}
function roundRect(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();}

/* =====================================================================
   5. ДЕМО-РЕЖИМ: ?demo=1 — синтетические игры из настоящего состава
   ===================================================================== */
window.DEMO_MODE=/[?&]demo=1\b/.test(location.search);
window.makeDemoGames=function(players){
  const rnd=mulberry32(2027), skill={}; players.forEach(p=>skill[p.id]=.26+rnd()*.3);
  const pick=a=>a[Math.floor(rnd()*a.length)];
  const dates=['2027-01-03','2027-01-10','2027-01-17','2027-01-24','2027-01-31','2027-02-07','2027-02-14','2027-02-21'];
  const vid='https://youtu.be/GVoWwZC3y9Y';
  return dates.map((d,gi)=>{
    const pres=shuffle(players,rnd).slice(0,15+Math.floor(rnd()*5));
    const sol=splitTeams(pres.map(p=>({p,s:5+skill[p.id]*6})),rnd,true)[0];
    const teams={A:assignPositions(sol.A),B:assignPositions(sol.B)}, box=[], hl=[];
    const kBy={A:0,B:0};
    for(const k of ['A','B']) for(const x of teams[k]){
      const b={player:x.p.id,team:k,pos:x.pos,PA:0,AB:0,H:0,'1B':0,'2B':0,'3B':0,HR:0,BB:0,K:0,R:0,RBI:0,SB:0,PO:0,A:0,E:0,FPO:0,KPO:0,PK:0};
      b.PA=3+Math.floor(rnd()*2.4);
      for(let i=0;i<b.PA;i++){ const r=rnd();
        if(r<skill[x.p.id]){ const h=rnd(), t=h<.58?'1B':h<.8?'2B':h<.87?'3B':'HR'; b[t]++; b.H++; b.AB++;
          if(t==='HR'||t==='3B'||(t==='2B'&&rnd()<.3)) hl.push({player:x.p.id,t:Math.floor(60+rnd()*3500),type:t}); }
        else if(r<skill[x.p.id]+.08) b.BB++;
        else { b.AB++; if(rnd()<.22){ b.K++; kBy[k]++; } } }
      b.R=Math.min(b.H+b.BB,Math.floor(rnd()*(b.H+b.BB+1))); b.RBI=b.HR+Math.floor(rnd()*(b.H+1)); if(rnd()<.12) b.SB=1;
      const inf=['1B','2B','3B','SS','P'].includes(x.pos), of=['LF','LCF','CF','RCF','RF','SF'].includes(x.pos);
      if(x.pos==='1B'){ b.PO=3+Math.floor(rnd()*4); b.FPO=Math.floor(rnd()*2); }
      else if(of){ b.FPO=Math.floor(rnd()*3.2); b.PO=b.FPO; if(b.FPO>=1&&rnd()<.4) hl.push({player:x.p.id,t:Math.floor(60+rnd()*3500),type:'catch'}); }
      else if(inf){ b.A=Math.floor(rnd()*4); b.FPO=Math.floor(rnd()*2); b.PO=b.FPO; }
      if(rnd()<.1) b.E=1;
      box.push(b); }
    for(const k of ['A','B']){ const o=k==='A'?'B':'A', c=box.find(b=>b.team===k&&b.pos==='C'), pi=box.find(b=>b.team===k&&b.pos==='P');
      if(c){ c.KPO=kBy[o]; c.PO+=kBy[o]; } if(pi) pi.PK=kBy[o]; }
    const sc={A:box.filter(b=>b.team==='A').reduce((t,b)=>t+b.R,0),B:box.filter(b=>b.team==='B').reduce((t,b)=>t+b.R,0)};
    if(sc.A===sc.B){ const b=pick(box.filter(b=>b.team==='A')); b.R++; sc.A++; }
    const ls={A:Array(7).fill(0),B:Array(7).fill(0)}; for(const k of ['A','B']) for(let i=0;i<sc[k];i++) ls[k][Math.floor(rnd()*7)]++;
    hl.sort((a,b)=>a.t-b.t);
    return {id:d,date:d,venue:'Amirajan, Baku',video:vid,image:'games/2026-11-01.jpg',teams:{A:{name:'Bina Warriors',color:'#D85A30'},B:{name:'Gilavar Baku',color:'#1f6fc0'}},linescore:ls,score:sc,box,highlights:hl.slice(0,8)};
  });
};

/* ---------- страницы правил подключаются из rules.js ---------- */
window.FEATURE_ROUTES={teams:teamsPage,records:recordsPage,rules:id=>window.rulesPage?rulesPage(id):home()};

/* мяч-логотип для картинок (canvas) */
function drawBall(x,cx,cy,r){
  x.save(); x.translate(cx,cy); x.rotate(-25*Math.PI/180); const k=r/46; x.scale(k,k); x.translate(-50,-50);
  const g=x.createRadialGradient(38,32,0,38,32,75); g.addColorStop(0,'#fff'); g.addColorStop(.62,'#f1ede4'); g.addColorStop(1,'#c9c2b3');
  x.beginPath(); x.arc(50,50,46,0,Math.PI*2); x.fillStyle=g; x.fill(); x.clip();
  x.lineCap='round'; x.globalAlpha=.55; x.strokeStyle='#c9302c'; x.lineWidth=2.4; x.stroke(new Path2D(BALL_SEAM));
  x.globalAlpha=1; x.strokeStyle='#d2312b'; x.lineWidth=3.6; x.stroke(new Path2D(BALL_ST)); x.restore();
}
/* Плеер моментов прямо на сайте (встроенный YouTube).
   Ссылка youtu.be?t= в приложении YouTube часто перескакивает на место, где человек остановился в прошлый раз,
   а встроенный плеер всегда начинает с нужной секунды. Кнопки «Предыдущий / Следующий» — по списку моментов. */
const HL_LEN=30; // сколько секунд показывать один момент
let HLP=null;
document.addEventListener('click',e=>{
  const a=e.target.closest('a.hl[data-yt]'); if(!a||!a.dataset.yt||e.ctrlKey||e.metaKey||e.shiftKey) return;
  e.preventDefault();
  const list=[...a.closest('.hls').querySelectorAll('a.hl[data-yt]')];
  HLP={list,i:list.indexOf(a)}; hlShow();
});
function hlShow(){
  const a=HLP.list[HLP.i], id=a.dataset.yt, t=+a.dataset.t, n=HLP.list.length;
  const src=`https://www.youtube-nocookie.com/embed/${id}?start=${t}&end=${t+HL_LEN}&autoplay=1&rel=0&playsinline=1&modestbranding=1`;
  let m=document.querySelector('.hlp'); if(!m){ m=document.createElement('div'); m.className='hlp full';
    m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('[data-x]')) hlClose(); }); document.body.appendChild(m);
    document.documentElement.classList.add('hlp-open'); hlFull(m,true); }
  m.innerHTML=`<div class="hlp-box"><div class="hlp-top"><span class="hl-t">▶ ${fmtT(t)}</span><b>${a.dataset.lbl}</b><span class="hlp-n">${HLP.i+1}/${n}</span><button class="hlp-fs" onclick="hlFull(document.querySelector('.hlp'))" aria-label="⛶" title="⛶">${m.classList.contains('full')?'⤡':'⛶'}</button><button class="hlp-x" data-x aria-label="×">×</button></div>
    <div class="hlp-v"><iframe src="${src}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${a.dataset.lbl}"></iframe></div>
    <div class="hlp-nav"><button class="btn" ${HLP.i?'':'disabled'} onclick="hlGo(-1)">‹ ${T('hlPrev')}</button>
      <a class="btn" href="${a.href}" target="_blank" rel="noopener">${T('hlOpen')}</a>${a.dataset.clip?`<a class="btn pri" href="${a.dataset.clip}" download>⬇ ${T('hlDl')}</a>`:''}
      <button class="btn" ${HLP.i<n-1?'':'disabled'} onclick="hlGo(1)">${T('hlNext')} ›</button></div></div>`;
}
function hlGo(d){ if(!HLP) return; HLP.i=Math.max(0,Math.min(HLP.list.length-1,HLP.i+d)); hlShow(); }
/* Плеер на весь экран (23.11.2026): при открытии — настоящий полноэкранный режим (Android, компьютер) + попытка повернуть в альбомную;
   на iPhone полноэкранный режим для страницы недоступен — плеер просто занимает весь экран (класс .full), видео можно развернуть кнопкой YouTube. */
function hlFull(m,on){
  if(!m) return; if(on===undefined) on=!m.classList.contains('full');
  m.classList.toggle('full',on);
  const fsEl=document.fullscreenElement||document.webkitFullscreenElement;
  if(on&&!fsEl){ const rq=m.requestFullscreen||m.webkitRequestFullscreen; if(rq){ try{ const p=rq.call(m); p&&p.then&&p.then(()=>{ try{ screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{}); }catch(e){} }).catch(()=>{}); }catch(e){} } }
  if(!on&&fsEl){ m.dataset.fsWas=''; try{ (document.exitFullscreen||document.webkitExitFullscreen).call(document); }catch(e){} }
  const b=m.querySelector('.hlp-fs'); if(b) b.textContent=on?'⤡':'⛶';
}
function hlClose(){ const m=document.querySelector('.hlp'); if(m) hlFull(m,false);
  try{ screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock(); }catch(e){}
  m?.remove(); document.documentElement.classList.remove('hlp-open'); HLP=null; }
document.addEventListener('fullscreenchange',()=>{ const m=document.querySelector('.hlp'); if(m&&!document.fullscreenElement&&m.dataset.fsWas) hlClose(); if(m) m.dataset.fsWas=document.fullscreenElement?'1':''; });
document.addEventListener('keydown',e=>{ if(!HLP) return; if(e.key==='Escape') hlClose(); if(e.key==='ArrowRight') hlGo(1); if(e.key==='ArrowLeft') hlGo(-1); });

/* Подробный протокол: g.plays = [{n,i,h:'T'|'B',b,r,o,s:[A,B],t?,f?:[ids],e?:[ids],sc?:[ids],dp?,note?}]
   По половинам иннингов, свёрнуто; у розыгрыша кнопка ▶ (встроенный плеер с нужной секунды, если у игры есть видео). */
window.gamePlays=function(g){
  const P=g.plays; if(!P||!P.length) return '';
  const nm=id=>{const p=S.players[id]; return p?esc(pname(p)):esc(id||'?');}, R=T('pbR'), yt=g.video?ytId(g.video):null;
  const halves=[]; for(const x of P){ const k=x.i+x.h; let hf=halves[halves.length-1]; if(!hf||hf.k!==k){hf={k,i:x.i,h:x.h,list:[]};halves.push(hf);} hf.list.push(x); }
  let prev=[0,0], h=`<div class="section-title"><h2>${T('pbT')}</h2><span class="hint"><a href="javascript:void 0" onclick="pbToggle(this)" data-open="0">${T('pbAll')}</a></span></div><div class="card pbp hls">`;
  for(const hf of halves){
    const team=hf.h==='T'?'A':'B', col=g.teams[team].color;
    const runs=hf.list.reduce((s,x)=>s+(x.sc?x.sc.length:0),0), hits=hf.list.filter(x=>['1B','2B','3B','HR'].includes(x.r)).length;
    h+=`<details class="pb-half"><summary><i style="background:${col}"></i><b>${hf.i} ${T('pbInn')} · ${hf.h==='T'?T('pbTop'):T('pbBot')}</b><span class="pb-tm">${esc(g.teams[team].name)}</span><span class="pb-sum">${T('pbRuns')(runs)} · ${T('pbHits')(hits)}</span></summary>`;
    for(const x of hf.list){
      const hit=['1B','2B','3B','HR'].includes(x.r), bad=['GO','FO','K','FC','RUN','SAC'].includes(x.r);
      let d=`<b>${nm(x.b)}</b> — ${x.r==='HR'?(x.ow?`<span class="pb-r hit pb-ow">💥 ${T('pbOW')}</span>`:`<span class="pb-r hit pb-ip">🏃 ${T('pbIP')}</span>`):`<span class="pb-r ${hit?'hit':bad?'out':'on'}">${R[x.r]||x.r}</span>`}`;
      if(x.f&&x.f.length) d+=` <span class="muted">(${x.f.length===1&&x.r!=='1B'?`${nm(x.f[0])}, ${T('pbSelf')}`:x.f.map(nm).join(' → ')})</span>`;
      if(x.note==='out') d+=` · ${T('pbOutBases')}`;
      if(x.e&&x.e.length) d+=` · <span class="pb-e">${T('pbErr')}: ${x.e.map((id,k)=>nm(id)+(x.eb&&x.eb[k]>1?` (${x.eb[k]>=3?'3+':x.eb[k]} ${T('pbBases')})`:'')).join(', ')}</span>`;
      if(x.dp) d+=` · <b>${T('pbDP')}</b>`;
      if(x.sc&&x.sc.length) d+=`<div class="pb-sc">${T('pbScored')}: ${x.sc.map(nm).join(', ')}</div>`;
      const scored=x.s[0]!==prev[0]||x.s[1]!==prev[1]; prev=x.s;
      const play=yt&&x.t!=null?`<a class="hl pb-play" href="${ytAt(g.video,x.t)}" target="_blank" rel="noopener" data-yt="${yt}" data-t="${x.t}" data-clip="${clipUrl(g,x.n)}" data-lbl="${hf.i}${hf.h==='T'?'▲':'▼'} · ${nm(x.b)} — ${R[x.r]||x.r}">▶ ${fmtT(x.t)}</a>${clipA(clipUrl(g,x.n))}`:'';
      h+=`<div class="pb-row">${play}<div class="pb-d">${d}</div><div class="pb-st"><span class="pb-o">${'●'.repeat(Math.min(3,x.o))}${'○'.repeat(Math.max(0,3-x.o))}</span><span class="pb-s ${scored?'on':''}">${x.s[0]}:${x.s[1]}</span></div></div>`;
    }
    h+=`</details>`;
  }
  return h+`</div>`;
};
window.pbToggle=function(a){ const open=a.dataset.open!=='1'; document.querySelectorAll('.pb-half').forEach(d=>d.open=open); a.dataset.open=open?'1':'0'; a.textContent=open?T('pbNone'):T('pbAll'); };

/* цвет плашки рейтинга для canvas: 9+ — градиент */
function rFillCanvas(x,v,X,Y,w,h){
  const c=rclass(v), cs=getComputedStyle(document.documentElement);
  if(c==='elite'){ const g=x.createLinearGradient(X,Y,X+w,Y+h); g.addColorStop(0,cs.getPropertyValue('--r-elite-a').trim()||'#22d3ee'); g.addColorStop(1,cs.getPropertyValue('--r-elite-b').trim()||'#8b5cf6'); return g; }
  return cs.getPropertyValue('--r-'+c).trim()||'#2fae66';
}
;
/* ==== ach.js ==== */
// Softball Baku — достижения в стиле игр (10.12.2026).
// Щиты-эмблемы с уровнями (бронза → серебро → золото → платина), блеск, покачивание, 3D-наклон при наведении,
// анимация открытия нового достижения (лучи + конфетти), закрытые — серые с замком и полоской прогресса.
// Считается за всё время (p.logAll), по играм в хронологическом порядке.
// Где показывается: «Рекорды» (галерея + щиты у наград сезона), страница игрока (витрина), лента событий (новые уровни).
// Что уже видел посетитель — localStorage sb.ach.seen: {игрок: {достижение: уровень}}.
'use strict';

Object.assign(I18N.ru,{achTopT:'Главные достижения',achT:'Достижения',achAll:'за всё время',achOf:(a,b)=>`${a} из ${b}`,achLv:['Закрыто','Бронза','Серебро','Золото','Платина'],
  achNew:'Новое достижение!',achNewTag:'НОВОЕ',achNext:(v,n,t)=>`${v} / ${n} до уровня «${t}»`,achMax:'Максимальный уровень',achGot:'получено',
  achOwners:n=>`получили: ${n}`,achNobody:'пока ни у кого',achTop:'Лидеры',achFeat:'за одну игру',achLevels:'Уровни',achLocked:'ещё не получено',
  achTimes:n=>`раз: ${n}`,achFd:(n,a,l)=>`${n} — достижение «${a}»${l?`, уровень «${l}»`:''}`,achGallery:'Все достижения',achGalHint:'нажмите на щит — подробности и лидеры'});
Object.assign(I18N.az,{achTopT:'Əsas nailiyyətlər',achT:'Nailiyyətlər',achAll:'bütün dövr',achOf:(a,b)=>`${b}-dən ${a}`,achLv:['Bağlı','Bürünc','Gümüş','Qızıl','Platin'],
  achNew:'Yeni nailiyyət!',achNewTag:'YENİ',achNext:(v,n,t)=>`${v} / ${n} — «${t}» səviyyəsinə qədər`,achMax:'Ən yüksək səviyyə',achGot:'alınıb',
  achOwners:n=>`alanlar: ${n}`,achNobody:'hələ heç kim',achTop:'Liderlər',achFeat:'bir oyunda',achLevels:'Səviyyələr',achLocked:'hələ alınmayıb',
  achTimes:n=>`dəfə: ${n}`,achFd:(n,a,l)=>`${n} — «${a}» nailiyyəti${l?`, «${l}» səviyyəsi`:''}`,achGallery:'Bütün nailiyyətlər',achGalHint:'qalxana basın — təfərrüatlar və liderlər'});
Object.assign(I18N.en,{achTopT:'Top achievements',achT:'Achievements',achAll:'all time',achOf:(a,b)=>`${a} of ${b}`,achLv:['Locked','Bronze','Silver','Gold','Platinum'],
  achNew:'New achievement!',achNewTag:'NEW',achNext:(v,n,t)=>`${v} / ${n} to ${t}`,achMax:'Max level',achGot:'earned',
  achOwners:n=>`earned by ${n}`,achNobody:'nobody yet',achTop:'Leaders',achFeat:'in one game',achLevels:'Levels',achLocked:'not earned yet',
  achTimes:n=>`times: ${n}`,achFd:(n,a,l)=>`${n} — achievement “${a}”${l?`, ${l} level`:''}`,achGallery:'All achievements',achGalHint:'tap a shield for details and leaders'});

/* ---------- значки внутри щита (координаты щита 100×118, центр ~50,54) ---------- */
const ACH_STAR=(cx,cy,R,r)=>{ let s=''; for(let i=0;i<10;i++){ const a=Math.PI/5*i-Math.PI/2, q=i%2?r:R; s+=`${(cx+q*Math.cos(a)).toFixed(1)},${(cy+q*Math.sin(a)).toFixed(1)} `; } return s.trim(); };
const achTxt=(t,fs)=>`<text x="50" y="${54+fs*.36}" text-anchor="middle" font-size="${fs}" font-weight="900" font-family="Inter,system-ui,sans-serif" letter-spacing="-.5">${t}</text>`;
const ACH_G={
  bat:`<path class="s" d="M41 69 L66 38" stroke-width="9" stroke-linecap="round"/><path class="s" d="M33 79 L41 69" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="80" r="3.6"/><circle class="s" cx="66" cy="68" r="6" stroke-width="3.2"/>`,
  ball:`<circle class="s" cx="50" cy="54" r="17" stroke-width="4"/><path class="s" d="M39 42 Q46 54 39 66 M61 42 Q54 54 61 66" stroke-width="2.6" stroke-dasharray="3 2.4"/>`,
  bolt:`<polygon points="55,31 36,58 48,58 44,79 65,50 53,50 59,31"/>`,
  target:`<circle class="s" cx="50" cy="54" r="18" stroke-width="3.6"/><circle class="s" cx="50" cy="54" r="10.5" stroke-width="3.6"/><circle cx="50" cy="54" r="4"/>`,
  home:`<path class="s" d="M35 38 H65 V56 L50 72 L35 56 Z" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="51" r="4"/>`,
  double:`<circle class="s" cx="43" cy="48" r="11" stroke-width="3.4"/><circle cx="58" cy="62" r="12"/><path class="s hl2" d="M52 55 Q57 62 52 69 M64 55 Q59 62 64 69" stroke-width="2"/>`,
  flame:`<path d="M50 29 C57 41 67 46 65 61 C63 72 57 79 50 79 C42 79 35 72 35.5 62 C36 53 43 50 44 41 C48 47 49 52 52 54 C54.5 46 53.5 37 50 29 Z"/>`,
  crown:`<path d="M33 67 L30 40 L41.5 51 L50 34 L58.5 51 L70 40 L67 67 Z"/><rect x="33" y="70" width="34" height="5.5" rx="1.5"/>`,
  trophy:`<path d="M38 33 H62 V46 C62 55 57 60 50 60 C43 60 38 55 38 46 Z"/><path class="s" d="M38 37 H31 C31 46 35 50 39 50 M62 37 H69 C69 46 65 50 61 50" stroke-width="3.2"/><rect x="47" y="59" width="6" height="9"/><rect x="39" y="68" width="22" height="6" rx="1.5"/>`,
  jersey:`<path d="M40 33 L31 37 L27 50 L35 53 L36 79 H64 L65 53 L73 50 L69 37 L60 33 C57 39 43 39 40 33 Z"/>`,
  wall:`<g><rect x="29" y="37" width="13" height="9" rx="1"/><rect x="44" y="37" width="13" height="9" rx="1"/><rect x="59" y="37" width="12" height="9" rx="1"/><rect x="29" y="49" width="6" height="9" rx="1"/><rect x="37" y="49" width="13" height="9" rx="1"/><rect x="52" y="49" width="13" height="9" rx="1"/><rect x="67" y="49" width="4" height="9" rx="1"/><rect x="29" y="61" width="13" height="9" rx="1"/><rect x="44" y="61" width="13" height="9" rx="1"/><rect x="59" y="61" width="12" height="9" rx="1"/></g>`,
  eye:`<path class="s" d="M27 54 Q50 31 73 54 Q50 77 27 54 Z" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="54" r="8"/>`,
  star:`<polygon points="${ACH_STAR(50,55,21,9)}"/>`,
  check:`<circle class="s" cx="50" cy="54" r="18" stroke-width="4"/><path class="s" d="M41 54.5 L47.5 61 L60 47" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  cycle:`<path class="s" d="M66 47 A17 17 0 1 0 67 59" stroke-width="5" stroke-linecap="round"/><polygon points="61,40 72,43 68,54"/>`,
  up:`<path d="M50 31 L67 50 H57 V77 H43 V50 H33 Z"/>`,
  fence:`<path class="s" d="M28 78 V62 M38 78 V62 M48 78 V62 M58 78 V62 M68 78 V62 M72 78 V62" stroke-width="3.2" stroke-linecap="round"/><path class="s" d="M26 66 H74 M26 74 H74" stroke-width="2.6"/><path class="s" d="M30 58 Q46 22 66 36" stroke-width="2.6" stroke-dasharray="3 3"/><circle cx="68" cy="38" r="6.5"/>`,
  t3h:achTxt('3H',24),t100:achTxt('100',22),t2hr:achTxt('2HR',20),t5:achTxt('5',34),tk:achTxt('K',32),tops:achTxt('OPS',21),
};

/* ---------- список достижений ----------
   lv — пороги уровней (бронза, серебро, золото, платина); v — показатель из накопленной статистики.
   Без lv — «подвиг за одну игру»: один уровень, цвет tier, считается сколько раз. feed — показывать в ленте. */
const ACH_DEFS=[
  {id:'hits',g:'bat',lv:[1,10,25,50],v:s=>s.H,t:{ru:'Мастер биты',az:'Vuruş ustası',en:'Hit machine'},m:{ru:'Хиты',az:'Hitlər',en:'Hits'}},
  {id:'hr',g:'ball',lv:[1,3,7,15],v:s=>s.HR,t:{ru:'Дальнобойщик',az:'Uzaq vuruşçu',en:'Slugger'},m:{ru:'Хоум-раны',az:'Homeranlar',en:'Home runs'}},
  {id:'fence',g:'fence',lv:[1,3,7,15],v:s=>s.OW,t:{ru:'Через забор',az:'Hasardan o yana',en:'Over the fence'},m:{ru:'HR за забор',az:'Hasardan aşan HR',en:'HR over the fence'}},
  {id:'xbh',g:'bolt',lv:[3,10,20,40],v:s=>s.XBH,t:{ru:'Экстра-базы',az:'Ekstra bazalar',en:'Extra bases'},m:{ru:'Даблы, триплы и HR',az:'Dabl, tripl və HR',en:'Doubles, triples and HR'}},
  {id:'rbi',g:'target',lv:[5,15,35,70],v:s=>s.RBI,t:{ru:'Добытчик ранов',az:'Ran gətirən',en:'Run producer'},m:{ru:'RBI',az:'RBI',en:'RBI'}},
  {id:'runs',g:'home',lv:[5,15,35,70],v:s=>s.R,t:{ru:'Домой!',az:'Evə!',en:'Coming home'},m:{ru:'Раны',az:'Ranlar',en:'Runs scored'}},
  {id:'multi',g:'double',lv:[1,3,7,15],v:s=>s.MULTI,t:{ru:'Мульти-хит',az:'Multi-hit',en:'Multi-hit'},m:{ru:'Игры с 2+ хитами',az:'2+ hitli oyunlar',en:'Games with 2+ hits'}},
  {id:'streak',g:'flame',lv:[2,3,5,8],v:s=>s.STRK,t:{ru:'В огне',az:'Alovda',en:'On fire'},m:{ru:'Игр подряд с хитом',az:'Ardıcıl hitli oyun',en:'Straight games with a hit'}},
  {id:'mvp',g:'crown',lv:[1,2,4,8],v:s=>s.MVP,t:{ru:'Игрок матча',az:'Oyunun ən yaxşısı',en:'Player of the game'},m:{ru:'Лучший рейтинг в игре',az:'Oyunda ən yüksək reytinq',en:'Top rating in a game'}},
  {id:'wins',g:'trophy',lv:[1,3,7,15],v:s=>s.W,t:{ru:'Победитель',az:'Qalib',en:'Winner'},m:{ru:'Победы',az:'Qələbələr',en:'Wins'}},
  {id:'games',g:'jersey',lv:[1,5,10,20],v:s=>s.G,t:{ru:'Ветеран',az:'Veteran',en:'Veteran'},m:{ru:'Сыграно игр',az:'Oynanılan oyunlar',en:'Games played'}},
  {id:'wall',g:'wall',lv:[5,15,35,70],v:s=>s.DEF,t:{ru:'Стена',az:'Divar',en:'The Wall'},m:{ru:'Ауты в защите',az:'Müdafiədə autlar',en:'Outs on defense'}},
  {id:'eye',g:'eye',lv:[3,8,15,30],v:s=>s.BB,t:{ru:'Зоркий глаз',az:'İti göz',en:'Good eye'},m:{ru:'Уоки (BB)',az:'Uoklar (BB)',en:'Walks'}},
  {id:'three',g:'t3h',tier:2,feed:1,f:b=>b.H>=3,t:{ru:'Три хита',az:'Üç hit',en:'Three hits'},m:{ru:'3+ хита за игру',az:'Bir oyunda 3+ hit',en:'3+ hits in a game'}},
  {id:'clean',g:'check',tier:2,feed:1,f:b=>(b.PO||0)+(b.A||0)>=5&&!(b.E||0),t:{ru:'Надёжная перчатка',az:'Etibarlı əlcək',en:'Sure hands'},m:{ru:'5+ аутов в защите без ошибок',az:'Səhvsiz 5+ müdafiə autu',en:'5+ defensive outs, no errors'}},
  {id:'kmaster',g:'tk',tier:2,feed:1,f:b=>(b.PK||0)>=3,t:{ru:'Мастер страйк-аутов',az:'Strayk-aut ustası',en:'Strikeout artist'},m:{ru:'3+ страйк-аута на подаче',az:'Pitçer kimi 3+ strayk-aut',en:'3+ strikeouts pitching'}},
  {id:'rbi5',g:'t5',tier:3,feed:1,f:b=>b.RBI>=5,t:{ru:'Пять RBI',az:'Beş RBI',en:'Five RBI'},m:{ru:'5+ RBI за игру',az:'Bir oyunda 5+ RBI',en:'5+ RBI in a game'}},
  {id:'perfect',g:'t100',tier:3,f:b=>b.AB>=3&&b.H===b.AB,t:{ru:'Идеальная бита',az:'Mükəmməl vuruş',en:'Perfect at the plate'},m:{ru:'Хит в каждом выходе (от 3)',az:'Hər çıxışda hit (3+)',en:'A hit every at-bat (3+)'}},
  {id:'twohr',g:'t2hr',tier:3,f:b=>b.HR>=2,t:{ru:'Дубль хоум-ранов',az:'Qoşa homeran',en:'Two homers'},m:{ru:'2+ HR за игру',az:'Bir oyunda 2+ HR',en:'2+ HR in a game'}},
  {id:'star',g:'star',tier:3,f:b=>b.rating>=9,t:{ru:'Звёздная игра',az:'Ulduz oyun',en:'Star game'},m:{ru:'Рейтинг 9.0+',az:'Reytinq 9.0+',en:'Rating 9.0+'}},
  {id:'cycle',g:'cycle',tier:4,feed:1,f:b=>b['1B']&&b['2B']&&b['3B']&&b.HR,t:{ru:'Сайкл',az:'Dövrə',en:'Hit for the cycle'},m:{ru:'Сингл, дабл, трипл и HR в одной игре',az:'Bir oyunda sinql, dabl, tripl və HR',en:'Single, double, triple and HR in one game'}},
];
const ACH_BY=Object.fromEntries(ACH_DEFS.map(d=>[d.id,d]));
const achL=x=>x[LANG]||x.en;
const achLvName=i=>T('achLv')[i];

/* ---------- расчёт по игроку ---------- */
function achOf(p){
  const log=[...(p.logAll||p.log||[])].sort((a,b)=>a.game.date<b.game.date?-1:a.game.date>b.game.date?1:0);
  const key=log.length+'|'+(log.length?log[log.length-1].game.id:'');
  if(p._ach&&p._ach.key===key) return p._ach;
  const s={G:0,H:0,HR:0,OW:0,XBH:0,RBI:0,R:0,BB:0,W:0,DEF:0,MULTI:0,MVP:0,STRK:0,cur:0};
  const st={}, ev=[];
  for(const d of ACH_DEFS) st[d.id]={level:0,value:0,count:0,dates:[]};
  for(const {game:g,b} of log){
    s.G++; s.H+=b.H||0; s.HR+=b.HR||0; s.OW+=b.OW||0; s.XBH+=(b['2B']||0)+(b['3B']||0)+(b.HR||0); s.RBI+=b.RBI||0; s.R+=b.R||0; s.BB+=b.BB||0;
    s.DEF+=(b.PO||0)+(b.A||0); if(g.winner&&g.winner===b.team) s.W++; if((b.H||0)>=2) s.MULTI++; if(g.mvp===b) s.MVP++;
    s.cur=(b.H||0)>0?s.cur+1:0; s.STRK=Math.max(s.STRK,s.cur);
    for(const d of ACH_DEFS){ const x=st[d.id];
      if(d.lv){ x.value=d.v(s); let L=0; while(L<4&&x.value>=d.lv[L]) L++;
        if(L>x.level){ for(let k=x.level+1;k<=L;k++) x.dates[k]=g.date; x.level=L; ev.push({g,p,id:d.id,level:L}); } }
      else if(d.f(b,g)){ x.count++; x.value=x.count; x.dates.push(g.date); if(x.count===1){ x.level=1; ev.push({g,p,id:d.id,level:1}); } }
    }
  }
  return p._ach={key,st,ev,last:log.length?log[log.length-1].game.date:null};
}
const achTier=(d,x)=>d.lv?x.level:(x.level?d.tier:0);

/* ---------- SVG-щит ---------- */
const ACH_SH='M50 3 L93 16 V56 C93 84 74 103 50 115 C26 103 7 84 7 56 V16 Z';
const ACH_IN='M50 11 L85 22 V56 C85 79 70 95 50 106 C30 95 15 79 15 56 V22 Z';
function achDefs(){
  if(document.getElementById('ach-defs')) return;
  const C=[ // [обод светлый, обод тёмный, поле светлое, поле тёмное]
    ['#aab1bb','#5f6772','#bcc2cb','#858d99'],['#f6c894','#6e3612','#eaa86c','#a35a27'],['#ffffff','#717f92','#f1f4f8','#a4afbe'],
    ['#fff3b8','#9a5a06','#ffdb6a','#df9414'],['#f0fcff','#5640c4','#bff4ff','#9a7bff']];
  let h='';
  C.forEach((c,i)=>{ h+=`<linearGradient id="achO${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`;
    h+=i===4?`<linearGradient id="achI4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3f6ff"/><stop offset=".5" stop-color="#d4c2ff"/><stop offset="1" stop-color="#8eead6"/></linearGradient>`
      :`<linearGradient id="achI${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>`; });
  h+=`<linearGradient id="achShine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="achClip" clipPathUnits="userSpaceOnUse"><path d="${ACH_IN}"/></clipPath>`;
  const d=document.createElement('div'); d.id='ach-defs'; d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML=`<svg width="0" height="0" aria-hidden="true"><defs>${h}</defs></svg>`; document.body.appendChild(d);
}
let achN=0;
function achSvg(glyph,tier,stars){
  achDefs(); const dl=((achN++*1.37)%6).toFixed(2), g=ACH_G[glyph]||'';
  let st='';
  if(stars) for(let i=0;i<4;i++){ const on=i<stars; st+=`<polygon class="ash-st ${on?'on':''}" style="--i:${i}" points="${ACH_STAR(35+i*10,94.5,5.2,2.2)}"/>`; }
  return `<svg class="ash t${tier}" viewBox="0 0 100 118" aria-hidden="true"><path d="${ACH_SH}" fill="url(#achO${tier})"/><path class="ash-in" d="${ACH_IN}" fill="url(#achI${tier})"/>
    <path d="${ACH_IN}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2" transform="translate(0 1)"/>
    <g clip-path="url(#achClip)"><polygon class="ash-shine" style="animation-delay:${dl}s" points="-40,-10 -14,-10 -34,130 -60,130" fill="url(#achShine)"/></g>
    <g class="ash-g"><g class="ash-hl" transform="translate(0 1.4)">${g}</g><g class="ash-gl">${g}</g></g>${st}</svg>`;
}
const ACH_LOCK=`<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7.5" rx="1.6"/><path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;

/* ---------- карточка одного достижения ---------- */
function achItem(d,x,pid,isNew){
  const tier=achTier(d,x), off=!tier;
  let sub, bar='';
  if(d.lv){ const nx=x.level<4?d.lv[x.level]:null;
    sub=off?T('achLocked'):achLvName(x.level);
    if(nx!=null){ const prev=x.level?d.lv[x.level-1]:0, pc=Math.max(0,Math.min(1,(x.value-prev)/(nx-prev)));
      bar=`<span class="ach-bar" title="${esc(T('achNext')(x.value,nx,achLvName(x.level+1)))}"><i style="width:${(pc*100).toFixed(0)}%"></i></span><span class="ach-pg">${x.value} / ${nx}</span>`; }
    else bar=`<span class="ach-pg max">★ ${T('achMax')}</span>`; }
  else sub=off?achL(d.m):achL(d.m);
  return `<button type="button" class="ach ${off?'off':''} ${isNew?'pend':''}" data-ach="${d.id}" onclick="achOpen(${pid?`'${pid}'`:'null'},'${d.id}')">
    <span class="ach-sh">${achSvg(d.g,tier,d.lv?x.level:0)}${!d.lv&&x.count>1?`<i class="ach-n">×${x.count}</i>`:''}${off?`<i class="ach-lock">${ACH_LOCK}</i>`:''}${isNew?`<i class="ach-new">${T('achNewTag')}</i>`:''}</span>
    <b class="ach-t">${esc(achL(d.t))}</b><span class="ach-s">${esc(sub)}</span>${bar}</button>`;
}

/* ---------- витрина игрока ---------- */
function achSeen(){ try{ return JSON.parse(localStorage.getItem('sb.ach.seen')||'{}'); }catch(e){ return {}; } }
function achBlock(p){
  if(!p||!(p.logAll||p.log||[]).length) return '';
  const A=achOf(p), seen=achSeen(), mine=seen[p.id]||{}, upd={};
  const list=ACH_DEFS.map(d=>({d,x:A.st[d.id]})).map(o=>({...o,tier:achTier(o.d,o.x)}));
  const got=list.filter(o=>o.tier).length;
  list.sort((a,b)=>(b.tier>0)-(a.tier>0)||b.tier-a.tier||(a.tier?0:prog(b)-prog(a)));
  function prog(o){ const d=o.d,x=o.x; return d.lv?x.value/d.lv[0]:0; }
  let h=`<div class="section-title"><h2>${T('achT')}</h2><span class="hint">${T('achOf')(got,ACH_DEFS.length)} · ${T('achAll')}</span></div><div class="card ach-grid">`;
  for(const {d,x} of list){
    const date=d.lv?x.dates[x.level]:x.dates[0];
    const isNew=x.level>0&&date&&date===A.last&&(mine[d.id]||0)<x.level;
    upd[d.id]=x.level; h+=achItem(d,x,p.id,isNew);
  }
  try{ seen[p.id]={...mine,...upd}; localStorage.setItem('sb.ach.seen',JSON.stringify(seen)); }catch(e){}
  setTimeout(achWire,0);
  return h+'</div>';
}

/* ---------- галерея на «Рекордах» ---------- */
function achGallery(){
  const ps=Object.values(S.players).filter(p=>(p.logAll||[]).length);
  let h=`<div class="section-title"><h2>${T('achGallery')}</h2><span class="hint">${T('achGalHint')}</span></div><div class="card ach-gal">`;
  for(const d of ACH_DEFS){
    const own=ps.map(p=>({p,x:achOf(p).st[d.id]})).filter(o=>o.x.level).sort((a,b)=>achTier(d,b.x)-achTier(d,a.x)||b.x.value-a.x.value);
    const best=own.length?own[0].x:{level:0,value:0,count:0,dates:[]}, tier=achTier(d,best);
    h+=`<button type="button" class="ach-gi ${tier?'':'off'}" onclick="achOpen(null,'${d.id}')"><span class="ach-sh">${achSvg(d.g,tier,d.lv?best.level:0)}</span>
      <span class="ach-gt"><b>${esc(achL(d.t))}</b><span>${esc(achL(d.m))}${d.lv?'':` · ${T('achFeat')}`}</span>
      <span class="ach-own">${own.length?own.slice(0,6).map(o=>`<span class="ach-av t${achTier(d,o.x)}">${av(o.p)}</span>`).join('')+(own.length>6?`<i>+${own.length-6}</i>`:''):`<em>${T('achNobody')}</em>`}</span></span></button>`;
  }
  setTimeout(achWire,0);
  return h+'</div>';
}

/* ---------- щит для наград сезона ---------- */
const ACH_AW={'★':'crown','OPS':'tops','HR':'ball','RBI':'target','✋':'wall','G':'jersey','W':'trophy','↑':'up'};
window.achAward=ic=>`<span class="aw-ic aw-sh">${achSvg(ACH_AW[ic]||'star',3,0)}</span>`;
window.achMini=(id,level)=>{ const d=ACH_BY[id]; return d?`<span class="ach-mini">${achSvg(d.g,d.lv?level:d.tier,0)}</span>`:''; };

/* ---------- подробности ---------- */
function achOpen(pid,id){
  const d=ACH_BY[id]; if(!d) return;
  const p=pid&&S.players[pid], x=p?achOf(p).st[id]:null, tier=x?achTier(d,x):(d.lv?4:d.tier);
  let body=`<div class="ach-big ${x&&!tier?'off':''}"><span class="ach-sh">${achSvg(d.g,tier,d.lv?(x?x.level:4):0)}</span>
    <div><b>${esc(achL(d.t))}</b><span>${esc(achL(d.m))}${d.lv?'':` · ${T('achFeat')}`}</span>${p?`<em>${esc(pname(p))} · ${x.level?(d.lv?achLvName(x.level):T('achTimes')(x.count)):T('achLocked')}</em>`:''}</div></div>`;
  if(d.lv){
    body+=`<div class="ach-lvls"><h4>${T('achLevels')}</h4>`+d.lv.map((n,i)=>{ const L=i+1, ok=x&&x.level>=L;
      return `<div class="ach-lv ${ok?'ok':''}">${achMini(id,L)}<b>${achLvName(L)}</b><span>${esc(achL(d.m))}: ${n}</span><i>${ok?`✓ ${fmtDate(x.dates[L],{day:'numeric',month:'short'})}`:x?`${x.value} / ${n}`:''}</i></div>`; }).join('')+'</div>';
  } else if(x&&x.count){
    body+=`<div class="ach-lvls"><h4>${T('achGot')}</h4><p class="ach-dates">${x.dates.map(dt=>fmtDate(dt,{day:'numeric',month:'short'})).join(' · ')}</p></div>`;
  }
  const ps=Object.values(S.players).filter(q=>(q.logAll||[]).length).map(q=>({q,y:achOf(q).st[id]})).filter(o=>o.y.value>0)
    .sort((a,b)=>b.y.value-a.y.value).slice(0,6);
  body+=`<div class="ach-lvls"><h4>${T('achTop')}</h4>${ps.length?ps.map((o,i)=>`<a class="ach-ld ${p&&o.q.id===p.id?'me':''}" href="#player-${o.q.id}" onclick="this.closest('.modal').remove()"><span class="n">${i+1}</span>${achMini(id,d.lv?o.y.level:1)}${av(o.q)}<span class="nm">${esc(pname(o.q))}</span><b>${o.y.value}</b></a>`).join(''):`<p class="muted">${T('achNobody')}</p>`}</div>`;
  const m=document.createElement('div'); m.className='modal ach-modal';
  m.innerHTML=`<div class="sheet"><div class="sh-h"><b>${T('achT')}</b><button class="x" onclick="this.closest('.modal').remove()">×</button></div>${body}</div>`;
  m.onclick=e=>{ if(e.target===m) m.remove(); }; document.body.appendChild(m);
  achTilt(m);
}
window.achOpen=achOpen;
window.addEventListener('hashchange',()=>document.querySelectorAll('.ach-modal').forEach(m=>m.remove()));

/* ---------- живость: наклон за курсором, открытие новых при прокрутке ---------- */
const achRM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function achTilt(root){
  if(!matchMedia('(hover: hover) and (pointer: fine)').matches||achRM()) return;
  root.querySelectorAll('.ach-sh:not([data-tl])').forEach(el=>{ el.dataset.tl=1; const host=el.closest('button')||el;
    host.addEventListener('pointermove',e=>{ const r=el.getBoundingClientRect(), dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(420px) rotateY(${(dx*26).toFixed(1)}deg) rotateX(${(-dy*20).toFixed(1)}deg) translateY(-3px) scale(1.07)`; });
    host.addEventListener('pointerleave',()=>{ el.style.transform=''; }); });
}
function achBurst(el){
  const cols=['#ffd23f','#ff6b6b','#4dabf7','#51cf66','#cc5de8','#fff'];
  for(let i=0;i<22;i++){ const c=document.createElement('i'); c.className='ach-cf';
    const a=Math.random()*Math.PI*2, r=46+Math.random()*52;
    c.style.cssText=`--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r-20).toFixed(0)}px;--r:${(Math.random()*540-270).toFixed(0)}deg;background:${cols[i%cols.length]};animation-delay:${(Math.random()*.15).toFixed(2)}s`;
    el.appendChild(c); setTimeout(()=>c.remove(),1700); }
}
let achIO=null;
function achWire(){
  achTilt(document);
  const pend=[...document.querySelectorAll('.ach.pend')]; if(!pend.length) return;
  const go=(el,i)=>setTimeout(()=>{ el.classList.remove('pend'); el.classList.add('new'); if(!achRM()) achBurst(el.querySelector('.ach-sh'));
    if(i===0) toast(`🏆 ${T('achNew')} ${el.querySelector('.ach-t').textContent}`); },250+i*420);
  if(!('IntersectionObserver' in window)){ pend.forEach(go); return; }
  if(achIO) achIO.disconnect();
  let k=0; achIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ achIO.unobserve(e.target); go(e.target,k++); } }),{threshold:.6});
  pend.forEach(el=>achIO.observe(el));
}

/* ---------- для ленты событий: новые уровни по играм ---------- */
window.achFeed=function(){
  const out=[];
  for(const p of Object.values(S.players)){ if(!(p.logAll||[]).length) continue;
    for(const e of achOf(p).ev){ const d=ACH_BY[e.id];
      if(d.lv?e.level<2:!d.feed) continue;
      out.push({g:e.g,pid:p.id,id:e.id,level:e.level,w:d.lv?(e.level>=4?1.5:e.level===3?3.5:7):(d.tier>=4?1.5:6),
        txt:achMini(e.id,e.level)+T('achFd')(esc(pname(p)),esc(achL(d.t)),d.lv?achLvName(e.level):'')}); } }
  return out;
};
window.achBlock=achBlock; window.achGallery=achGallery;
/* ---------- главные достижения — в шапке профиля (15.12.2026) ---------- */
window.achTop=function(p){
  if(!p||!(p.logAll||[]).length) return '';
  const A=achOf(p), L=ACH_DEFS.map(d=>({d,x:A.st[d.id],t:achTier(d,A.st[d.id])})).filter(o=>o.t);
  if(!L.length) return '';
  const score=o=>o.t*10+(o.d.lv?0:3)+(o.d.id==='fence'?25:0)+(o.d.id==='cycle'?20:0); // «Через забор» и «Сайкл» — всегда первыми
  const top=L.sort((a,b)=>score(b)-score(a)).slice(0,5);
  setTimeout(()=>achTilt(document),0);
  return `<div class="ach-top"><span class="ach-top-l">★ ${T('achTopT')}</span><div class="ach-top-r">${top.map((o,i)=>`<button type="button" class="ach-tp t${o.t}${o.d.id==='fence'?' ow':''}" style="--i:${i}" onclick="achOpen('${p.id}','${o.d.id}')" title="${esc(achL(o.d.t))}">
    <span class="ach-sh">${achSvg(o.d.g,o.t,o.d.lv?o.x.level:0)}</span><span class="ach-tp-t"><b>${esc(achL(o.d.t))}</b><i>${o.d.lv?achLvName(o.x.level):(o.x.count>1?'×'+o.x.count:achLvName(o.t))}</i></span></button>`).join('')}
    ${L.length>top.length?`<a class="ach-more" href="javascript:void 0" onclick="const g=document.querySelector('.ach-grid');g&&g.scrollIntoView({behavior:'smooth',block:'center'})">+${L.length-top.length}</a>`:''}</div></div>`;
};
;
/* ==== rules.js ==== */
// Softball Baku — страница «Правила»: основы софтбола, позиции, термины статистики, как считается рейтинг.
'use strict';
const RULES={
 ru:{title:'Правила софтбола',sub:'Коротко и понятно: для новичков и для тех, кто хочет разобраться в статистике.',
  sec:[
   ['Коротко об игре',`<p>Две команды по очереди нападают и защищаются. Нападающая команда бьёт по мячу и бежит по базам против часовой стрелки: <b>1-я → 2-я → 3-я → дом</b>. Каждый игрок, добежавший до дома, приносит команде <b>ран</b> (очко).</p>
    <p>Защита старается сделать <b>три аута</b>, после этого команды меняются. Когда обе команды отбили, заканчивается <b>иннинг</b>. Побеждает тот, кто набрал больше ранов.</p>`],
   ['Отбивание',`<ul><li><b>Страйк</b>: питчер подаёт мяч по дуге, и мяч упал на пластину (если бэттер не отбил) или бэттер промахнулся. 3 страйка — <b>страйк-аут</b>.</li>
    <li><b>Бол</b>: мяч упал мимо пластины, и бэттер не бил. 4 бола — бэттер идёт на 1-ю базу (<b>BB</b>).</li>
    <li><b>Фол</b>: мяч улетел за линии поля. Считается страйком, но третьим страйком быть не может.</li>
    <li><b>Хит</b>: удар, после которого бэттер сам добежал до базы. Сингл, дабл, трипл, а <b>хоум-ран</b> — когда он обежал все базы.</li></ul>`],
   ['Как делают аут',`<ul><li><b>Страйк-аут</b>: три страйка.</li><li><b>Флай-аут</b>: защитник поймал мяч с лёту.</li>
    <li><b>Форс-аут</b>: бегун обязан бежать на следующую базу, а мяч оказался там раньше.</li><li><b>Тэг-аут</b>: бегуна коснулись мячом, когда он не на базе.</li></ul>
    <p>Если флай поймали, бегун должен сначала вернуться на свою базу и только потом бежать дальше.</p>`],
   ['Наши правила',`<p class="muted">Количество иннингов, счёт на подаче, правило досрочного окончания при большом разрыве — этот раздел заполним вместе с организаторами.</p>`]
  ]},
 az:{title:'Softbol qaydaları',sub:'Qısa və aydın: yeni başlayanlar və statistikanı anlamaq istəyənlər üçün.',
  sec:[
   ['Oyun haqqında qısaca',`<p>İki komanda növbə ilə hücum və müdafiə edir. Hücum edən komanda topu vurur və bazalar üzrə saat əqrəbinin əksinə qaçır: <b>1-ci → 2-ci → 3-cü → ev</b>. Evə çatan hər oyunçu komandaya <b>ran</b> (xal) qazandırır.</p>
    <p>Müdafiə <b>üç aut</b> etməyə çalışır, bundan sonra komandalar yerlərini dəyişir. Hər iki komanda vurduqdan sonra <b>inninq</b> bitir. Daha çox ran toplayan qalib gəlir.</p>`],
   ['Vuruş',`<ul><li><b>Strayk</b>: pitçer topu qövslə atır və top lövhənin üstünə düşdü (vuruşçu vurmadısa) və ya vuran yayındı. 3 strayk — <b>strayk-aut</b>.</li>
    <li><b>Bol</b>: top lövhədən kənara düşdü və vuruşçu vurmadı. 4 bol — vuran 1-ci bazaya gedir (<b>BB</b>).</li>
    <li><b>Faul</b>: top meydanın xətlərindən kənara uçdu. Strayk sayılır, amma üçüncü strayk ola bilməz.</li>
    <li><b>Hit</b>: vurandan sonra oyunçu özü bazaya çatır. Sinql, dabl, tripl, <b>homeran</b> isə bütün bazaları dolananda.</li></ul>`],
   ['Aut necə edilir',`<ul><li><b>Strayk-aut</b>: üç strayk.</li><li><b>Flay-aut</b>: müdafiəçi topu havada tutdu.</li>
    <li><b>Fors-aut</b>: qaçan növbəti bazaya qaçmalıdır, top isə ora daha tez çatdı.</li><li><b>Teq-aut</b>: qaçana baza üzərində olmayanda topla toxundular.</li></ul>
    <p>Flay tutulubsa, qaçan əvvəlcə öz bazasına qayıtmalı, sonra irəli qaça bilər.</p>`],
   ['Bizim qaydalar',`<p class="muted">İnninqlərin sayı, atışda hesab, böyük fərqdə oyunun vaxtından əvvəl bitməsi — bu bölməni təşkilatçılarla birlikdə dolduracağıq.</p>`]
  ]},
 en:{title:'Softball rules',sub:'Short and clear: for newcomers and for anyone who wants to understand the stats.',
  sec:[
   ['The game in brief',`<p>Two teams take turns batting and fielding. The batting team hits the ball and runs the bases counter-clockwise: <b>1st → 2nd → 3rd → home</b>. Every player who reaches home scores a <b>run</b>.</p>
    <p>The fielding team tries to make <b>three outs</b>, then the teams switch. When both teams have batted, the <b>inning</b> is over. The team with more runs wins.</p>`],
   ['Batting',`<ul><li><b>Strike</b>: the pitch is thrown in an arc and lands on the plate (if the batter doesn't hit it), or the batter swings and misses. 3 strikes — <b>strikeout</b>.</li>
    <li><b>Ball</b>: the pitch lands off the plate and the batter doesn't swing. 4 balls — the batter walks to first base (<b>walk</b>).</li>
    <li><b>Foul</b>: the ball goes outside the foul lines. It counts as a strike, but can't be the third one.</li>
    <li><b>Hit</b>: the batter reaches base on his own. Single, double, triple — and a <b>home run</b> when he rounds all the bases.</li></ul>`],
   ['How outs are made',`<ul><li><b>Strikeout</b>: three strikes.</li><li><b>Fly out</b>: a fielder catches the ball in the air.</li>
    <li><b>Force out</b>: the runner has to advance, and the ball gets to the base first.</li><li><b>Tag out</b>: the runner is touched with the ball while off a base.</li></ul>
    <p>After a caught fly ball, runners must go back to their base before advancing.</p>`],
   ['Our house rules',`<p class="muted">Number of innings, pitch count, mercy rule for big leads — we'll fill this in together with the organizers.</p>`]
  ]}
};
const GLOSS={
 ru:{t:'Термины статистики',items:[['AB','выходы на биту без BB'],['H','хиты'],['1B / 2B / 3B','сингл / дабл / трипл'],['HR','хоум-раны'],['BB','4 бола — бэттер проходит на 1-ю базу'],['K','страйк-ауты'],['R','раны — сколько раз игрок дошёл до дома'],['RBI','раны, принесённые ударом этого игрока'],['ROE','попал на базу по ошибке защиты'],['AVG','H ÷ AB — доля хитов'],['OBP','(H + BB + ROE) ÷ (AB + BB + ROE + SAC) — как часто попадает на базу; ROE — попал на базу из-за ошибки защиты'],['SAC','сакрифайс (жертвенный удар): бьющий выбыл, но продвинул бегуна; в AB не входит, RBI засчитывается'],['SLG','базы за удары ÷ AB — сила ударов'],['OPS','OBP + SLG — общий показатель бэттера'],['PO','ауты, сделанные в защите'],['A','передачи, после которых сделан аут'],['E','ошибки в защите']]},
 az:{t:'Statistika terminləri',items:[['AB','BB olmadan vuruşa çıxışlar'],['H','hitlər'],['1B / 2B / 3B','sinql / dabl / tripl'],['HR','homeranlar'],['BB','4 bol — vuran 1-ci bazaya keçir'],['K','strayk-autlar'],['R','ranlar — oyunçu neçə dəfə evə çatıb'],['RBI','bu oyunçunun vuruşu ilə gələn ranlar'],['ROE','müdafiə səhvi ilə bazaya çıxdı'],['AVG','H ÷ AB — hit payı'],['OBP','(H + BB + ROE) ÷ (AB + BB + ROE + SAC) — bazaya nə qədər tez-tez çıxır; ROE — müdafiənin səhvi ilə bazaya çıxış'],['SAC','sakrifays: vuran aut olur, amma qaçışçını irəlilədir; AB-yə daxil deyil, RBI sayılır'],['SLG','vuruşlarla qazanılan bazalar ÷ AB — vuruş gücü'],['OPS','OBP + SLG — vuranın ümumi göstəricisi'],['PO','müdafiədə edilən autlar'],['A','autla nəticələnən ötürmələr'],['E','müdafiədə səhvlər']]},
 en:{t:'Stat glossary',items:[['AB','at-bats, not counting walks'],['H','hits'],['1B / 2B / 3B','single / double / triple'],['HR','home runs'],['BB','walks'],['K','strikeouts'],['R','runs — times the player crossed home'],['RBI','runs driven in by this player\'s hit'],['ROE','reached base on a fielding error'],['AVG','H ÷ AB — share of hits'],['OBP','(H + BB + ROE) ÷ (AB + BB + ROE + SAC) — how often he gets on base; ROE — reached on a fielding error'],['SAC','sacrifice: the batter is out but advances a runner; not an at-bat, RBI counts'],['SLG','total bases ÷ AB — hitting power'],['OPS','OBP + SLG — overall hitting'],['PO','putouts on defense'],['A','assists — throws that led to an out'],['E','fielding errors']]}
};
const RT_TXT={
 ru:{t:'Как считается рейтинг',intro:b=>`Каждый игрок начинает игру с <b>${b.toFixed(1)}</b>. Дальше за каждое действие добавляются или снимаются баллы. Итог за игру — от 3 до 10, рейтинг сезона — среднее по играм.`,
   bat:'Бита',def:'Защита',win:'Победа команды',
   n:{'1B':'Сингл','2B':'Дабл','3B':'Трипл',HR:'Хоум-ран',BB:'BB',ROE:'Попал на базу по ошибке защиты',FC:'Выбор полевого (FC)',SAC:'Жертвенный удар (SAC), RBI — отдельно',R:'Ран',RBI:'RBI',OUT:'Аут при выходе на биту (по земле, флай…)',K:'Страйк-аут',BRE:'Явная ошибка бегуна на базах (побежал на занятую базу и т. п.)',FPO:'Сам сделал аут (флай или сам на базе)',A:'Передача на аут',A2:'Передача на аут',RA:'Передача на аут, мяч получил от партнёра',HA:'Помог: первым обработал мяч и отдал партнёру (в т.ч. филдер)',RPO:'Принял бросок на аут',KPO:'Кэтчер принял третий страйк',PBB:'BB отбивающему, пока подавал (питчер)',PK:'Страйк-аут на подаче (питчер)',E:'Ошибка (отдала 1 базу)',EP:'Ошибка',EX:'ошибка на 2 базы — ×1.25, на 3+ — ×1.5; цена зависит от позиции: ≈1.4 средних розыгрыша этой позиции',E2:'Ошибка (2 базы)',E3:'Ошибка (3+ базы)',OFPO:'Филдер (LF/CF/RF): флай-аут, базы пусты или бегун на 1-й',OFF2:'Филдер: флай-аут, бегун на 2-й базе',OFF3:'Филдер: флай-аут, бегун на 3-й базе',OFA:'Филдер: передача на аут',OFPOS:'Филдер: бонус за позицию (за игру)',CPOS:'Кэтчер: бонус за позицию (за игру)',PFO:'Питчер: флай-аут после его подачи',PGO:'Питчер: граунд-аут после его подачи',TUP:'Питчер: каждый отбивающий меньше 6 в иннинге (темп)',TDN:'Питчер: каждый отбивающий больше 6 в иннинге (до −0.3 за иннинг)',HPO:'Кэтчер: поймал бросок и выбил бегуна на доме',WIN:'Бонус за победу'}},
 az:{t:'Reytinq necə hesablanır',intro:b=>`Hər oyunçu oyuna <b>${b.toFixed(1)}</b> ilə başlayır. Sonra hər hərəkət üçün bal əlavə olunur və ya çıxılır. Oyunun nəticəsi 3-dən 10-a qədər, mövsüm reytinqi — oyunlar üzrə ortalama.`,
   bat:'Vuruş',def:'Müdafiə',win:'Komandanın qələbəsi',
   n:{'1B':'Sinql','2B':'Dabl','3B':'Tripl',HR:'Homeran',BB:'BB',ROE:'Müdafiə səhvi ilə bazaya çıxdı',FC:'Müdafiəçinin seçimi (FC)',SAC:'Qurban vuruşu (SAC), RBI ayrıca',R:'Ran',RBI:'RBI',OUT:'Vuruşda aut',K:'Strayk-aut',BRE:'Bazalarda aşkar qaçış səhvi (dolu bazaya qaçdı və s.)',FPO:'Özü aut etdi (flay və ya özü bazada)',A:'Auta ötürmə',A2:'Auta ötürmə',RA:'Auta ötürmə, topu yoldaşdan aldı',HA:'Kömək etdi: topu ilk işlədi və yoldaşa verdi (autfilder də)',RPO:'Auta atışı qəbul etdi',KPO:'Ketçer üçüncü straykı tutdu',PBB:'Atıcı olarkən vuruşçuya BB',PK:'Atışda strayk-aut (pitçer)',E:'Səhv (1 baza)',EP:'Səhv',EX:'2 baza verən səhv — ×1.25, 3+ — ×1.5; qiymət mövqedən asılıdır: bu mövqenin ≈1.4 orta oyunu',E2:'Səhv (2 baza)',E3:'Səhv (3+ baza)',OFPO:'Autfilder (LF/CF/RF): flay-aut, bazalar boş və ya qaçış 1-ci bazada',OFF2:'Autfilder: flay-aut, qaçış 2-ci bazada',OFF3:'Autfilder: flay-aut, qaçış 3-cü bazada',OFA:'Autfilder: auta ötürmə',OFPOS:'Autfilder: mövqe bonusu (oyun başına)',CPOS:'Ketçer: mövqe bonusu (oyun başına)',PFO:'Pitçer: atışından sonra flay-aut',PGO:'Pitçer: atışından sonra qraund-aut',TUP:'Pitçer: inninqdə 6-dan az hər vuruşçu (temp)',TDN:'Pitçer: inninqdə 6-dan artıq hər vuruşçu (inninqə −0.3-ə qədər)',HPO:'Ketçer: atışı tutdu və qaçışı evdə aut etdi',WIN:'Qələbə bonusu'}},
 en:{t:'How the rating works',intro:b=>`Every player starts a game at <b>${b.toFixed(1)}</b>. Points are then added or taken away for each action. A game score is 3 to 10; the season rating is the average across games.`,
   bat:'Batting',def:'Defense',win:'Team win',
   n:{'1B':'Single','2B':'Double','3B':'Triple',HR:'Home run',BB:'Walk',ROE:'Reached on error',FC:'Fielder\'s choice (FC)',SAC:'Sacrifice (SAC), RBI counted separately',R:'Run',RBI:'RBI',OUT:'Out while batting (groundout, flyout…)',K:'Strikeout',BRE:'Obvious baserunning blunder (ran to an occupied base, etc.)',FPO:'Made the out himself (fly or unassisted)',A:'Assist',A2:'Assist',RA:'Assist, got the ball from a teammate',HA:'Helped: fielded first and passed to a teammate (outfielders too)',RPO:'Took a throw for an out',KPO:'Catcher caught strike three',PBB:'Walk allowed while pitching',PK:'Strikeout while pitching',E:'Error (1 base given)',EP:'Error',EX:'error giving 2 bases — ×1.25, 3+ — ×1.5; price depends on the position: ≈1.4 average plays at that position',E2:'Error (2 bases)',E3:'Error (3+ bases)',OFPO:'Outfielder (LF/CF/RF): flyout, bases empty or runner on 1st',OFF2:'Outfielder: flyout, runner on 2nd',OFF3:'Outfielder: flyout, runner on 3rd',OFA:'Outfielder: assist',OFPOS:'Outfielder: position bonus (per game)',CPOS:'Catcher: position bonus (per game)',PFO:'Pitcher: flyout off his pitch',PGO:'Pitcher: groundout off his pitch',TUP:'Pitcher: each batter under 6 in an inning (tempo)',TDN:'Pitcher: each batter over 6 in an inning (down to −0.3 per inning)',HPO:'Catcher: caught the throw and got the runner out at home',WIN:'Win bonus'}}
};
function fieldSVG(){
  // схема для 10 игроков в защите: четыре аутфилдера
  const FXY={LF:[14,27],LCF:[35,13],RCF:[65,13],RF:[86,27],SS:[34,44],'2B':[66,44],P:[50,62],'3B':[20,63],'1B':[80,63],C:[50,90]};
  let s=`<svg viewBox="0 0 100 100" class="field"><path d="M50 96 L4 50 A64 64 0 0 1 96 50 Z" fill="#CFE8D6" stroke="#7FB894" stroke-width=".6"/>
    <path d="M50 92 L24 66 L50 40 L76 66 Z" fill="#E6D3BC"/><path d="M50 86 L30 66 L50 46 L70 66 Z" fill="#DCEFE2"/>`;
  for(const [x,y] of [[76,66],[50,40],[24,66]]) s+=`<rect x="${x-1.6}" y="${y-1.6}" width="3.2" height="3.2" transform="rotate(45 ${x} ${y})" fill="#FFFFFF" stroke="#8A99B0" stroke-width=".3"/>`;
  s+=`<path d="M48.2 91 h3.6 v1.6 l-1.8 1.6 l-1.8 -1.6 z" fill="#1F5FBF"/>`;
  // дорожка бега (рисуется во время анимации) — дом → 1B → 2B → 3B → дом
  s+=`<path class="fa-trail" d="M50 92 L76 66 L50 40 L24 66 Z" fill="none" stroke="#F5A524" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="147.1" stroke-dashoffset="147.1"/>`;
  s+=`<g class="fa-bases">${[[76,66],[50,40],[24,66]].map(([x,y],i)=>`<rect data-b="${i}" x="${x-1.6}" y="${y-1.6}" width="3.2" height="3.2" transform="rotate(45 ${x} ${y})" fill="#FFFFFF" stroke="#8A99B0" stroke-width=".3"/>`).join('')}</g>`;
  for(const [p,[x,y]] of Object.entries(FXY)) s+=`<g><circle cx="${x}" cy="${y}" r="4.6" fill="#FFFFFF" stroke="#1F5FBF" stroke-width=".7"/><text x="${x}" y="${y+1.3}" font-size="3.6" font-weight="800" fill="#10233F" text-anchor="middle">${p}</text></g>`;
  // бэттер-бегун, мяч с тенью, вспышка удара, «+1»
  s+=`<ellipse class="fa-shadow" cx="50" cy="62" rx="1.3" ry=".6" fill="rgba(0,0,0,.25)" opacity="0"/>
    <g class="fa-hit" opacity="0"><circle cx="50" cy="88" r="4" fill="none" stroke="#F5A524" stroke-width=".8"/></g>
    <g class="fa-run"><circle r="3.4" fill="#F5A524" stroke="#FFFFFF" stroke-width=".9"/><text y="1.2" font-size="3.2" font-weight="900" fill="#10233F" text-anchor="middle">B</text></g>
    <circle class="fa-ball" cx="50" cy="62" r="1.3" fill="#FFFFFF" stroke="#C0392B" stroke-width=".35"/>
    <text class="fa-plus" x="50" y="84" font-size="7" font-weight="900" fill="#1E9E5A" text-anchor="middle" opacity="0">+1</text>`;
  return s+'</svg>';
}
// анимация розыгрыша для новичков: подача → удар → бег по базам → ран (25.11.2026)
const FA_TXT={
  ru:{s:['Подача','Удар','Бег','Ран'],c:['Питчер подаёт мяч бэттеру','Удар! Мяч летит далеко, бэттер бросает биту и бежит','Бег по базам против часовой стрелки','Ран! Бегун коснулся дома — команде +1 очко'],b:['1-я база','2-я база','3-я база','Дом'],r:'Бегун (B) должен коснуться каждой базы по порядку'},
  az:{s:['Atış','Vuruş','Qaçış','Ran'],c:['Pitçer topu vuruşçuya atır','Vuruş! Top uzağa uçur, vuruşçu bitanı atıb qaçır','Bazalar üzrə saat əqrəbinin əksinə qaçış','Ran! Qaçışçı evə toxundu — komandaya +1 xal'],b:['1-ci baza','2-ci baza','3-cü baza','Ev'],r:'Qaçışçı (B) hər bazaya ardıcıllıqla toxunmalıdır'},
  en:{s:['Pitch','Hit','Run','Score'],c:['The pitcher throws the ball to the batter','Hit! The ball flies far, the batter drops the bat and runs','Running the bases counter-clockwise','Run scored! The runner touched home — +1 for the team'],b:['1st base','2nd base','3rd base','Home'],r:'The runner (B) must touch every base in order'}
};
function faBlock(){
  const L=FA_TXT[LANG]||FA_TXT.en;
  return `<div class="fa-box"><div class="fa-steps">${L.s.map((x,i)=>`<span data-s="${i}"><i>${i+1}</i>${x}</span>`).join('')}</div><div class="fa-cap">${L.c[0]}</div><div class="fa-note">${L.r}</div></div>`;
}
function fieldAnim(){
  const svg=document.querySelector('.field-card svg.field'), box=document.querySelector('.field-card .fa-box'); if(!svg||!box) return;
  if(window._faRaf) cancelAnimationFrame(window._faRaf);
  const L=FA_TXT[LANG]||FA_TXT.en, q=c=>svg.querySelector(c);
  const ball=q('.fa-ball'), sh=q('.fa-shadow'), run=q('.fa-run'), trail=q('.fa-trail'), hit=q('.fa-hit'), plus=q('.fa-plus'), bases=[...svg.querySelectorAll('.fa-bases rect')];
  const cap=box.querySelector('.fa-cap'), steps=[...box.querySelectorAll('.fa-steps span')];
  const P=[54.5,60.5], H=[50,92], BOX=[43.5,93], B=[[76,66],[50,40],[24,66],[50,92]], FAR=[31,0];
  const lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k], cl=k=>Math.max(0,Math.min(1,k)), ez=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const D=11.5, LEG=1.5, RUN0=2.0, LEN=147.1;
  let lastCap=-1, lastTxt='';
  const at=(el,[x,y])=>el.setAttribute('transform',`translate(${x} ${y})`);
  function frame(t){
    // мяч: пауза у питчера → подача → удар и полёт за поле
    let bp=P, br=1.3, bo=1, shp=null;
    if(t<0.7){ bp=P; }
    else if(t<1.5){ bp=lerp(P,[50,88],ez(cl((t-0.7)/0.8))); }
    else if(t<3.2){ const k=cl((t-1.5)/1.7); shp=lerp([50,88],FAR,k); bp=[shp[0],shp[1]-Math.sin(Math.PI*k)*9]; br=1.3+Math.sin(Math.PI*k)*1.4; bo=k>.85?(1-k)/.15:1; }
    else bo=0;
    ball.setAttribute('cx',bp[0]); ball.setAttribute('cy',bp[1]); ball.setAttribute('r',br); ball.setAttribute('opacity',bo);
    sh.setAttribute('opacity',shp?0.8*bo:0); if(shp){ sh.setAttribute('cx',shp[0]); sh.setAttribute('cy',shp[1]); }
    // вспышка удара
    const hk=cl((t-1.5)/0.5); hit.setAttribute('opacity',t>=1.5&&t<2?1-hk:0); hit.firstElementChild.setAttribute('r',3+hk*6);
    // бегун по квадрату
    let rp=BOX, dist=0, reached=-1;
    if(t>=RUN0){
      const u=(t-RUN0)/LEG, leg=Math.min(3,Math.floor(u)), k=u>=4?1:ez(u-leg), from=leg===0?BOX:B[leg-1];
      if(u>=4){ rp=H; dist=LEN; reached=3; } else { rp=lerp(from,B[leg],k); dist=36.77*(leg+k); reached=leg-1; }
    }
    at(run,rp); trail.setAttribute('stroke-dashoffset',LEN-dist);
    bases.forEach((r,i)=>{ const on=reached>=i; r.setAttribute('fill',on?'#F5A524':'#FFFFFF'); r.setAttribute('stroke',on?'#C77F0A':'#8A99B0'); });
    // «+1» над домом
    const pk=cl((t-(RUN0+4*LEG))/1.6); plus.setAttribute('opacity',t>=RUN0+4*LEG?(pk<.75?1:(1-pk)/.25):0); plus.setAttribute('y',84-pk*8);
    // подписи
    const sIdx=t<1.5?0:t<RUN0+0.6?1:t<RUN0+4*LEG?2:3;
    let txt=L.c[sIdx]; if(sIdx===2){ const leg=Math.min(3,Math.floor((t-RUN0)/LEG)); txt+=`: <b>${L.b.map((x,i)=>i===leg?`<u>${x}</u>`:x).join(' → ')}</b>`; }
    if(sIdx!==lastCap){ steps.forEach((e,i)=>e.classList.toggle('on',i===sIdx)); steps.forEach((e,i)=>e.classList.toggle('done',i<sIdx)); lastCap=sIdx; }
    if(txt!==lastTxt){ cap.innerHTML=txt; lastTxt=txt; }
  }
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){ frame(RUN0+4*LEG+0.3); return; }
  let t0=null, vis=true;
  if('IntersectionObserver' in window){ const io=new IntersectionObserver(es=>{ vis=es[0].isIntersecting; }); io.observe(svg); }
  const tick=now=>{
    if(!svg.isConnected){ window._faRaf=null; return; }
    if(t0===null) t0=now;
    if(vis) frame(((now-t0)/1000)%D);
    window._faRaf=requestAnimationFrame(tick);
  };
  window._faRaf=requestAnimationFrame(tick);
}
// пример (без имени и фото): цифры лучшего игрока периода — общий рейтинг и разбивка «нападение / защита»
function rateExample(){
  if(typeof rsplit!=='function'||!S.players) return '';
  const P=Object.values(S.players).filter(p=>p.t&&p.t.G&&p.t.RAT!=null&&p.t.OFF!=null).sort((a,b)=>b.t.RAT-a.t.RAT)[0];
  if(!P) return '';
  const t=P.t, B=typeof BASE!=='undefined'?BASE:6, sum=Math.round((B+t.OFF+t.DEF)*10)/10;
  const L={ru:{h:'Пример',tot:'Общий рейтинг',sub:'так он выглядит в профиле игрока',eq:'старт',o:'нападение',d:'защита'},
           az:{h:'Nümunə',tot:'Ümumi reytinq',sub:'oyunçu profilində belə görünür',eq:'başlanğıc',o:'hücum',d:'müdafiə'},
           en:{h:'Example',tot:'Overall rating',sub:'this is how it looks in a player profile',eq:'start',o:'offense',d:'defense'}}[LANG]||{};
  const n=v=>`${v>=0?'+':'−'}${Math.abs(Math.round(v*100)/100).toFixed(2)}`;
  const eq=Math.abs(sum-t.RAT)<0.06?`<div class="rx-eq"><b>${B.toFixed(1)}</b> ${L.eq} <span class="${t.OFF>=0?'pos':'neg'}">${n(t.OFF)}</span> ${L.o} <span class="${t.DEF>=0?'pos':'neg'}">${n(t.DEF)}</span> ${L.d} = ${rt(t.RAT)}</div>`:'';
  return `<div class="rx"><h4>${L.h}</h4><div class="rx-p"><span><b>${L.tot}</b><small>${L.sub}</small></span>${rt(t.RAT,'lg')}</div>${rsplit(t)}${eq}</div>`;
}
window.rulesPage=function(){
  const R=RULES[LANG]||RULES.en, G=GLOSS[LANG]||GLOSS.en, X=RT_TXT[LANG]||RT_TXT.en;
  const NUM={P:1,C:2,'1B':3,'2B':4,'3B':5,SS:6,LF:7,LCF:8,RCF:9,RF:10};
  let h=`<div class="pagehead"><span class="eyebrow">${S.league}</span><h1>${R.title}</h1><p class="muted">${R.sub}</p></div>`;
  h+=`<div class="rules-top"><div class="card rule">${'<h3>'+R.sec[0][0]+'</h3>'+R.sec[0][1]}</div>
     <div class="card rule field-card"><div class="fa-wrap">${fieldSVG()}${faBlock()}</div><div class="poslist">${Object.entries(NUM).map(([p,n])=>`<div><b>${p}</b><span>${POS_NAMES[LANG][p]}</span><i>${n}</i></div>`).join('')}</div></div></div>`;
  h+=`<div class="rules-grid">${R.sec.slice(1,3).map(([t,b])=>`<div class="card rule"><h3>${t}</h3>${b}</div>`).join('')}</div>`;
  // рейтинг — веса берутся прямо из формулы в app.js
  const fmt=v=>(v>0?'+':v<0?'−':'±')+Math.abs(v).toFixed(2).replace(/0$/,'');
  const bat=['1B','2B','3B','HR','BB','ROE','FC','SAC','R','RBI','OUT','K','BRE'], def=['FPO','A','RA','HA','OFPO','OFF2','OFF3','OFA','OFPOS','CPOS','HPO','RPO','PK','TUP','TDN','PBB'];
  const errRows=()=>{ const ps=['SS','3B','2B','1B','P','OF','C'];
    return ps.map(p=>{const v=-(typeof errUnit==='function'?errUnit(p==='OF'?'LF':p):0.2);return `<div class="w-row"><span>${X.n.EP} · ${p}</span><b class="neg">${fmt(v)}</b></div>`}).join('')+`<div class="w-row muted small"><span>${X.n.EX}</span></div>`; };
  const row=k=>(k in W)?`<div class="w-row"><span>${X.n[k]}</span><b class="${W[k]>0?'pos':W[k]<0?'neg':''}">${fmt(W[k])}</b></div>`:'';
  h+=`<div class="section-title"><h2 data-ic="chart">${X.t}</h2></div><div class="card rule"><p>${X.intro(typeof BASE!=='undefined'?BASE:6)}</p>
     <div class="w-cols"><div><h4>${X.bat}</h4>${bat.map(row).join('')}</div><div><h4>${X.def}</h4>${def.map(row).join('')}${errRows()}</div><div>${'WIN' in W?`<h4>${X.win}</h4>${row('WIN')}`:''}
     <div class="r-scale">${[['low','< 5'],['avg','5–5.9'],['mid','6–6.9'],['good','7–7.9'],['great','8–8.9'],['elite','9–10']].map(([c,l])=>`<span style="background:${RCOL[c]}">${l}</span>`).join('')}</div>${rateExample()}</div></div></div>`;
  h+=`<div class="section-title"><h2 data-ic="book">${G.t}</h2></div><div class="card gloss">${G.items.map(([k,v])=>`<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>`;
  h+=`<div class="section-title"><h2 data-ic="shield">${R.sec[3][0]}</h2></div><div class="card rule">${R.sec[3][1]}</div>`;
  app().innerHTML=h;
  fieldAnim(); if(window.rulesViz) rulesViz();
};
;
/* ==== rulesviz.js ==== */
/* Мини-анимации к правилам (25.11.2026): страйк, бол, фол, хит, страйк-аут, флай-аут, форс-аут, тэг-аут, возврат на базу после флая.
   Одна петля requestAnimationFrame на все сценки; невидимые сценки не обновляются. */
(function(){
const lerp=(a,b,k)=>a+(b-a)*k, cl=k=>Math.max(0,Math.min(1,k)), ez=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const BALL=(c='rv-b')=>`<g class="${c}"><circle r="3" fill="#fff" stroke="#C0392B" stroke-width=".8"/></g>`;
const RING=c=>`<circle class="${c}" r="3" fill="none" stroke-width="1.4" opacity="0"/>`;
const STAMP=(c,txt,x,y,col)=>`<g class="${c}" opacity="0" transform="translate(${x} ${y})"><rect x="${-txt.length*3.4-4}" y="-7" width="${txt.length*6.8+8}" height="13" rx="3" fill="${col}"/><text y="3.3" font-size="9" font-weight="900" fill="#fff" text-anchor="middle" letter-spacing=".5">${txt}</text></g>`;
const DOTS=(lbl,n,x0,y)=>`<text x="${x0-9}" y="${y+3}" font-size="8" font-weight="800" class="rv-tx">${lbl}</text>`+Array.from({length:n},(_,i)=>`<circle class="rv-d" cx="${x0+i*9}" cy="${y}" r="3"/>`).join('');
const RUN=c=>`<g class="${c}"><circle r="3.6" fill="#F5A524" stroke="#fff" stroke-width=".9"/></g>`;
const FLD=c=>`<g class="${c}"><circle r="3.8" fill="#1F5FBF" stroke="#fff" stroke-width=".9"/></g>`;
const SH=`<ellipse class="rv-sh" rx="2.6" ry="1" fill="rgba(0,0,0,.25)" opacity="0"/>`;
const FLDS=`<g transform="translate(84 41)"><circle r="3.8" fill="#1F5FBF" stroke="#fff" stroke-width=".9"/><text y="1.3" font-size="3.6" font-weight="900" fill="#fff" text-anchor="middle">P</text></g>`;
const BASE=(x,y)=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" transform="rotate(45 ${x} ${y})" fill="#fff" stroke="#8A99B0" stroke-width=".6"/>`;
const DIAM=`<path d="M46 60 L4 18 M46 60 L88 18" class="rv-ln"/><path d="M46 60 L4 18 A60 60 0 0 1 88 18 Z" class="rv-fair"/>
  <path d="M46 58 L62 42 L46 26 L30 42 Z" fill="none" class="rv-ln"/>${BASE(62,42)}${BASE(46,26)}${BASE(30,42)}`;
// слоупитч, вид сбоку: питчер справа, мяч по высокой дуге, пластина на земле (упал на пластину — страйк, мимо — бол)
const ZONE=`<path d="M4 46 H88" class="rv-ln"/><rect class="rv-zf" x="33" y="42" width="22" height="7" rx="2" opacity="0"/><rect x="36" y="44.6" width="16" height="2.8" rx="1" class="rv-plate"/>${FLDS}<g transform="translate(29 41)" opacity=".9"><circle r="3.8" fill="#F5A524" stroke="#fff" stroke-width=".9"/><text y="1.3" font-size="3.6" font-weight="900" fill="#10233F" text-anchor="middle">B</text></g>${SH}`;
const pos=(el,x,y,s=1)=>el&&el.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})`);
const op=(el,o)=>el&&el.setAttribute('opacity',Math.max(0,Math.min(1,o)).toFixed(3));
function ring(el,t,t0,x,y,col){ if(!el) return; const k=(t-t0)/.6; if(k<0||k>1){op(el,0);return;} el.setAttribute('cx',x);el.setAttribute('cy',y);el.setAttribute('r',3+k*8);el.setAttribute('stroke',col);op(el,1-k); }
function stamp(el,t,t0,t1){ if(!el) return; const on=t>=t0&&t<t1; op(el,on?1:0); if(on){ const k=cl((t-t0)/.25), s=k<1?.4+.8*k-(k>.7?(k-.7)*1.2:0):1; const m=/translate\(([^)]*)\)/.exec(el.getAttribute('transform')); el.setAttribute('transform',`translate(${m?m[1]:'0 0'}) scale(${s.toFixed(3)})`); } }
function dots(q,n,ts,t){ q('.rv-d',true).forEach((d,i)=>d.classList.toggle('on',t>=ts[i])); }
// pitch: мяч летит от питчера (справа) к зоне; end — точка прихода
const PD=.8;
function pitch(b,t,t0,ex,ey,q){ const k=(t-t0)/PD, sh=q&&q('.rv-sh'); if(k<0||k>1.35){op(b,0);op(sh,0);return;} const kk=cl(k);
  pos(b,lerp(81,ex,kk),lerp(39,43,kk)-Math.sin(Math.PI*kk)*34,.9); op(b,k>1.15?(1.35-k)/.2:1);
  if(sh){ sh.setAttribute('cx',lerp(81,ex,kk)); sh.setAttribute('cy',46.5); op(sh,k>1.15?0:.6); } }
function arc(b,sh,t,t0,t1,x0,y0,x1,y1,h){ const k=(t-t0)/(t1-t0); if(k<0||k>1){op(b,0);op(sh,0);return false;} const x=lerp(x0,x1,k), y=lerp(y0,y1,k); pos(b,x,y-Math.sin(Math.PI*k)*h,1+Math.sin(Math.PI*k)*.5); op(b,1); if(sh){ sh.setAttribute('cx',x);sh.setAttribute('cy',y);op(sh,.5);} return true; }

const SC={
 strike:{D:5.4,svg:ZONE+DOTS('S',3,18,58)+BALL()+RING('rv-r')+STAMP('rv-st','K',20,16,'#D64541'),
  f(t,q){ const T=[.3,1.6,2.9], X=[44,42,46]; let hit=-1; T.forEach((t0,i)=>{ if(t>=t0&&t<t0+1.3) hit=i; }); if(hit<0){op(q('.rv-b'),0);op(q('.rv-sh'),0);} else pitch(q('.rv-b'),t,T[hit],X[hit],43,q);
    op(q('.rv-zf'),T.some(t0=>t>t0+PD&&t<t0+PD+.45)?.45:0); dots(q,3,T.map(x=>x+PD),t); const i=T.findIndex(t0=>t>=t0+PD&&t<t0+PD+.6); ring(q('.rv-r'),t,i<0?-9:T[i]+PD,i<0?0:X[i],45,'#1E9E5A'); stamp(q('.rv-st'),t,4,5.3); }},
 ball:{D:7,svg:ZONE+DOTS('B',4,18,58)+BALL()+RING('rv-r')+STAMP('rv-st','BB → 1B',30,16,'#1E9E5A'),
  f(t,q){ const T=[.3,1.5,2.7,3.9], X=[62,22,65,25]; let hit=-1; T.forEach((t0,i)=>{ if(t>=t0&&t<t0+1.2) hit=i; }); if(hit<0){op(q('.rv-b'),0);op(q('.rv-sh'),0);} else pitch(q('.rv-b'),t,T[hit],X[hit],43,q);
    op(q('.rv-zf'),0); dots(q,4,T.map(x=>x+PD),t); const i=T.findIndex(t0=>t>=t0+PD&&t<t0+PD+.6); ring(q('.rv-r'),t,i<0?-9:T[i]+PD,i<0?0:X[i],45,'#D64541'); stamp(q('.rv-st'),t,5,6.8); }},
 foul:{D:3.6,svg:DIAM+SH+BALL()+RING('rv-r')+STAMP('rv-st','FOUL',70,54,'#D64541'),
  f(t,q){ const on=arc(q('.rv-b'),q('.rv-sh'),t,.4,1.6,46,58,80,50,16); if(!on&&t>1.6) op(q('.rv-b'),0); ring(q('.rv-r'),t,1.6,80,50,'#D64541'); op(q('.rv-fair'),.9); stamp(q('.rv-st'),t,1.7,3.3); }},
 hit:{D:4.2,svg:DIAM+SH+BALL()+RING('rv-r')+RUN('rv-run')+STAMP('rv-st','HIT',78,56,'#1E9E5A'),
  f(t,q){ arc(q('.rv-b'),q('.rv-sh'),t,.4,1.5,46,58,64,10,14); if(t>1.5) op(q('.rv-b'),0); ring(q('.rv-r'),t,1.5,64,10,'#1E9E5A');
    const k=ez(cl((t-.6)/1.3)); pos(q('.rv-run'),lerp(42,62,k),lerp(58,42,k)); stamp(q('.rv-st'),t,2,4); }},
 k:{D:4.4,svg:ZONE+DOTS('S',3,18,58)+BALL()+STAMP('rv-st','OUT',22,16,'#D64541'),
  f(t,q){ const T=[.2,1.1,2.0]; let hit=-1; T.forEach((t0,i)=>{ if(t>=t0&&t<t0+.9) hit=i; }); if(hit<0){op(q('.rv-b'),0);op(q('.rv-sh'),0);} else pitch(q('.rv-b'),t,T[hit],44,43,q);
    op(q('.rv-zf'),T.some(t0=>t>t0+PD&&t<t0+PD+.3)?.45:0); dots(q,3,T.map(x=>x+PD),t); stamp(q('.rv-st'),t,2.9,4.3); }},
 fly:{D:4,svg:`<path d="M4 54 H88" class="rv-ln"/>`+SH+FLD('rv-f')+BALL()+STAMP('rv-st','OUT',26,20,'#D64541'),
  f(t,q){ const fx=lerp(58,68,ez(cl((t-.3)/1.2))); pos(q('.rv-f'),fx,50); const on=arc(q('.rv-b'),q('.rv-sh'),t,.2,1.6,8,52,68,48,40);
    if(!on){ if(t>=1.6&&t<3.6){ pos(q('.rv-b'),fx+1,47,.9); op(q('.rv-b'),1);} else op(q('.rv-b'),0); op(q('.rv-sh'),0);} stamp(q('.rv-st'),t,1.7,3.6); }},
 force:{D:4.6,svg:`<path d="M6 46 H86" class="rv-ln" stroke-dasharray="2 2"/>`+BASE(74,46)+FLD('rv-f')+RUN('rv-run')+BALL()+RING('rv-r')+STAMP('rv-st','OUT',40,16,'#D64541'),
  f(t,q){ pos(q('.rv-f'),74,38); const rk=ez(cl((t-.2)/2.4)); pos(q('.rv-run'),lerp(10,58,rk),46);
    const bk=(t-.5)/1.2; if(bk>=0&&bk<=1){ const k=ez(bk); pos(q('.rv-b'),lerp(30,74,k),lerp(8,38,k)-Math.sin(Math.PI*bk)*6); op(q('.rv-b'),1);} else if(bk>1&&t<4.3){ pos(q('.rv-b'),74,38,.9); op(q('.rv-b'),1);} else op(q('.rv-b'),0);
    ring(q('.rv-r'),t,1.7,74,42,'#D64541'); stamp(q('.rv-st'),t,1.8,4.3); }},
 tag:{D:4.6,svg:`<path d="M6 46 H86" class="rv-ln" stroke-dasharray="2 2"/>`+BASE(10,46)+BASE(82,46)+RUN('rv-run')+FLD('rv-f')+BALL()+RING('rv-r')+STAMP('rv-st','OUT',46,14,'#D64541'),
  f(t,q){ const X=tt=>lerp(10,82,cl((tt-.2)/2.2)), xc=X(1.7), rx=t<1.7?X(t):xc; pos(q('.rv-run'),rx,46);
    const fk=ez(cl((t-.3)/1.4)), fx=lerp(70,xc+5,fk), fy=lerp(18,44,fk); pos(q('.rv-f'),fx,fy); pos(q('.rv-b'),fx-3,fy-3,.8); op(q('.rv-b'),t<4.3?1:0);
    ring(q('.rv-r'),t,1.7,xc+2,44,'#D64541'); stamp(q('.rv-st'),t,1.8,4.3); }},
 tagup:{D:6.2,svg:`<path d="M6 50 H86" class="rv-ln" stroke-dasharray="2 2"/>`+BASE(12,50)+BASE(82,50)+FLD('rv-f')+SH+BALL()+RUN('rv-run')+RING('rv-r')+`<path class="rv-arr" d="M30 40 H16 m4 -3 l-4 3 l4 3" fill="none" stroke="#F5A524" stroke-width="1.6" stroke-linecap="round" opacity="0"/>`+STAMP('rv-st','OUT',62,30,'#D64541')+STAMP('rv-st2','SAFE',58,30,'#1E9E5A'),
  f(t,q){ pos(q('.rv-f'),70,16); const on=arc(q('.rv-b'),q('.rv-sh'),t,.3,1.6,20,46,70,14,22); if(!on){ op(q('.rv-sh'),0); if(t>=1.6&&t<2.6){pos(q('.rv-b'),70,13,.8);op(q('.rv-b'),1);} else op(q('.rv-b'),0);}
    let x=12; if(t<1.6) x=lerp(12,32,ez(cl((t-.3)/.9))); else if(t<2.5) x=lerp(32,12,ez(cl((t-1.7)/.7))); else x=lerp(12,82,ez(cl((t-2.9)/1.8)));
    pos(q('.rv-run'),x,50); op(q('.rv-arr'),t>1.6&&t<2.5?1:0); ring(q('.rv-r'),t,2.4,12,50,'#F5A524');
    stamp(q('.rv-st'),t,1.65,2.6); stamp(q('.rv-st2'),t,4.7,6); }}
};
const items=[];
window.rulesViz=function(){
  const cards=document.querySelectorAll('.rules-grid > .card.rule'); if(cards.length<2) return;
  const MAP=[['strike','ball','foul','hit'],['k','fly','force','tag']];
  items.length=0;
  [0,1].forEach(ci=>{ const ul=cards[ci].querySelector('ul'); if(!ul) return; ul.classList.add('rv-list');
    [...ul.children].forEach((li,i)=>{ const k=MAP[ci][i]; if(!k||!SC[k]) return; li.innerHTML=`<div class="rv-pic">${mk(k)}</div><div class="rv-txt">${li.innerHTML}</div>`; });
    if(ci===1){ const p=cards[1].querySelector('ul ~ p'); if(p){ p.outerHTML=`<div class="rv-note"><div class="rv-pic">${mk('tagup')}</div><p>${p.innerHTML}</p></div>`; } }
  });
  document.querySelectorAll('.rv-svg').forEach(svg=>{ const k=svg.dataset.k, cache={}; items.push({svg,sc:SC[k],vis:true,q:(c,all)=>all?[...svg.querySelectorAll(c)]:(cache[c]!==undefined?cache[c]:(cache[c]=svg.querySelector(c)))}); });
  if('IntersectionObserver' in window){ const io=new IntersectionObserver(es=>es.forEach(e=>{ const it=items.find(x=>x.svg===e.target); if(it) it.vis=e.isIntersecting; })); items.forEach(it=>{ it.vis=false; io.observe(it.svg); }); }
  const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still){ items.forEach(it=>it.sc.f(it.sc.D*.8,it.q)); return; }
  if(window._rvRaf) cancelAnimationFrame(window._rvRaf);
  const t0=performance.now();
  const tick=now=>{ if(!items.length||!items[0].svg.isConnected){ window._rvRaf=null; return; }
    const s=(now-t0)/1000; items.forEach(it=>{ if(it.vis) it.sc.f(s%it.sc.D,it.q); }); window._rvRaf=requestAnimationFrame(tick); };
  window._rvRaf=requestAnimationFrame(tick);
};
function mk(k){ return `<svg viewBox="0 0 92 64" class="rv-svg" data-k="${k}" aria-hidden="true"><rect width="92" height="64" rx="9" class="rv-bg"/>${SC[k].svg}</svg>`; }
})();
;
/* ==== captcha.js ==== */
/* Защита от ботов: Cloudflare Turnstile (24.11.2026).
   Обычно невидима (appearance: interaction-only): проверка проходит сама, окно появляется только если Cloudflare сомневается.
   Используется во входе и регистрации (club.js) и во входе счётчика (scorer/live.js): токен уходит в Supabase Auth
   как captchaToken. Секретный ключ хранится только в Supabase (Authentication → Attack Protection), здесь — публичный site key.
   Пока KEY пустой, капча выключена и формы работают как раньше. */
(function(){
  const KEY='0x4AAAAAAGQQbB9KjAsFHl2k';   // Turnstile site key (публичный, начинается с 0x4…)
  let loading=null;
  const load=()=>loading||(loading=new Promise((res,rej)=>{
    if(window.turnstile) return res();
    const s=document.createElement('script');
    s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async=true;
    s.onload=()=>res(); s.onerror=()=>{ loading=null; rej(new Error('captcha load')); };
    document.head.appendChild(s);
  }));
  const lang=()=>{ const l=(window.LANG||document.documentElement.lang||'ru').slice(0,2); return l==='az'?'az':l==='en'?'en':'ru'; };
  // el — пустой <div> в форме. Рисует виджет; повторный вызов для того же el ничего не делает.
  function mount(el){
    if(!KEY||!el||el.dataset.cw) return;
    el.dataset.cw='1';
    load().then(()=>{
      if(!el.isConnected) return;
      el._tok=null; el._wait=el._wait||[];
      el._id=window.turnstile.render(el,{sitekey:KEY,appearance:'interaction-only',language:lang(),theme:document.documentElement.classList.contains('theme-dark')?'dark':'light',
        callback:t=>{ el._tok=t; (el._wait||[]).splice(0).forEach(f=>f(t)); },
        'expired-callback':()=>{ el._tok=null; },
        'error-callback':()=>{ el._tok=null; return false; }});
    }).catch(e=>console.warn('[captcha]',e));
  }
  // токен для запроса: ждёт до 15 с, пока Turnstile закончит проверку. Без ключа — undefined (капча выключена).
  function token(el){
    if(!KEY) return Promise.resolve(undefined);
    if(!el) return Promise.resolve(undefined);
    if(!el.dataset.cw) mount(el);
    if(el._tok) return Promise.resolve(el._tok);
    return new Promise(res=>{ const t=setTimeout(()=>res(null),15000); (el._wait=el._wait||[]).push(v=>{ clearTimeout(t); res(v); }); });
  }
  // токен одноразовый: после каждой попытки входа берём новый
  function reset(el){ if(KEY&&el&&el._id!=null&&window.turnstile){ el._tok=null; try{ window.turnstile.reset(el._id); }catch(e){} } }
  window.CAPTCHA={on:!!KEY,mount,token,reset};
})();
;
/* ==== club.js ==== */
// Softball Baku — аккаунты и онлайн-функции (Supabase).
// Вход и регистрация (или «продолжить как гость»), роли гость / игрок / админ,
// расписание и «буду / не буду», онлайн-счёт из приложения для записи игры,
// комментарии, профиль, страница админа.
// Сайт работает и без этого файла: если Supabase недоступен, статистика открывается как обычно.
'use strict';
(function(){

const SB_URL='https://walqgchpwehlaqgizwxj.supabase.co';
const SB_KEY='sb_publishable_p4odhSPoZi-rvOKZ9-9Ngg_P6lA9ehM'; // публичный ключ (publishable), его можно держать на сайте
const SITE='https://softball.az/';

/* ---------- Переводы ---------- */
const PL_RU={'1B':'Сингл','2B':'Дабл','3B':'Трипл',HR:'Хоум-ран',BB:'BB',K:'Страйк-аут',GO:'Аут по земле',FO:'Аут в воздухе',FC:'Выбор полевого',E:'Ошибка защиты',SB:'Кража базы',ADV:'Продвижение',RO:'Аут бегуна',EH:'Конец половины иннинга',END:'Конец игры'};
const PL_AZ={'1B':'Sinql','2B':'Dabl','3B':'Tripl',HR:'Homeran',BB:'BB',K:'Strayk-aut',GO:'Yerdən aut',FO:'Havada aut',FC:'Müdafiəçinin seçimi',E:'Müdafiə səhvi',SB:'Baza oğurluğu',ADV:'İrəliləmə',RO:'Qaçışçı autu',EH:'Yarım innin bitdi',END:'Oyun bitdi'};
const PL_EN={'1B':'Single','2B':'Double','3B':'Triple',HR:'Home run',BB:'Walk',K:'Strikeout',GO:'Groundout',FO:'Flyout',FC:"Fielder's choice",E:'Error',SB:'Stolen base',ADV:'Advance',RO:'Runner out',EH:'Half-inning ended',END:'Game over'};
Object.assign(I18N.ru,{
  cInnL:'иннинг',
  cVideo:'Видеоэфир',cVideoHow:'Когда эфир на YouTube запущен (PRISM / Larix), нажмите «Показать на сайте» — видео появится на странице «Онлайн» над счётом. Ссылку можно не указывать: сайт сам найдёт эфир канала. Если видео не находится (например, эфир по ссылке, а не публичный), вставьте ссылку на эфир.',cVideoUrl:'Ссылка на эфир (необязательно)',cVideoShow:'🎥 Показать на сайте',cVideoHide:'Убрать с сайта',cVideoIsOn:'Видео показывается на сайте',cVideoIsOff:'Видео не показывается',cOnYT:'Открыть на YouTube',cVideoNoTbl:'Сначала выполните SQL «6r. Видеоэфир» в Supabase',cVideoBadUrl:'Не похоже на ссылку YouTube',
  cGoogle:'Войти через Google',cOr:'или по почте',cGoogleErr:'Не получилось войти через Google. Попробуйте ещё раз.',cGooglePick:'Добро пожаловать! Выберите себя из состава, чтобы отмечаться на игры.',cLogin:'Войти',cSignup:'Регистрация',cGuest:'Продолжить как гость',cWelcome:'Добро пожаловать!',
  cWelcomeTxt:'Смотреть сайт можно без регистрации. С аккаунтом можно писать комментарии, а игроки отмечают, придут ли на игру.',
  cName:'Ваше имя',cEmail:'Эл. почта',cPass:'Пароль',cPass2:'Повторите пароль',cErrMismatch:'Пароли не совпадают',cPassHint:'минимум 6 символов',cIAm:'Вы играете в команде?',cFan:'— Нет, я болельщик —',
  cIAmHint:'Когда админ подтвердит, сможете отмечать «буду / не буду».',cForgot:'Забыли пароль?',cRstTxt:'Введите почту, с которой регистрировались, — пришлём ссылку для нового пароля.',cRstBtn:'Прислать ссылку',cRstSentP:e=>`Если аккаунт с почтой <b>${e}</b> есть, мы отправили на неё ссылку. Откройте письмо и нажмите ссылку — сайт попросит придумать новый пароль. Письма нет пару минут — загляните в «Спам».`,cRstAlt:'Вошли через Google? Пароль не нужен — просто нажмите «Войти через Google».',cRstNoMail:'Не приходит письмо? Напишите админу:',cNewPassT:'Новый пароль',cNewPassTxt:'Придумайте новый пароль для входа.',cNewPassBtn:'Сохранить пароль',
  cForgotTxt:'Напишите админу — он задаст вам временный пароль. После входа поменяйте его в профиле.',cBack:'Назад',cTakenSfx:'уже зарегистрирован',
  cErrCreds:'Неверная почта или пароль',cErrExists:'Эта почта уже зарегистрирована — войдите',cErrShort:'Пароль должен быть не короче 6 символов',
  cErrEmail:'Проверьте адрес почты',cErrName:'Укажите имя',cErrNet:'Нет связи. Попробуйте чуть позже.',cErrRate:'Слишком много попыток — подождите несколько минут',
  cErrTaken:'Этот игрок уже привязан к другому аккаунту',cErrPerm:'Нет прав на это действие',cErrGeneric:'Ошибка',
  cConfirmNeeded:'Аккаунт создан, но сайт требует подтверждение почты. Напишите админу.',cSentT:'Проверьте почту',cSentP:e=>`Мы отправили письмо на <b>${e}</b>. Откройте его и нажмите ссылку — после этого почта будет подтверждена. Если письма нет пару минут, загляните в папку «Спам».`,cConfirmedOk:'Почта подтверждена — добро пожаловать!',cConfirmedLogin:'Почта подтверждена. Теперь войдите с вашей почтой и паролем.',cLinkBad:'Ссылка устарела или уже использована. Попробуйте войти с почтой и паролем.',cHello:n=>`Здравствуйте, ${n}!`,cReqSent:'Заявка игрока отправлена админу',
  cRole_guest:'Гость',cRole_player:'Игрок',cRole_admin:'Админ',cProfile:'Профиль',cLogout:'Выйти',cAdmin:'Админка',
  cPhoto:'Фото профиля',cPhotoPick:'Загрузить фото',cPhotoChange:'Сменить фото',cPhotoDel:'Удалить фото',cPhotoHint:'JPG или PNG с телефона или компьютера. Сайт сам обрежет его по кругу и уменьшит.',cPhotoBusy:'Загружаю…',cPhotoErr:'Не удалось загрузить фото. Попробуйте другое (JPG или PNG).',cPhotoOff:'Загрузка фото пока не включена — напишите админу.',cPhotoDelQ:'Удалить фото профиля?',cSave:'Сохранить',cSaved:'Сохранено',cBday:'Дата рождения',cBdayHint:'День и месяц, год не нужен. В этот день на сайте появится поздравление.',cBdayAsk:'Когда у вас день рождения?',cBdayAskTxt:'Укажите день и месяц — в этот день команда поздравит вас на сайте 🎉',cLater:'Позже',cErrBday:'Укажите день и месяц рождения',cDay:'День',cMonth:'Месяц',cMonths:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],cLinked:'Вы подтверждены как игрок',cPending:p=>`Заявка отправлена: ${p}. Ждёт подтверждения админа.`,
  cRequest:'Я игрок команды',cSendReq:'Отправить заявку',cCancelReq:'Отменить заявку',cChangePass:'Сменить пароль',cNewPass:'Новый пароль',cPassChanged:'Пароль изменён',
  cNotLogged:'Вы не вошли',cNotLoggedTxt:'Войдите или зарегистрируйтесь, чтобы писать комментарии и отмечаться на игры.',
  cNext:'Ближайшие игры',cNextOne:'Следующая игра',cYes:'Буду',cNo:'Не буду',cMaybe:'Может быть',cComing:'будут',
  cCountNo:n=>`не будут: ${n}`,cYesL:'Будут',cMaybeL:'Может быть',cNoL:'Не будут',cOnlyPlayers:'Отмечаться могут только игроки',cPlayerLogin:'Вы игрок? Войдите',cWaitApproval:'Ваша заявка игрока ждёт подтверждения админа',
  cLineups:'Составы на игру',cNoLineups:'Составы ещё не опубликованы. Как только админ разделит команды, они появятся здесь и на главной.',
  waIn:'Из WhatsApp',waOut:'Список для WhatsApp',waT:'Список из WhatsApp',waHow:'Скопируйте сообщение со списком из группы целиком и вставьте сюда. Те, кто записался на сайте, останутся как есть.',waParse:'Дальше',waNone:'В тексте не нашлось имён. Нужен нумерованный список: «1. Сергей М.»',waDate:(a,b)=>`⚠ В списке дата ${a}, а игра — ${b}. Проверьте, тот ли это список.`,waPick:'— кто это? —',waSkip:'не записывать',waOnSite:'уже записан на сайте',waNew:'новый',waHas:'уже в списке',waRemove:'Нет в новом списке — убрать?',waSave:'Сохранить',waSaved:(a,r)=>`Готово: добавлено ${a}${r?`, убрано ${r}`:''}`,waCopied:'Список скопирован — вставьте его в группу WhatsApp',waOff:'Нужно выполнить SQL для списка из WhatsApp (раздел 6q).',waMark:'из WhatsApp',cCancelled:'Отменена',cNoEvents:'⏳ Ждём подтверждения следующей игры',cAwait:'Ждём подтверждения игры',cAwaitAdm:'Назначить игру',cToTeams:'Разделить пришедших на команды',
  cAdminTitle:'Панель админа',cRequests:'Заявки игроков',cNoRequests:'Новых заявок нет',cApprove:'Подтвердить',cReject:'Отклонить',cWants:'хочет быть',
  cMailNo:d=>`Почты на домене «${d}» не существует — проверьте адрес.`,cMailMean:s=>`Может быть, вы имели в виду ${s}?`,cMailFix:'Исправить',cMailKeep:'Нет, адрес верный',cMailBtn:'Почта',cMailQ:n=>`Новая почта для ${n}:`,cMailDone:'Почта изменена. Теперь вход по новому адресу (пароль прежний).',cMailNeedSQL:'Сначала обновите базу: запустите supabase/schema.sql в Supabase → SQL Editor.',
  cUsers:'Пользователи',cDel:'Удалить',cDelUQ:(n,e)=>`Удалить аккаунт ${n} (${e})?\n\nВместе с ним удалятся его отметки «буду», комментарии и голоса. Игрок из состава и статистика останутся. Отменить нельзя.`,cDelDone:'Аккаунт удалён',cDelNeedSQL:'Сначала выполните в Supabase SQL для удаления аккаунтов (раздел 6e)',cDelNoAdm:'Админа удалить нельзя — сначала смените роль',cPlayerL:'Игрок',cReset:'Сбросить пароль',cResetQ:n=>`Задать ${n} новый временный пароль?`,cTempPass:'Временный пароль',
  cTempHint:'Отправьте этот пароль человеку. После входа пусть поменяет его в профиле.',cCopy:'Скопировать',cSendWA:'Отправить в WhatsApp',
  cWAtext:(e,p)=>`Softball Baku: ваш временный пароль для входа на сайт\n${SITE}\nПочта: ${e}\nПароль: ${p}\nПосле входа поменяйте его в профиле.`,
  cSchedule:'Расписание игр',cAddEvent:'Добавить игру',cDate:'Дата',cTime:'Время',cPlace:'Место',cNote:'Примечание',cNotePh:'например: берём свои перчатки',
  cCancelEv:'Отменить',cRestoreEv:'Вернуть',cDelete:'Удалить',cDelQ:'Удалить?',cPast:'прошла',cLiveAdmin:'Онлайн-счёт',
  cScorerOff:'Счётчик игры временно отключён. Вернуть: в data/index.json поставить "scorer": true.',
  cLiveHow:'Откройте на телефоне приложение для записи игры, войдя под аккаунтом админа, — счёт будет транслироваться на сайт автоматически.',
  cOpenBoard:'Табло',cBoardHow:'Табло — крупный счёт и иннинг. Если на этом устройстве вы вошли как админ, в табло нажмите значок вверху и включите «отправку счёта на сайт»: счёт появится на странице «Онлайн» и в видео (адрес для PRISM: softball.az/overlay/). Без интернета табло тоже работает.',cOpenScorer:'Открыть запись игры',cEndLive:'Завершить трансляцию',cDelLive:'Удалить',cDelLiveQ:'Удалить этот онлайн-счёт вместе с комментариями? Отменить будет нельзя.',cNoLiveRow:'Трансляций пока не было',cYou:'вы',cLastSeen:'вход',cNever:'не входил',cSeen:'на сайте',cVisits:n=>`визитов: ${n}`,cSeenSum:(d,w,a)=>`Сегодня заходили: ${d} · за 7 дней: ${w} · всего аккаунтов: ${a}`,
  cLive:'Онлайн',cLivePill:'ОНЛАЙН',cNoLive:'Сейчас игра не идёт',cNoLiveTxt:'Когда начнётся игра, счёт появится здесь в реальном времени.',
  cFinal:'Игра окончена',cFinalShort:'Итог',cPaused:'Нет обновлений',cAtBat:'Отбивает',cOnDeck:'Следующий',cFirstPA:'первый выход сегодня',cTodayL:'сегодня',
  cPlays:'Последние розыгрыши',cLiveBox:'Статистика по ходу игры',cLiveRt:'рейтинг по ходу игры',cUpdated:'обновлено',cWatchLive:'Смотреть онлайн',cRuns:'ран',
  cErrCaptcha:'Не прошла проверка на робота. Обновите страницу и попробуйте ещё раз',cmSlow:'Слишком много комментариев подряд — подождите несколько минут',cmNoLinks:'Гостям нельзя оставлять ссылки в комментариях',cPl:PL_RU,cComments:'Комментарии',cWrite:'Напишите комментарий…',cSend:'Отправить',cLoginToComment:'Войдите, чтобы комментировать',cNoComments:'Комментариев пока нет',
  cOffline:'Онлайн-функции сейчас недоступны',cOldBrowser:'На этом устройстве вход не работает: браузер слишком старый для онлайн-функций (вход, «буду / не буду», онлайн-счёт). Статистику, игры и рейтинг можно смотреть как обычно. Войти можно с телефона или компьютера с более новой системой.',cTeamsOnly:'Деление на команды — только для игроков',cTeamsOnlyTxt:'Войдите под аккаунтом игрока. Если вы в команде, но ещё не подтверждены, отправьте заявку в профиле.',cPendingN:n=>`Новых заявок: ${n}`,cNow:'сейчас'
});
Object.assign(I18N.az,{
  cInnL:'inninq',
  cVideo:'Video yayım',cVideoHow:'YouTube-da yayım başlayanda (PRISM / Larix) «Saytda göstər» düyməsini basın — video «Canlı» səhifəsində hesabın üstündə görünəcək. Linki yazmaq vacib deyil: sayt kanalın yayımını özü tapacaq. Video tapılmasa (məsələn, yayım ictimai deyil, linklədir), yayımın linkini yapışdırın.',cVideoUrl:'Yayımın linki (vacib deyil)',cVideoShow:'🎥 Saytda göstər',cVideoHide:'Saytdan götür',cVideoIsOn:'Video saytda göstərilir',cVideoIsOff:'Video göstərilmir',cOnYT:'YouTube-da aç',cVideoNoTbl:'Əvvəlcə Supabase-də «6r» SQL-ni icra edin',cVideoBadUrl:'Bu YouTube linkinə oxşamır',
  cGoogle:'Google ilə daxil ol',cOr:'və ya e-poçtla',cGoogleErr:'Google ilə daxil olmaq alınmadı. Yenidən cəhd edin.',cGooglePick:'Xoş gəlmisiniz! Oyunlara qeyd olunmaq üçün heyətdən özünüzü seçin.',cLogin:'Daxil ol',cSignup:'Qeydiyyat',cGuest:'Qonaq kimi davam et',cWelcome:'Xoş gəlmisiniz!',
  cWelcomeTxt:'Saytı izləmək üçün qeydiyyat lazım deyil. Hesabla şərh yaza bilərsiniz, oyunçular isə oyuna gəlib-gəlməyəcəklərini qeyd edir.',
  cName:'Adınız',cEmail:'E-poçt',cPass:'Şifrə',cPass2:'Şifrəni təkrarlayın',cErrMismatch:'Şifrələr eyni deyil',cPassHint:'ən azı 6 simvol',cIAm:'Komandada oynayırsınız?',cFan:'— Xeyr, mən azarkeşəm —',
  cIAmHint:'Admin təsdiq edəndən sonra «gələcəyəm / gəlməyəcəyəm» qeyd edə biləcəksiniz.',cForgot:'Şifrəni unutmusunuz?',cRstTxt:'Qeydiyyatdan keçdiyiniz e-poçtu yazın — yeni şifrə üçün link göndərəcəyik.',cRstBtn:'Link göndər',cRstSentP:e=>`<b>${e}</b> ilə hesab varsa, ora link göndərdik. Məktubu açıb linkə klikləyin — sayt yeni şifrə istəyəcək. Bir neçə dəqiqəyə gəlməsə, «Spam» qovluğuna baxın.`,cRstAlt:'Google ilə daxil olmusunuz? Şifrə lazım deyil — sadəcə «Google ilə daxil ol» düyməsini basın.',cRstNoMail:'Məktub gəlmir? Adminə yazın:',cNewPassT:'Yeni şifrə',cNewPassTxt:'Daxil olmaq üçün yeni şifrə yaradın.',cNewPassBtn:'Şifrəni saxla',
  cForgotTxt:'Adminə yazın — o sizə müvəqqəti şifrə verəcək. Daxil olandan sonra onu profilinizdə dəyişin.',cBack:'Geri',cTakenSfx:'artıq qeydiyyatdadır',
  cErrCreds:'E-poçt və ya şifrə səhvdir',cErrExists:'Bu e-poçt artıq qeydiyyatdadır — daxil olun',cErrShort:'Şifrə ən azı 6 simvol olmalıdır',
  cErrEmail:'E-poçtu yoxlayın',cErrName:'Adınızı yazın',cErrNet:'Bağlantı yoxdur. Bir az sonra yenidən cəhd edin.',cErrRate:'Çox cəhd — bir neçə dəqiqə gözləyin',
  cErrTaken:'Bu oyunçu artıq başqa hesaba bağlıdır',cErrPerm:'Bunun üçün icazəniz yoxdur',cErrGeneric:'Xəta',
  cConfirmNeeded:'Hesab yaradıldı, amma sayt e-poçt təsdiqi tələb edir. Adminə yazın.',cSentT:'E-poçtunuzu yoxlayın',cSentP:e=>`<b>${e}</b> ünvanına məktub göndərdik. Onu açıb linkə klikləyin — bundan sonra e-poçt təsdiqlənəcək. Bir neçə dəqiqəyə məktub gəlməsə, «Spam» qovluğuna baxın.`,cConfirmedOk:'E-poçt təsdiqləndi — xoş gəlmisiniz!',cConfirmedLogin:'E-poçt təsdiqləndi. İndi e-poçt və şifrənizlə daxil olun.',cLinkBad:'Link köhnəlib və ya artıq istifadə olunub. E-poçt və şifrə ilə daxil olmağa çalışın.',cHello:n=>`Salam, ${n}!`,cReqSent:'Oyunçu sorğusu adminə göndərildi',
  cRole_guest:'Qonaq',cRole_player:'Oyunçu',cRole_admin:'Admin',cProfile:'Profil',cLogout:'Çıxış',cAdmin:'Admin paneli',
  cPhoto:'Profil şəkli',cPhotoPick:'Şəkil yüklə',cPhotoChange:'Şəkli dəyiş',cPhotoDel:'Şəkli sil',cPhotoHint:'Telefondan və ya kompüterdən JPG və ya PNG. Sayt onu dairəvi kəsib kiçildəcək.',cPhotoBusy:'Yüklənir…',cPhotoErr:'Şəkli yükləmək alınmadı. Başqasını yoxlayın (JPG və ya PNG).',cPhotoOff:'Şəkil yükləmə hələ aktiv deyil — adminə yazın.',cPhotoDelQ:'Profil şəkli silinsin?',cSave:'Yadda saxla',cSaved:'Yadda saxlanıldı',cBday:'Doğum tarixi',cBdayHint:'Gün və ay, il lazım deyil. Həmin gün saytda təbrik görünəcək.',cBdayAsk:'Ad gününüz nə vaxtdır?',cBdayAskTxt:'Gün və ayı qeyd edin — həmin gün komanda sizi saytda təbrik edəcək 🎉',cLater:'Sonra',cErrBday:'Doğum günü və ayını qeyd edin',cDay:'Gün',cMonth:'Ay',cMonths:['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'],cLinked:'Siz oyunçu kimi təsdiqlənmisiniz',cPending:p=>`Sorğu göndərilib: ${p}. Admin təsdiqini gözləyir.`,
  cRequest:'Mən komandanın oyunçusuyam',cSendReq:'Sorğu göndər',cCancelReq:'Sorğunu ləğv et',cChangePass:'Şifrəni dəyiş',cNewPass:'Yeni şifrə',cPassChanged:'Şifrə dəyişdirildi',
  cNotLogged:'Daxil olmamısınız',cNotLoggedTxt:'Şərh yazmaq və oyunlara qeyd olunmaq üçün daxil olun və ya qeydiyyatdan keçin.',
  cNext:'Növbəti oyunlar',cNextOne:'Növbəti oyun',cYes:'Gələcəyəm',cNo:'Gəlməyəcəyəm',cMaybe:'Bəlkə',cComing:'gəlir',
  cCountNo:n=>`gəlmir: ${n}`,cYesL:'Gələcəklər',cMaybeL:'Bəlkə',cNoL:'Gəlməyəcəklər',cOnlyPlayers:'Qeyd olunmaq yalnız oyunçular üçündür',cPlayerLogin:'Oyunçusunuz? Daxil olun',cWaitApproval:'Oyunçu sorğunuz admin təsdiqini gözləyir',
  cLineups:'Oyun üçün heyətlər',cNoLineups:'Heyətlər hələ dərc olunmayıb. Admin komandaları böləndə burada və ana səhifədə görünəcək.',
  waIn:'WhatsApp-dan',waOut:'WhatsApp üçün siyahı',waT:'WhatsApp siyahısı',waHow:'Qrupdakı siyahını tam kopyalayıb bura yapışdırın. Saytda yazılanlar olduğu kimi qalır.',waParse:'Davam',waNone:'Mətndə ad tapılmadı. Nömrəli siyahı lazımdır: «1. Sergey M.»',waDate:(a,b)=>`⚠ Siyahıda tarix ${a}, oyun isə ${b}. Düzgün siyahı olduğunu yoxlayın.`,waPick:'— bu kimdir? —',waSkip:'yazma',waOnSite:'saytda artıq yazılıb',waNew:'yeni',waHas:'artıq siyahıda',waRemove:'Yeni siyahıda yoxdur — çıxarılsın?',waSave:'Yadda saxla',waSaved:(a,r)=>`Hazırdır: ${a} əlavə${r?`, ${r} çıxarıldı`:''}`,waCopied:'Siyahı kopyalandı — WhatsApp qrupuna yapışdırın',waOff:'WhatsApp siyahısı üçün SQL icra olunmalıdır (6q bölməsi).',waMark:'WhatsApp-dan',cCancelled:'Ləğv edildi',cNoEvents:'⏳ Növbəti oyunun təsdiqi gözlənilir',cAwait:'Oyunun təsdiqi gözlənilir',cAwaitAdm:'Oyun təyin et',cToTeams:'Gələnləri komandalara böl',
  cAdminTitle:'Admin paneli',cRequests:'Oyunçu sorğuları',cNoRequests:'Yeni sorğu yoxdur',cApprove:'Təsdiq et',cReject:'Rədd et',cWants:'olmaq istəyir',
  cMailNo:d=>`«${d}» domenində e-poçt yoxdur — ünvanı yoxlayın.`,cMailMean:s=>`Bəlkə ${s} nəzərdə tutursunuz?`,cMailFix:'Düzəlt',cMailKeep:'Xeyr, ünvan düzgündür',cMailBtn:'E-poçt',cMailQ:n=>`${n} üçün yeni e-poçt:`,cMailDone:'E-poçt dəyişdirildi. İndi giriş yeni ünvanla (şifrə əvvəlki).',cMailNeedSQL:'Əvvəlcə bazanı yeniləyin: supabase/schema.sql faylını Supabase → SQL Editor-da işə salın.',
  cUsers:'İstifadəçilər',cDel:'Sil',cDelUQ:(n,e)=>`${n} (${e}) hesabı silinsin?\n\nOnunla birlikdə «gələcəyəm» qeydləri, şərhləri və səsləri silinəcək. Heyətdəki oyunçu və statistika qalacaq. Geri qaytarmaq olmaz.`,cDelDone:'Hesab silindi',cDelNeedSQL:'Əvvəlcə Supabase-də hesabların silinməsi üçün SQL-i icra edin (bölmə 6e)',cDelNoAdm:'Admini silmək olmaz — əvvəlcə rolu dəyişin',cPlayerL:'Oyunçu',cReset:'Şifrəni sıfırla',cResetQ:n=>`${n} üçün yeni müvəqqəti şifrə yaradılsın?`,cTempPass:'Müvəqqəti şifrə',
  cTempHint:'Bu şifrəni həmin şəxsə göndərin. Daxil olandan sonra onu profilində dəyişsin.',cCopy:'Kopyala',cSendWA:'WhatsApp-da göndər',
  cWAtext:(e,p)=>`Softball Baku: sayta giriş üçün müvəqqəti şifrəniz\n${SITE}\nE-poçt: ${e}\nŞifrə: ${p}\nDaxil olandan sonra şifrəni profilinizdə dəyişin.`,
  cSchedule:'Oyun cədvəli',cAddEvent:'Oyun əlavə et',cDate:'Tarix',cTime:'Saat',cPlace:'Yer',cNote:'Qeyd',cNotePh:'məsələn: əlcəklərinizi götürün',
  cCancelEv:'Ləğv et',cRestoreEv:'Bərpa et',cDelete:'Sil',cDelQ:'Silinsin?',cPast:'keçib',cLiveAdmin:'Canlı hesab',
  cScorerOff:'Oyun hesablayıcısı müvəqqəti söndürülüb. Qaytarmaq üçün: data/index.json faylında "scorer": true.',
  cLiveHow:'Telefonda oyun qeydi tətbiqini admin hesabı ilə açın — hesab sayta avtomatik canlı ötürüləcək.',
  cOpenBoard:'Tablo (meydançada hesab)',cBoardHow:'Tablo — böyük hesab və inninq. Bu cihazda admin kimi daxil olmusunuzsa, tabloda yuxarıdakı nişanı basıb «hesabı sayta göndər»i yandırın: hesab «Canlı» səhifəsində və videoda görünəcək (PRISM üçün ünvan: softball.az/overlay/). İnternetsiz də işləyir.',cOpenScorer:'Oyun qeydini aç',cEndLive:'Yayımı bitir',cDelLive:'Sil',cDelLiveQ:'Bu canlı hesab şərhləri ilə birlikdə silinsin? Geri qaytarmaq olmayacaq.',cNoLiveRow:'Hələ canlı yayım olmayıb',cYou:'siz',cLastSeen:'giriş',cNever:'daxil olmayıb',cSeen:'saytda',cVisits:n=>`ziyarət: ${n}`,cSeenSum:(d,w,a)=>`Bu gün girənlər: ${d} · 7 gündə: ${w} · cəmi hesab: ${a}`,
  cLive:'Canlı',cLivePill:'CANLI',cNoLive:'Hazırda oyun getmir',cNoLiveTxt:'Oyun başlayanda hesab burada canlı göstəriləcək.',
  cFinal:'Oyun bitdi',cFinalShort:'Yekun',cPaused:'Yenilənmə yoxdur',cAtBat:'Vuruşda',cOnDeck:'Növbəti',cFirstPA:'bu gün ilk çıxışı',cTodayL:'bu gün',
  cPlays:'Son anlar',cLiveBox:'Oyun boyu statistika',cLiveRt:'oyun boyu reytinq',cUpdated:'yeniləndi',cWatchLive:'Canlı izlə',cRuns:'ran',
  cErrCaptcha:'Robot yoxlaması keçmədi. Səhifəni yeniləyib yenidən cəhd edin',cmSlow:'Ardıcıl çox şərh — bir neçə dəqiqə gözləyin',cmNoLinks:'Qonaqlar şərhlərdə link paylaşa bilməz',cPl:PL_AZ,cComments:'Şərhlər',cWrite:'Şərh yazın…',cSend:'Göndər',cLoginToComment:'Şərh yazmaq üçün daxil olun',cNoComments:'Hələ şərh yoxdur',
  cOffline:'Onlayn funksiyalar hazırda əlçatan deyil',cOldBrowser:'Bu cihazda giriş işləmir: brauzer onlayn funksiyalar (giriş, «gələcəyəm / gəlməyəcəyəm», canlı hesab) üçün çox köhnədir. Statistikaya, oyunlara və reytinqə adi qaydada baxmaq olar. Daha yeni sistemli telefondan və ya kompüterdən daxil ola bilərsiniz.',cTeamsOnly:'Komandalara bölmə yalnız oyunçular üçündür',cTeamsOnlyTxt:'Oyunçu hesabı ilə daxil olun. Komandadasınızsa, amma hələ təsdiqlənməmisinizsə, profildə sorğu göndərin.',cPendingN:n=>`Yeni sorğular: ${n}`,cNow:'indi'
});
Object.assign(I18N.en,{
  cInnL:'inning',
  cVideo:'Video stream',cVideoHow:'Once the YouTube stream is running (PRISM / Larix), press “Show on site” — the video appears on the Live page above the score. The link is optional: the site finds the channel’s live stream itself. If the video isn’t found (e.g. the stream is unlisted), paste the stream link.',cVideoUrl:'Stream link (optional)',cVideoShow:'🎥 Show on site',cVideoHide:'Remove from site',cVideoIsOn:'Video is shown on the site',cVideoIsOff:'Video is not shown',cOnYT:'Open on YouTube',cVideoNoTbl:'Run the SQL “6r. Video stream” in Supabase first',cVideoBadUrl:'This doesn’t look like a YouTube link',
  cGoogle:'Continue with Google',cOr:'or with email',cGoogleErr:'Could not sign in with Google. Please try again.',cGooglePick:'Welcome! Pick yourself from the roster to reply to games.',cLogin:'Log in',cSignup:'Sign up',cGuest:'Continue as guest',cWelcome:'Welcome!',
  cWelcomeTxt:'You can browse without an account. With one you can comment, and players mark whether they are coming to games.',
  cName:'Your name',cEmail:'Email',cPass:'Password',cPass2:'Repeat password',cErrMismatch:"Passwords don't match",cPassHint:'at least 6 characters',cIAm:'Do you play on the team?',cFan:"— No, I'm a fan —",
  cIAmHint:"Once the admin confirms, you can mark whether you're coming.",cForgot:'Forgot password?',cRstTxt:'Enter the email you signed up with — we will send a link to set a new password.',cRstBtn:'Send link',cRstSentP:e=>`If there is an account for <b>${e}</b>, we sent a link to it. Open the email and click the link — the site will ask for a new password. Nothing after a couple of minutes? Check Spam.`,cRstAlt:'Signed in with Google? No password needed — just tap “Sign in with Google”.',cRstNoMail:'No email? Message the admin:',cNewPassT:'New password',cNewPassTxt:'Choose a new password for signing in.',cNewPassBtn:'Save password',
  cForgotTxt:'Message the admin — they will set a temporary password for you. Change it in your profile after logging in.',cBack:'Back',cTakenSfx:'already registered',
  cErrCreds:'Wrong email or password',cErrExists:'This email is already registered — log in',cErrShort:'Password must be at least 6 characters',
  cErrEmail:'Check the email address',cErrName:'Enter your name',cErrNet:'No connection. Try again a bit later.',cErrRate:'Too many attempts — wait a few minutes',
  cErrTaken:'This player is already linked to another account',cErrPerm:"You don't have permission for this",cErrGeneric:'Error',
  cConfirmNeeded:'Account created, but the site requires email confirmation. Message the admin.',cSentT:'Check your email',cSentP:e=>`We sent an email to <b>${e}</b>. Open it and click the link to confirm your address. If it doesn't arrive in a couple of minutes, check your Spam folder.`,cConfirmedOk:'Email confirmed — welcome!',cConfirmedLogin:'Email confirmed. Now sign in with your email and password.',cLinkBad:'The link has expired or was already used. Try signing in with your email and password.',cHello:n=>`Hi, ${n}!`,cReqSent:'Player request sent to the admin',
  cRole_guest:'Guest',cRole_player:'Player',cRole_admin:'Admin',cProfile:'Profile',cLogout:'Log out',cAdmin:'Admin',
  cPhoto:'Profile photo',cPhotoPick:'Upload photo',cPhotoChange:'Change photo',cPhotoDel:'Remove photo',cPhotoHint:'JPG or PNG from your phone or computer. The site crops it to a circle and resizes it.',cPhotoBusy:'Uploading…',cPhotoErr:'Could not upload the photo. Try another one (JPG or PNG).',cPhotoOff:'Photo upload is not enabled yet — please message the admin.',cPhotoDelQ:'Remove your profile photo?',cSave:'Save',cSaved:'Saved',cBday:'Birthday',cBdayHint:'Day and month, no year needed. On that day the site will congratulate you.',cBdayAsk:'When is your birthday?',cBdayAskTxt:'Add the day and month — the team will congratulate you on the site 🎉',cLater:'Later',cErrBday:'Choose the day and month of your birthday',cDay:'Day',cMonth:'Month',cMonths:['January','February','March','April','May','June','July','August','September','October','November','December'],cLinked:'You are confirmed as a player',cPending:p=>`Request sent: ${p}. Waiting for admin approval.`,
  cRequest:"I'm on the team",cSendReq:'Send request',cCancelReq:'Cancel request',cChangePass:'Change password',cNewPass:'New password',cPassChanged:'Password changed',
  cNotLogged:'You are not logged in',cNotLoggedTxt:'Log in or sign up to comment and respond to games.',
  cNext:'Upcoming games',cNextOne:'Next game',cYes:"I'm in",cNo:"Can't make it",cMaybe:'Maybe',cComing:'coming',
  cCountNo:n=>`out: ${n}`,cYesL:'Coming',cMaybeL:'Maybe',cNoL:'Not coming',cOnlyPlayers:'Only players can respond',cPlayerLogin:'Are you a player? Log in',cWaitApproval:'Your player request is waiting for admin approval',
  cLineups:'Game lineups',cNoLineups:'Lineups are not published yet. Once the admin splits the teams, they will appear here and on the home page.',
  waIn:'From WhatsApp',waOut:'List for WhatsApp',waT:'List from WhatsApp',waHow:'Copy the whole list message from the group and paste it here. People who signed up on the site stay as they are.',waParse:'Next',waNone:'No names found. A numbered list is needed: “1. Sergey M.”',waDate:(a,b)=>`⚠ The list says ${a}, but the game is on ${b}. Check it is the right list.`,waPick:'— who is it? —',waSkip:'skip',waOnSite:'already signed up on the site',waNew:'new',waHas:'already listed',waRemove:'Not in the new list — remove?',waSave:'Save',waSaved:(a,r)=>`Done: ${a} added${r?`, ${r} removed`:''}`,waCopied:'List copied — paste it into the WhatsApp group',waOff:'Run the SQL for the WhatsApp list first (section 6q).',waMark:'from WhatsApp',cCancelled:'Cancelled',cNoEvents:'⏳ Awaiting confirmation of the next game',cAwait:'Awaiting game confirmation',cAwaitAdm:'Schedule a game',cToTeams:'Split those coming into teams',
  cAdminTitle:'Admin panel',cRequests:'Player requests',cNoRequests:'No new requests',cApprove:'Approve',cReject:'Reject',cWants:'wants to be',
  cMailNo:d=>`There is no email on the domain “${d}” — check the address.`,cMailMean:s=>`Did you mean ${s}?`,cMailFix:'Fix it',cMailKeep:'No, it is correct',cMailBtn:'Email',cMailQ:n=>`New email for ${n}:`,cMailDone:'Email changed. Log in with the new address (same password).',cMailNeedSQL:'Update the database first: run supabase/schema.sql in Supabase → SQL Editor.',
  cUsers:'Users',cDel:'Delete',cDelUQ:(n,e)=>`Delete the account ${n} (${e})?\n\nTheir RSVPs, comments and votes will be deleted too. The roster player and stats stay. This cannot be undone.`,cDelDone:'Account deleted',cDelNeedSQL:'First run the account-deletion SQL in Supabase (section 6e)',cDelNoAdm:'Admins can’t be deleted — change the role first',cPlayerL:'Player',cReset:'Reset password',cResetQ:n=>`Set a new temporary password for ${n}?`,cTempPass:'Temporary password',
  cTempHint:'Send this password to the person. After logging in they should change it in their profile.',cCopy:'Copy',cSendWA:'Send via WhatsApp',
  cWAtext:(e,p)=>`Softball Baku: your temporary password for the site\n${SITE}\nEmail: ${e}\nPassword: ${p}\nPlease change it in your profile after logging in.`,
  cSchedule:'Game schedule',cAddEvent:'Add game',cDate:'Date',cTime:'Time',cPlace:'Place',cNote:'Note',cNotePh:'e.g. bring your own gloves',
  cCancelEv:'Cancel',cRestoreEv:'Restore',cDelete:'Delete',cDelQ:'Delete?',cPast:'past',cLiveAdmin:'Live score',
  cScorerOff:'The game scorer is temporarily turned off. To bring it back, set "scorer": true in data/index.json.',
  cLiveHow:'Open the game scorer on your phone while logged in as admin — the score will stream to the site automatically.',
  cOpenBoard:'Scoreboard (on the field)',cBoardHow:'The scoreboard shows the score and inning in large type. If you are signed in as admin on this device, tap the badge at the top of the scoreboard and turn on “send score to the site”: the score appears on the Live page and in the video (PRISM address: softball.az/overlay/). It also works offline.',cOpenScorer:'Open the scorer',cEndLive:'End broadcast',cDelLive:'Delete',cDelLiveQ:'Delete this live score together with its comments? This cannot be undone.',cNoLiveRow:'No broadcasts yet',cYou:'you',cLastSeen:'login',cNever:'never',cSeen:'on site',cVisits:n=>`visits: ${n}`,cSeenSum:(d,w,a)=>`Visited today: ${d} · last 7 days: ${w} · accounts: ${a}`,
  cLive:'Live',cLivePill:'LIVE',cNoLive:'No game in progress',cNoLiveTxt:'When a game starts, the score will appear here in real time.',
  cFinal:'Final',cFinalShort:'Final',cPaused:'No updates',cAtBat:'At bat',cOnDeck:'On deck',cFirstPA:'first time up today',cTodayL:'today',
  cPlays:'Latest plays',cLiveBox:'Live box score',cLiveRt:'live rating',cUpdated:'updated',cWatchLive:'Watch live',cRuns:'runs',
  cErrCaptcha:'The robot check failed. Reload the page and try again',cmSlow:'Too many comments in a row — please wait a few minutes',cmNoLinks:'Guests can’t post links in comments',cPl:PL_EN,cComments:'Comments',cWrite:'Write a comment…',cSend:'Send',cLoginToComment:'Log in to comment',cNoComments:'No comments yet',
  cOffline:'Online features are unavailable right now',cOldBrowser:'Logging in does not work on this device: the browser is too old for the online features (login, responses, live score). Stats, games and ratings work as usual. You can log in from a phone or computer with a newer system.',cTeamsOnly:'Team split is for players only',cTeamsOnlyTxt:"Log in with a player account. If you're on the team but not confirmed yet, send a request in your profile.",cPendingN:n=>`New requests: ${n}`,cNow:'now'
});

/* ---------- Состояние ---------- */
const C={sb:null,ok:false,ready:false,user:null,profile:null,profiles:{},profAt:0,
  events:null,rsvps:[],live:null,video:null,rt:'',page:'',welcomed:false,cm:{}};
const WD_AZ=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'];
const $id=id=>document.getElementById(id);
const role=()=>C.profile?C.profile.role:null;
const isAdmin=()=>role()==='admin';
const canRsvp=()=>role()==='player'||role()==='admin';
const okColor=c=>/^#[0-9a-f]{3,8}$/i.test(c||'')?c:'#8fa0b8';
const hm=d=>d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
function evWhen(iso){
  const d=new Date(iso);
  if(LANG==='az') return `${WD_AZ[d.getDay()]}, ${d.getDate()} ${AZ_M[d.getMonth()]} · ${hm(d)}`;
  const s=d.toLocaleDateString(LOCALE[LANG],{weekday:'long',day:'numeric',month:'long'});
  return `${s[0].toUpperCase()+s.slice(1)} · ${hm(d)}`;
}
function whenShort(iso){
  const d=new Date(iso), now=new Date();
  if(d.toDateString()===now.toDateString()) return hm(d);
  const ymd=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  return `${fmtDate(ymd,{day:'numeric',month:'short',year:d.getFullYear()!==now.getFullYear()?'numeric':undefined})} ${hm(d)}`;
}
const plOf=pr=>pr&&pr.player_id&&S.players?S.players[pr.player_id]:null;
function personAv(pr,size){
  const p=plOf(pr); if(p) return av(p,size||'s');
  if(pr&&pr.avatar_url) return `<span class="av ${size||'s'} cl-photo"><img src="${esc(pr.avatar_url)}" alt="" loading="lazy" decoding="async"></span>`;
  const n=((pr&&pr.display_name)||'?').trim(), ini=n.split(/\s+/).map(x=>x[0]||'').join('').slice(0,2).toUpperCase()||'?';
  return `<span class="av ${size||'s'} nophoto cl-ini">${esc(ini)}</span>`;
}
const personName=pr=>{const p=plOf(pr); return p?pname(p):((pr&&pr.display_name)||'—');};
const shortName=pr=>{const p=plOf(pr); return p?first(p):((pr&&pr.display_name)||'—').split(/\s+/)[0];};
const roleBadge=r=>r?`<span class="cl-role r-${esc(r)}">${T('cRole_'+r)||esc(r)}</span>`:'';
const plName=id=>{const p=S.players&&S.players[id]; return p?pname(p):String(id||'—');};
const plShort=id=>{const p=S.players&&S.players[id]; return p?`${first(p)} ${last(p)?last(p)[0]+'.':''}`.trim():String(id||'—');};
const sortedPlayers=()=>Object.values(S.players||{}).sort((a,b)=>a.number-b.number);

function errText(e){
  const m=`${(e&&e.code)||''} ${(e&&e.message)||e||''}`.toLowerCase();
  if(/invalid_credentials|invalid login/.test(m)) return T('cErrCreds');
  if(/user_already_exists|already registered|already been registered|already exists/.test(m)) return T('cErrExists');
  if(/weak_password|at least 6|password should/.test(m)) return T('cErrShort');
  if(/email_address_invalid|invalid format|unable to validate email|invalid email/.test(m)) return T('cErrEmail');
  if(/captcha/.test(m)) return T('cErrCaptcha');
  if(/rate limit|too many|429|over_request/.test(m)||(e&&e.status===429)) return T('cErrRate');
  if(/failed to fetch|networkerror|load failed|network request/.test(m)) return T('cErrNet');
  if(/23505|duplicate key/.test(m)) return T('cErrTaken');
  if(/row-level security|42501|permission denied|только для админа/.test(m)) return T('cErrPerm');
  return `${T('cErrGeneric')}: ${(e&&e.message)||e}`;
}
const fail=e=>{console.warn('[club]',e); toast(errText(e));};

/* ---------- Данные ---------- */
// отметка «был на сайте» (для админа): не чаще раза в 5 минут
function touchSeen(){
  if(!C.ok||!C.user) return;
  const k='sb.seen.'+C.user.id; let t=0; try{ t=+localStorage.getItem(k)||0; }catch(e){}
  if(Date.now()-t<5*60e3) return;
  try{ localStorage.setItem(k,String(Date.now())); }catch(e){}
  C.sb.rpc('touch_seen').then(({error})=>{ if(error) console.warn('[club] touch_seen',error.message); });
}
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') touchSeen(); });
async function loadProfile(){
  if(!C.user){ C.profile=null; return; }
  const {data,error}=await C.sb.from('profiles').select('*').eq('id',C.user.id).maybeSingle();
  if(error) console.warn('[club] profile',error);
  C.profile=data||{id:C.user.id,role:'guest',display_name:(C.user.user_metadata||{}).display_name||''};
  C.profiles[C.profile.id]=C.profile;
  touchSeen();
}
async function loadProfiles(force){
  if(!force&&Date.now()-C.profAt<60e3) return;
  let {data,error}=await C.sb.from('profiles').select('id,display_name,role,player_id,requested_player_id,avatar_url');
  if(error){ C.noAvatar=true; ({data,error}=await C.sb.from('profiles').select('id,display_name,role,player_id,requested_player_id')); }
  if(error){ console.warn('[club] profiles',error); return; }
  C.profiles={}; (data||[]).forEach(p=>C.profiles[p.id]=p); C.profAt=Date.now();
  if(C.user&&C.profiles[C.user.id]) C.profile={...C.profile,...C.profiles[C.user.id]};
}
let evBusy=null;
function loadEvents(){
  if(evBusy) return evBusy;
  evBusy=(async()=>{
    const since=new Date(Date.now()-4*3600e3).toISOString();
    const {data,error}=await C.sb.from('events').select('*').gte('starts_at',since).order('starts_at',{ascending:true}).limit(8);
    if(error) throw error;
    C.events=data||[];
    const ids=C.events.map(e=>e.id);
    if(ids.length){ const r=await C.sb.from('rsvps').select('event_id,user_id,status').in('event_id',ids); if(r.error) throw r.error; C.rsvps=r.data||[]; }
    else C.rsvps=[];
    C.wa=[]; if(ids.length){ const w=await C.sb.from('wa_rsvps').select('event_id,player_id,created_at').in('event_id',ids).order('created_at'); if(!w.error) C.wa=w.data||[]; }
    await loadProfiles();
  })().catch(e=>{console.warn('[club] events',e); if(!C.events) C.events=[];}).finally(()=>{evBusy=null;});
  return evBusy;
}
const isLiveNow=r=>!!r&&r.status==='live'&&Date.now()-new Date(r.updated_at).getTime()<5*3600e3;
const isRecentFinal=r=>!!r&&r.status==='final'&&Date.now()-new Date(r.updated_at).getTime()<8*3600e3;
async function loadLive(){
  const {data,error}=await C.sb.from('live_games').select('*').order('updated_at',{ascending:false}).limit(1);
  if(error){ console.warn('[club] live',error); return; }
  setLive((data&&data[0])||null);
}
function setLive(row){
  C.live=row; renderPill();
  if(C.page==='live') drawLive();
  const lc=$id('cl-livecard'); if(lc) lc.innerHTML=liveCard();
  if(C.page==='admin') drawAdminLive();
}
/* ---------- Видеоэфир YouTube ---------- */
const YT_CH='UCFOyaVkJQDyZHFOzL22C1GA'; // канал @softball_baku
const videoOn=()=>{ const v=C.video; return !!v&&v.on_air&&Date.now()-new Date(v.updated_at).getTime()<6*3600e3; };
function ytId(u){
  u=String(u||'').trim(); if(!u) return '';
  const m=u.match(/(?:youtu\.be\/|[?&]v=|\/(?:live|embed|shorts)\/)([\w-]{11})/); return m?m[1]:(/^[\w-]{11}$/.test(u)?u:null);
}
async function loadVideo(){
  const {data,error}=await C.sb.from('live_video').select('*').eq('id',1).maybeSingle();
  if(error){ C.videoErr=true; return; } C.videoErr=false; setVideo(data||null);
}
function setVideo(row){
  C.video=row; renderPill(); drawVideo(); if(window.MEDIA) MEDIA.draw();
  const lc=$id('cl-livecard'); if(lc) lc.innerHTML=liveCard();
  if(C.page==='admin') drawAdminLive();
  if(C.page==='live') drawLive();
}
function drawVideo(){
  const el=$id('lv-video'); if(!el) return;
  if(!videoOn()){ el.innerHTML=''; el.dataset.src=''; return; }
  const id=ytId(C.video.url), q='autoplay=1&mute=1&playsinline=1&rel=0';
  const src=id?`https://www.youtube.com/embed/${id}?${q}`:`https://www.youtube.com/embed/live_stream?channel=${YT_CH}&${q}`;
  if(el.dataset.src===src) return; // не перезагружаем плеер при каждом обновлении счёта
  el.dataset.src=src;
  const link=id?`https://www.youtube.com/watch?v=${id}`:`https://www.youtube.com/channel/${YT_CH}/live`;
  el.innerHTML=`<div class="card lv-video"><div class="lv-vframe"><iframe src="${src}" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <div class="lv-vbar"><span class="lv-tag on"><i></i>${T('cLivePill')}</span><a href="${link}" target="_blank" rel="noopener">▶ ${T('cOnYT')}</a></div></div>`;
}
async function vidSet(on){
  let url=null;
  if(on){ const f=$id('adm-vurl'); url=(f&&f.value.trim())||null; if(url&&!ytId(url)){ toast(T('cVideoBadUrl')); return; } }
  else url=(C.video&&C.video.url)||null;
  const {error}=await C.sb.from('live_video').upsert({id:1,on_air:!!on,url,updated_at:new Date().toISOString()});
  if(error){ if(/live_video|relation|schema cache/i.test(error.message||'')) toast(T('cVideoNoTbl')); else fail(error); return; }
  toast('✓'); await loadVideo();
}
function subscribe(){
  try{
    C.sb.channel('club-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'live_video'},p=>{ if(p.new&&p.new.id===1) setVideo(p.new); else loadVideo(); })
      .on('postgres_changes',{event:'*',schema:'public',table:'live_games'},p=>{
        if(p.eventType==='DELETE'){ loadLive(); return; }
        const row=p.new; if(!row) return;
        if(!C.live||row.id===C.live.id||new Date(row.updated_at)>=new Date(C.live.updated_at)) setLive(row);
      })
      .subscribe(st=>{C.rt=st;});
  }catch(e){ console.warn('[club] realtime',e); }
}

/* ---------- Шапка: кнопка входа / меню, значок «онлайн» ---------- */
function pendingCount(){ return Object.values(C.profiles).filter(p=>p.requested_player_id&&!p.player_id).length; }
// «Составы» (деление на команды) видят только игроки и админ
function applyGates(){ const ok=C.ready&&canRsvp(); document.querySelectorAll('a[href="#teams"]').forEach(a=>{ a.hidden=!ok; }); }
function teamsGate(id){
  C.page='teams';
  if(isAdmin()) return TEAMS_PAGE(id);   // деление на команды и условия — только админ (23.11.2026)
  if(canRsvp()){ // игроки видят только опубликованные составы и голосования (lineupvote.js кладёт карточки после .pagehead)
    app().innerHTML=`<div class="pagehead"><span class="eyebrow">${S.league}</span><h1>${T('cLineups')}</h1></div><div class="card empty tm-nores">${T('cNoLineups')}</div>`; return; }
  if(!C.ready&&!C.failed){ app().innerHTML=`<div class="loading">…</div>`; return; }
  app().innerHTML=`<div class="card empty cl-out"><div class="lv-none-ic">⚖</div><h2>${T('cTeamsOnly')}</h2><p>${T('cTeamsOnlyTxt')}</p>
    <div class="cl-btns">${C.user?`<a class="btn pri" href="#me">${T('cRequest')}</a>`:`<button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button><button class="btn" onclick="CL.auth('signup')">${T('cSignup')}</button>`}</div></div>`;
}
function renderAcct(){
  applyGates();
  const box=$id('acct'); if(!box) return;
  if(C.failed){ box.innerHTML=`<button class="btn sm acct-in acct-off" onclick="CL.oldBrowser()">${T('cLogin')}</button>`; return; }
  if(!C.ok||!C.ready){ box.innerHTML=''; return; }
  if(!C.user){ box.innerHTML=`<button class="btn sm acct-in" onclick="CL.auth('login')">${T('cLogin')}</button>`; return; }
  const pr=C.profile||{}, n=isAdmin()?pendingCount():0;
  box.innerHTML=`<button class="acct-me" onclick="CL.menu(event)" aria-label="${T('cProfile')}">${personAv(pr,'s')}<span class="acct-nm">${esc(shortName(pr))}</span>${n?`<i class="acct-dot">${n}</i>`:''}</button>`;
}
function renderPill(){
  const el=$id('live-pill'); if(!el) return;
  const sc=isLiveNow(C.live), on=sc||videoOn(); el.hidden=!on;
  if(on){ const d=sc?C.live.data||{}:{}, s=d.score||{}; el.innerHTML=`<i></i>${T('cLivePill')} ${sc?`<b>${s.A??0}:${s.B??0}</b>`:''}${videoOn()?' 🎥':''}`; }
}
function menu(ev){
  ev&&ev.stopPropagation();
  const old=document.querySelector('.acct-menu'); if(old){ old.remove(); return; }
  const pr=C.profile||{}, n=isAdmin()?pendingCount():0;
  const m=document.createElement('div'); m.className='acct-menu';
  m.innerHTML=`<div class="am-who">${personAv(pr,'m')}<div><b>${esc(personName(pr))}</b><span>${esc(C.user.email||'')}</span>${roleBadge(pr.role)}</div></div>
    ${plOf(pr)?`<a href="#player-${esc(pr.player_id)}" onclick="CL.closeMenu()">${T('rating')}</a>`:''}
    <a href="#me" onclick="CL.closeMenu()">${T('cProfile')}</a>
    ${isAdmin()?`<a href="#admin" onclick="CL.closeMenu()">${T('cAdmin')}${n?` <i class="acct-dot">${n}</i>`:''}</a>`:''}
    ${isAdmin()?`<a href="board/">📟 ${T('cOpenBoard')}</a>`:''}
    ${window.SHEET_OK&&SHEET_OK()?`<a href="#sheet" onclick="CL.closeMenu()">📝 ${T('ssNav')}</a>`:''}
    ${window.DUES_OK&&DUES_OK()?`<a href="#dues" onclick="CL.closeMenu()">💰 ${T('duNav')}</a>`:''}
    <a href="#predict" onclick="CL.closeMenu()">🔮 ${T('prNav')}</a><a href="#hall" onclick="CL.closeMenu()">🏆 ${T('haNav')}</a><a href="#guide" onclick="CL.closeMenu()">🧭 ${T('guNav')}</a>
    ${window.PUSH&&PUSH.ok()?`<a href="javascript:void 0" onclick="CL.closeMenu();PUSH.open()">🔔 ${T('puNav')}</a>`:''}
    <button onclick="CL.logout()">${T('cLogout')}</button>`;
  $id('acct').appendChild(m);
  setTimeout(()=>document.addEventListener('click',closeMenuOut),0);
}
function closeMenuOut(e){ const m=document.querySelector('.acct-menu'); if(m&&!m.contains(e.target)){ m.remove(); document.removeEventListener('click',closeMenuOut); } }
function closeMenu(){ const m=document.querySelector('.acct-menu'); if(m) m.remove(); document.removeEventListener('click',closeMenuOut); }

/* ---------- Окно входа / регистрации ---------- */
function openModal(html,cls){
  closeModal();
  const m=document.createElement('div'); m.className='modal cl-modal '+(cls||''); m.id='cl-modal';
  m.innerHTML=`<div class="sheet">${html}</div>`;
  m.addEventListener('click',e=>{ if(e.target===m) closeModal(); });
  document.body.appendChild(m);
  /* Автофокус только на компьютере. На iPad/iPhone (в т.ч. iPad в «настольном» режиме, где hover: hover) программный focus()
     ставит курсор без клавиатуры, и потом нажатие на это поле клавиатуру уже не открывает (баг iOS, особенно в режиме приложения). */
  const touch=(navigator.maxTouchPoints||0)>0||'ontouchstart' in window;
  const f=m.querySelector('input:not([type=hidden])'); if(f&&!touch&&matchMedia('(hover: hover) and (pointer: fine)').matches) f.focus();
}
function closeModal(){ const m=$id('cl-modal'); if(m) m.remove(); }
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });
const sheetHead=t=>`<div class="sh-h"><b>${t}</b><button class="x" onclick="CL.close()" aria-label="×">×</button></div>`;
function playerOptions(sel){
  const taken=new Set(Object.values(C.profiles).filter(p=>p.player_id&&(!C.user||p.id!==C.user.id)).map(p=>p.player_id));
  return `<option value="">${T('cFan')}</option>`+sortedPlayers().map(p=>`<option value="${esc(p.id)}" ${taken.has(p.id)?'disabled':''} ${sel===p.id?'selected':''}>#${p.number} ${esc(pname(p))}${taken.has(p.id)?` — ${T('cTakenSfx')}`:''}</option>`).join('');
}
function auth(mode){
  closeMenu();
  if(!C.ok){ toast(C.failed?T('cOffline'):'…'); return; }
  const tabs=`<div class="cl-tabs"><button class="${mode==='login'?'on':''}" onclick="CL.auth('login')">${T('cLogin')}</button><button class="${mode==='signup'?'on':''}" onclick="CL.auth('signup')">${T('cSignup')}</button></div>`;
  const guest=`<button class="cl-guest" onclick="CL.close()">${T('cGuest')} →</button>`;
  const gBtn=`<button type="button" class="btn g-btn" onclick="CL.google()"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>${T('cGoogle')}</button>`;
  const gOr=`${gBtn}<div class="cl-or"><span>${T('cOr')}</span></div>`;
  let h;
  if(mode==='welcome'){
    h=`<div class="cl-hello"><div class="cl-logo"><span class="brand-mark">${ballSVG()}</span><span class="brand-text">SOFTBALL <b>BAKU</b></span></div>
      <h2>${T('cWelcome')}</h2><p>${T('cWelcomeTxt')}</p></div>
      ${gBtn}<div class="cl-btns"><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button><button class="btn" onclick="CL.auth('signup')">${T('cSignup')}</button></div>${guest}`;
  } else if(mode==='forgot'){
    h=sheetHead(T('cForgot'))+`<form class="cl-form" onsubmit="return CL.doReset(event)" novalidate><p class="cl-p">${T('cRstTxt')}</p>
      <label>${T('cEmail')}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
      <div class="cl-cap"></div><div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cRstBtn')}</button>
      <span class="cl-hint">${T('cRstAlt')}</span>
      ${S.links&&S.links.whatsapp?`<span class="cl-hint">${T('cRstNoMail')} <a href="${esc(S.links.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></span>`:''}</form>
      <button class="cl-guest" onclick="CL.auth('login')">← ${T('cBack')}</button>`;
  } else if(mode==='newpass'){
    h=sheetHead(T('cNewPassT'))+`<form class="cl-form" onsubmit="return CL.doNewPass(event)" novalidate><p class="cl-p">${T('cNewPassTxt')}</p>
      <label>${T('cPass')} <span class="muted">· ${T('cPassHint')}</span><input name="pass" type="password" autocomplete="new-password" minlength="6" required></label>
      <label>${T('cPass2')}<input name="pass2" type="password" autocomplete="new-password" minlength="6" required></label>
      <div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cNewPassBtn')}</button></form>`;
  } else if(mode==='signup'){
    h=sheetHead(T('cSignup'))+tabs+gOr+`<form class="cl-form" onsubmit="return CL.doSignup(event)" novalidate>
      <label>${T('cName')}<input name="name" autocomplete="name" maxlength="40" required></label>
      <label>${T('cEmail')}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
      <label><span>${T('cPass')} <span class="muted">· ${T('cPassHint')}</span></span><input name="pass" type="password" autocomplete="new-password" minlength="6" required></label>
      <label>${T('cPass2')}<input name="pass2" type="password" autocomplete="new-password" minlength="6" required></label>
      <label>${T('cBday')}${bdaySel('')}<span class="cl-hint">${T('cBdayHint')}</span></label>
      <label>${T('cIAm')}<select name="player">${playerOptions('')}</select><span class="cl-hint">${T('cIAmHint')}</span>${I18N[LANG].jnNotListed?`<a class="cl-hint cl-join" href="#join" onclick="CL.close()">${T('jnNotListed')}</a>`:''}</label>
      <div class="cl-cap"></div><div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cSignup')}</button></form>${guest}`;
  } else {
    h=sheetHead(T('cLogin'))+tabs+gOr+`<form class="cl-form" onsubmit="return CL.doLogin(event)" novalidate>
      <label>${T('cEmail')}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
      <label>${T('cPass')}<input name="pass" type="password" autocomplete="current-password" required></label>
      <div class="cl-cap"></div><div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cLogin')}</button>
      <button type="button" class="cl-link" onclick="CL.auth('forgot')">${T('cForgot')}</button></form>${guest}`;
  }
  openModal(h,mode==='welcome'?'welcome':'');
  if(window.CAPTCHA) document.querySelectorAll('#cl-modal .cl-cap').forEach(CAPTCHA.mount);
  if(mode==='signup'&&!C.profAt) loadProfiles().then(()=>{const s=document.querySelector('#cl-modal select[name=player]'); if(s){const v=s.value; s.innerHTML=playerOptions(v);}});
}
function formBusy(f,on){ const b=f.querySelector('button[type=submit]'); if(b){ b.disabled=on; b.classList.toggle('busy',on); } }
function formErr(msg){ const el=$id('cl-err'); if(el) el.textContent=msg||''; }
// сброс пароля по почте (27.11.2026): ссылка возвращает на сайт с ?reset=1, там задаётся новый пароль
async function doReset(ev){
  ev.preventDefault(); const f=ev.target, email=f.email.value.trim();
  if(!/^\S+@\S+\.\S+$/.test(email)){ formErr(T('cErrEmail')); return false; }
  formBusy(f,true); formErr('');
  try{
    const cap=f.querySelector('.cl-cap'), captchaToken=window.CAPTCHA?await CAPTCHA.token(cap):undefined;
    if(captchaToken===null) throw new Error('captcha');
    const {error}=await C.sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/?reset=1',...(captchaToken?{captchaToken}:{})});
    if(window.CAPTCHA) CAPTCHA.reset(cap);
    if(error) throw error;
    f.innerHTML=`<div class="cl-sent"><div class="cl-sent-ic">📩</div><h3>${T('cSentT')}</h3><p>${T('cRstSentP')(esc(email))}</p><button type="button" class="btn pri" onclick="CL.close()">OK</button></div>`;
    return false;
  }catch(e){ formErr(errText(e)); }
  formBusy(f,false); return false;
}
async function doNewPass(ev){
  ev.preventDefault(); const f=ev.target, v=f.pass.value;
  if(v.length<6){ formErr(T('cErrShort')); return false; }
  if(v!==f.pass2.value){ formErr(T('cErrMismatch')); return false; }
  formBusy(f,true); formErr('');
  const {error}=await C.sb.auth.updateUser({password:v});
  if(error){ formErr(errText(error)); formBusy(f,false); return false; }
  closeModal(); toast(T('cPassChanged')); return false;
}
async function doLogin(ev){
  ev.preventDefault(); const f=ev.target, email=f.email.value.trim(), pass=f.pass.value;
  if(!/^\S+@\S+\.\S+$/.test(email)){ formErr(T('cErrEmail')); return false; }
  formBusy(f,true); formErr('');
  try{
    const cap=f.querySelector('.cl-cap'), captchaToken=window.CAPTCHA?await CAPTCHA.token(cap):undefined;
    if(captchaToken===null) throw new Error('captcha');
    const {data,error}=await C.sb.auth.signInWithPassword({email,password:pass,options:captchaToken?{captchaToken}:undefined});
    if(window.CAPTCHA) CAPTCHA.reset(cap);
    if(error) throw error;
    closeModal(); await onSession(data.session,true);
    toast(T('cHello')(shortName(C.profile)));
  }catch(e){ formErr(errText(e)); }
  formBusy(f,false); return false;
}
// вход через Google (OAuth, PKCE): уходим на Google, возвращаемся на SITE?code=… — код меняем на сессию в init()
async function google(){
  if(!C.ok){ toast(C.failed?T('cOffline'):'…'); return; }
  lsSet('sb.ret',location.hash||'#rating');
  try{
    const {error}=await C.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
    if(error) throw error;
  }catch(e){ console.warn('[club]',e); toast(T('cGoogleErr')); }
}
async function finishOAuth(){
  const q=new URLSearchParams(location.search), code=q.get('code'), err=q.get('error'), conf=q.get('confirmed')||q.get('reset'), rst=q.get('reset');
  // ссылки из писем вида ?token_hash=…&type=recovery|signup|email работают в любом браузере и на любом устройстве (27.11.2026)
  const th=q.get('token_hash'), typ=q.get('type');
  if(th&&typ){
    C.welcomed=true; closeModal();
    try{ history.replaceState(null,'',location.pathname+(location.hash||'#rating')); }catch(e){}
    try{
      const {data,error}=await C.sb.auth.verifyOtp({token_hash:th,type:typ});
      if(error) throw error;
      if(data&&data.session) await onSession(data.session,true);
      // сброс пароля: тип recovery, либо (если в шаблоне письма указан другой тип) недавний запрос сброса у этого пользователя
      const u=(data&&data.user)||C.user||{}, rec=u.recovery_sent_at&&Date.now()-new Date(u.recovery_sent_at).getTime()<2*3600e3;
      if(typ==='recovery'||rec) auth('newpass');
      else if(typ==='email_change') toast(T('cSaved'));
      else toast(T('cConfirmedOk'));
    }catch(e){ console.warn('[club] verifyOtp',e); toast(T('cLinkBad')); rerender(); }
    return true;
  }
  if(!code&&!err) return false;
  C.welcomed=true; closeModal();
  const ret=lsGet('sb.ret','')||location.hash||'#rating'; lsSet('sb.ret','');
  try{ history.replaceState(null,'',location.pathname+ret); }catch(e){}
  if(err){ toast(conf?T('cLinkBad'):T('cGoogleErr')); rerender(); return true; }
  try{
    const {data,error}=await C.sb.auth.exchangeCodeForSession(code);
    if(error) throw error;
    await onSession(data.session,true);
    const pr=C.profile||{}, fresh=C.user&&C.user.created_at&&Date.now()-new Date(C.user.created_at).getTime()<10*60e3;
    if(rst){ auth('newpass'); return true; }
    if(conf) toast(T('cConfirmedOk'));
    else if(fresh&&!pr.player_id&&!pr.requested_player_id){ toast(T('cGooglePick')); location.hash='#me'; }
    else toast(T('cHello')(shortName(pr)));
  }catch(e){ console.warn('[club]',e); toast(conf?T('cConfirmedLogin'):T('cGoogleErr')); rerender(); }
  return true;
}
// ---- проверка почты при регистрации (12.11.2026: игрок написал …@olimpes.sz вместо .az) ----
const MAIL_DOMAINS=['gmail.com','mail.ru','yandex.ru','yandex.com','bk.ru','list.ru','inbox.ru','rambler.ru','outlook.com','hotmail.com','live.com','icloud.com','yahoo.com','box.az','mail.az','proton.me','protonmail.com'];
const MAIL_TLDS=['com','ru','az','net','org','ua','tr','de','uk','io','info','me','co','us','edu','gov','kz','ge','by','eu','biz','pro','app','dev','fr','it','es','pl','nl','ch','at','ca','au','in','cn','jp','kr','il','ae','sa','qa','uz','am','lt','lv','ee','fi','se','no','dk','cz','sk','hu','ro','bg','gr','pt','be','ie','tv','xyz','online','site','me'];
function lev(a,b){ const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]); for(let j=1;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[m][n]; }
function mailSuggest(email){
  const [u,dom]=email.toLowerCase().split('@'); if(!dom) return null;
  if(MAIL_DOMAINS.includes(dom)) return null;
  let best=null,bd=3; for(const d of MAIL_DOMAINS){ const x=lev(dom,d); if(x<bd){bd=x;best=d;} }
  if(best&&bd<=2) return u+'@'+best;
  const parts=dom.split('.'), tld=parts.pop();
  if(!MAIL_TLDS.includes(tld)&&lev(tld,'az')===1) return u+'@'+parts.join('.')+'.az';
  if(!MAIL_TLDS.includes(tld)&&lev(tld,'com')===1) return u+'@'+parts.join('.')+'.com';
  if(!MAIL_TLDS.includes(tld)&&lev(tld,'ru')===1) return u+'@'+parts.join('.')+'.ru';
  return null;
}
// существует ли домен почты: публичный DNS Google (DoH, без ключа). Нет связи / долго — не мешаем регистрации.
async function mailDomainExists(dom){
  try{
    const ctl=new AbortController(), tm=setTimeout(()=>ctl.abort(),3500);
    const q=t=>fetch(`https://dns.google/resolve?name=${encodeURIComponent(dom)}&type=${t}`,{signal:ctl.signal}).then(r=>r.json());
    const mx=await q('MX'); if(mx.Status===3){ clearTimeout(tm); return false; }
    if(mx.Status===0&&(mx.Answer||[]).length){ clearTimeout(tm); return true; }
    const a=await q('A'); clearTimeout(tm); return !(a.Status===3||!(a.Answer||[]).length);
  }catch(e){ return null; }
}
async function checkMail(f,email){
  if(f.dataset.mailOk===email) return true;
  const sug=mailSuggest(email), dom=email.split('@')[1];
  const exists=await mailDomainExists(dom);
  if(exists===false||sug){
    const el=$id('cl-err'); if(!el) return false;
    el.innerHTML=(exists===false?esc(T('cMailNo')(dom))+' ':'')+(sug?esc(T('cMailMean')(sug)):'')+
      `<span class="cl-mailfix">${sug?`<button type="button" class="btn sm pri" data-v="${esc(sug)}">${T('cMailFix')}</button>`:''}${exists===false?'':`<button type="button" class="btn sm" data-keep="1">${T('cMailKeep')}</button>`}</span>`;
    el.querySelectorAll('button').forEach(b=>b.onclick=()=>{ if(b.dataset.v){ f.email.value=b.dataset.v; f.dataset.mailOk=b.dataset.v; } else f.dataset.mailOk=email; el.textContent=''; f.requestSubmit?f.requestSubmit():f.querySelector('[type=submit]').click(); });
    return false;
  }
  f.dataset.mailOk=email; return true;
}
async function doSignup(ev){
  ev.preventDefault(); const f=ev.target, name=f.name.value.trim(), email=f.email.value.trim(), pass=f.pass.value, pid=f.player.value;
  if(!name){ formErr(T('cErrName')); return false; }
  if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)){ formErr(T('cErrEmail')); return false; }
  if(pass.length<6){ formErr(T('cErrShort')); return false; }
  if(pass!==f.pass2.value){ formErr(T('cErrMismatch')); return false; }
  const bday=bdayVal(f); if(!bday){ formErr(T('cErrBday')); return false; }
  formBusy(f,true); formErr('');
  if(!(await checkMail(f,email))){ formBusy(f,false); return false; }
  try{
    const cap=f.querySelector('.cl-cap'), captchaToken=window.CAPTCHA?await CAPTCHA.token(cap):undefined;
    if(captchaToken===null) throw new Error('captcha');
    const {data,error}=await C.sb.auth.signUp({email,password:pass,options:{emailRedirectTo:location.origin+'/?confirmed=1',data:{display_name:name,requested_player_id:pid||null,birthday:bday},...(captchaToken?{captchaToken}:{})}});
    if(window.CAPTCHA) CAPTCHA.reset(cap);
    if(error) throw error;
    if(!data.session){ f.innerHTML=`<div class="cl-sent"><div class="cl-sent-ic">📩</div><h3>${T('cSentT')}</h3><p>${T('cSentP')(esc(email))}</p><button type="button" class="btn pri" onclick="CL.close()">OK</button></div>`; return false; }
    closeModal(); await onSession(data.session,true);
    toast(pid?T('cReqSent'):T('cHello')(name.split(/\s+/)[0]));
  }catch(e){ formErr(errText(e)); }
  formBusy(f,false); return false;
}
async function logout(){
  closeMenu();
  try{ await C.sb.auth.signOut(); }catch(e){ console.warn(e); }
  await onSession(null,true);
  if(['me','admin'].includes(C.page)) location.hash='#rating';
}
async function onSession(session,force){
  const uid=session&&session.user?session.user.id:null, changed=uid!==(C.user?C.user.id:null);
  C.user=session?session.user:null;
  if(changed||force){ if(C.user){ await loadProfile(); await loadBday(); loadProfiles(true).then(renderAcct); } else { C.profile=null; C.bday=undefined; } }
  const wasFirst=!C.ready; C.ready=true; renderAcct();
  if(force||(changed&&(C.user||!wasFirst))||(wasFirst&&['me','admin','teams'].includes(C.page))) rerender();
  maybeWelcome(); setTimeout(maybeAskBday,1200);
}
function maybeWelcome(){
  if(C.welcomed||!C.ready||C.user||!siteLoaded()||S.demo||C.page==='live'||$id('cl-modal')) return;
  if(lsGet('sb.welcomed',false)){ C.welcomed=true; return; }
  C.welcomed=true; lsSet('sb.welcomed',true); auth('welcome');
}
/* ---------- День рождения (19.11.2026): таблица birthdays (ММ-ДД, без года), см. schema.sql 6f ---------- */
function bdaySel(md){
  const [m,d]=(md||'').split('-');
  return `<span class="bd-sel"><select name="bd_d" aria-label="${T('cDay')}"><option value="">${T('cDay')}</option>${[...Array(31)].map((_,i)=>{const v=String(i+1).padStart(2,'0');return `<option value="${v}" ${v===d?'selected':''}>${i+1}</option>`;}).join('')}</select>
    <select name="bd_m" aria-label="${T('cMonth')}"><option value="">${T('cMonth')}</option>${T('cMonths').map((n,i)=>{const v=String(i+1).padStart(2,'0');return `<option value="${v}" ${v===m?'selected':''}>${n}</option>`;}).join('')}</select></span>`;
}
function bdayVal(f){ const d=f.bd_d&&f.bd_d.value, m=f.bd_m&&f.bd_m.value; if(!d||!m) return null;
  const max=[31,29,31,30,31,30,31,31,30,31,30,31][+m-1]; return +d<=max?`${m}-${d}`:null; }
async function loadBday(){
  C.bday=undefined; if(!C.user) return;
  const {data,error}=await C.sb.from('birthdays').select('md').eq('user_id',C.user.id).maybeSingle();
  C.bday=error?'?':(data?data.md:null);   // '?' — таблицы ещё нет (SQL не выполнен): не спрашиваем
}
async function saveBday(ev){
  ev.preventDefault(); const f=ev.target, md=bdayVal(f);
  if(!md){ toast(T('cErrBday')); return false; }
  const {error}=await C.sb.from('birthdays').upsert({user_id:C.user.id,md,updated_at:new Date().toISOString()});
  if(error){ fail(error); return false; }
  C.bday=md; toast(T('cSaved')); if($id('cl-modal')&&f.closest('#cl-modal')) closeModal(); if(C.page==='me') mePage();
  if(window.glBdayRefresh) glBdayRefresh();
  return false;
}
function maybeAskBday(){
  if(!C.user||C.bday!==null||$id('cl-modal')||S.demo||C.page==='live') return;
  try{ if(sessionStorage.getItem('sb.bdAsked')) return; sessionStorage.setItem('sb.bdAsked','1'); }catch(e){}
  openModal(sheetHead(T('cBdayAsk'))+`<p class="cl-p">${T('cBdayAskTxt')}</p><form class="cl-form" onsubmit="return CL.saveBday(event)">${bdaySel('')}<span class="cl-hint">${T('cBdayHint')}</span>
    <div class="cl-btns"><button class="btn pri" type="submit">${T('cSave')}</button><button class="btn" type="button" onclick="CL.close()">${T('cLater')}</button></div></form>`);
}
const siteLoaded=()=>!!S.league&&Object.values(S.players||{}).length>0&&Object.values(S.players).every(p=>p.t);
function rerender(){ if(typeof route==='function'&&siteLoaded()){ const y=scrollY; route(); scrollTo(0,y); } }

/* ---------- Расписание и «буду / не буду» ---------- */
function whoChip(r,cls){ if(r.pid){ const p=S.players[r.pid]; return p?`<span class="who-chip ${cls} wa" title="${esc(pname(p))} · ${T('waMark')}">${av(p,'s')}<span>${esc(first(p))}</span></span>`:''; } const pr=C.profiles[r.user_id]||{}; return `<span class="who-chip ${cls}" title="${esc(personName(pr))}">${personAv(pr,'s')}<span>${esc(shortName(pr))}</span></span>`; }
// списки «будут / может быть / не будут»; имена отказавшихся видят игроки и админ, гости — только число
function whoGroups(yes,maybe,no){
  const g=(L,c,ic,lbl)=>L.length?`<div class="who-row ${c}"><span class="who-lbl">${ic} ${lbl} · ${L.length}</span><div class="who">${L.map(r=>whoChip(r,c)).join('')}</div></div>`:'';
  const noPart=canRsvp()?g(no,'n','✕',T('cNoL')):(no.length?`<span class="who-no">${T('cCountNo')(no.length)}</span>`:'');
  const h=g(yes,'y','✓',T('cYesL'))+g(maybe,'m','?',T('cMaybeL'))+noPart;
  return h?`<div class="who-groups">${h}</div>`:'';
}
// эмблема на карточке игры в особый день (дата по Баку → картинка)
const EV_BADGES={'2026-11-15':{src:'img/az-baseball-40.webp',alt:'Azərbaycanda beysbolun 40 ili · 1986–2026'}};
function evCard(e,compact){
  const R=C.rsvps.filter(r=>r.event_id===e.id), by=s=>R.filter(r=>r.status===s);
  // записанные админом из списка WhatsApp (без аккаунта) — к «будут», если игрок сам не отметился на сайте
  const sitePids=new Set(R.map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const waYes=(C.wa||[]).filter(w=>w.event_id===e.id&&!sitePids.has(w.player_id)&&S.players[w.player_id]).map(w=>({pid:w.player_id}));
  const yes=by('yes').concat(waYes), maybe=by('maybe'), no=by('no'), mine=C.user?(R.find(r=>r.user_id===C.user.id)||{}).status:null;
  const cx=e.status==='cancelled', can=!cx&&canRsvp(), pr=C.profile||{};
  const b=(s,l,c)=>`<button class="rsvp-b ${c} ${mine===s?'on':''}" ${can?'':'disabled'} onclick="CL.rsvp(${+e.id},'${s}')">${l}</button>`;
  // гости не решают, играть или нет: без кнопок, только кто придёт
  let hint='';
  if(!cx&&!can) hint=!C.user?`<button class="cl-link" onclick="CL.auth('login')">${T('cPlayerLogin')}</button>`
    :pr.requested_player_id&&!pr.player_id?T('cWaitApproval'):'';
  const badge=e.status==='cancelled'?null:EV_BADGES[new Date(e.starts_at).toLocaleDateString('sv-SE',{timeZone:'Asia/Baku'})];
  return `<div class="card ev ${cx?'cancelled':''} ${compact?'compact':''} ${badge?'ev-special':''}" data-ev="${+e.id}">${badge?`<div class="ev-in"><img class="ev-badge" src="${badge.src}" alt="${esc(badge.alt)}">`:''}<div class="ev-main">
    <div class="ev-head"><div class="ev-when">${compact?`<span class="eyebrow">${T('cNextOne')}</span>`:''}<b>${evWhen(e.starts_at)}</b>
      <span class="muted">${esc(e.place||'')}${e.note?` · ${esc(e.note)}`:''}</span>${!cx&&window.WX?WX.chip(e.starts_at):''}</div>
      ${cx?`<span class="ev-x">${T('cCancelled')}</span>`:`<div class="ev-count"><b>${yes.length}</b><span>${T('cComing')}</span></div>`}</div>
    ${cx?'':`${can?`<div class="rsvp">${b('yes','✓ '+T('cYes'),'y')}${b('maybe','? '+T('cMaybe'),'m')}${b('no','✕ '+T('cNo'),'n')}</div>`:''}
    ${hint?`<div class="ev-hint">${hint}</div>`:''}
    ${whoGroups(yes,maybe,no)}
    ${isAdmin()?`<div class="ev-adm">${yes.length>=4?`<button class="btn sm ev-teams" onclick="CL.toTeams(${+e.id})">⚖ ${T('cToTeams')}</button>`:''}<button class="btn sm" onclick="CL.waIn(${+e.id})">📥 ${T('waIn')}</button><button class="btn sm" onclick="CL.waOut(${+e.id})">📋 ${T('waOut')}</button></div>`:''}`}
  </div>${badge?'</div>':''}</div>`;
}
async function rsvp(eid,status){
  if(!canRsvp()) return;
  const uid=C.user.id, prev=C.rsvps.find(r=>r.event_id===eid&&r.user_id===uid);
  if(prev&&prev.status===status) return;
  const backup=C.rsvps.slice();
  C.rsvps=C.rsvps.filter(r=>!(r.event_id===eid&&r.user_id===uid)).concat([{event_id:eid,user_id:uid,status}]);
  drawWidgets();
  const {error}=await C.sb.from('rsvps').upsert({event_id:eid,user_id:uid,status,updated_at:new Date().toISOString()});
  if(error){ C.rsvps=backup; drawWidgets(); fail(error); }
}
function toTeams(eid){
  const ids=[...new Set(C.rsvps.filter(r=>r.event_id===eid&&r.status==='yes').map(r=>(C.profiles[r.user_id]||{}).player_id)
    .concat((C.wa||[]).filter(w=>w.event_id===eid&&!C.rsvps.some(r=>r.event_id===eid&&(C.profiles[r.user_id]||{}).player_id===w.player_id)).map(w=>w.player_id)))].filter(id=>id&&S.players[id]);
  lsSet(PRESENT_KEY,ids); try{ TM.sols=[]; }catch(e){} location.hash='#teams';
}

/* ---------- Список из WhatsApp ⇄ сайт (09.12.2026, только админ) ----------
   Вставка сообщения из группы («1. Сергей М.») → сопоставление имён с игроками (запоминаются в браузере)
   → записи в wa_rsvps (без аккаунтов). Отметки игроков на сайте не трогаются. Обратно — общий нумерованный список. */
const WA_ALIAS='sb.wa.alias', waNorm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-яəğıöşüç0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const WA_NICK={'даня':'данил','саша':'александр','серёжа':'сергей','сережа':'сергей','эмиль':'эмиль','эмилиен':'эмильен','эмилиан':'эмильен'};
function waMatch(raw){
  const k=waNorm(raw); if(!k) return null; const al=lsGet(WA_ALIAS,{}); if(al[k]) return al[k];
  const P=Object.values(S.players).filter(p=>!p.hidden), w=k.split(' '), f0=WA_NICK[w[0]]||w[0], li=(w[1]||'').replace(/\s/g,'');
  const nf=p=>[p.first_ru,p.first,p.first_az].map(waNorm), nl=p=>[p.last_ru,p.last,p.last_az].map(waNorm);
  let c=P.filter(p=>nf(p).includes(f0));
  if(li) { const byL=c.filter(p=>nl(p).some(l=>l&&l.startsWith(li))); if(byL.length) c=byL; }
  if(c.length===1) return c[0].id;
  if(!c.length){ const byLast=P.filter(p=>nl(p).includes(f0)); if(byLast.length===1) return byLast[0].id; }
  return null;
}
function waParseText(txt){
  const names=[]; for(const line of String(txt||'').split(/\r?\n/)){ const m=/^\s*\d{1,2}\s*[.)]\s*(.+?)\s*$/.exec(line); if(m&&m[1].replace(/[\s.\-–—_]/g,'')) names.push(m[1].replace(/[✅✔️☑️+]+$/u,'').trim()); }
  const d=/(\d{1,2})[./](\d{1,2})[./](\d{4})/.exec(txt||''); return {names,date:d?`${d[1].padStart(2,'0')}.${d[2].padStart(2,'0')}.${d[3]}`:null};
}
let WA_DRAFT=null;
function waIn(eid){
  if(!isAdmin()) return;
  openModal(sheetHead(T('waT'))+`<form class="cl-form wa-f" onsubmit="return CL.waParse(event,${+eid})"><p class="cl-p">${T('waHow')}</p>
    <textarea name="t" rows="12" class="wa-ta" placeholder="1. Сергей М.&#10;2. Фахри&#10;3. Фархад"></textarea><div class="cl-err" id="cl-err"></div>
    <button class="btn pri big" type="submit">${T('waParse')}</button></form>`);
  setTimeout(()=>{ const t=document.querySelector('.wa-ta'); if(t) t.focus(); },50);
}
function waParse(ev,eid){
  ev.preventDefault(); const {names,date}=waParseText(ev.target.t.value); if(!names.length){ formErr(T('waNone')); return false; }
  const e=(C.events||[]).find(x=>x.id===eid); const ed=e?new Date(e.starts_at).toLocaleDateString('ru-RU',{timeZone:'Asia/Baku',day:'2-digit',month:'2-digit',year:'numeric'}):'';
  const R=C.rsvps.filter(r=>r.event_id===eid), site=new Map(R.map(r=>[(C.profiles[r.user_id]||{}).player_id,r.status]));
  const cur=new Set((C.wa||[]).filter(w=>w.event_id===eid).map(w=>w.player_id));
  WA_DRAFT={eid,rows:names.map(n=>({raw:n,pid:waMatch(n)}))};
  const P=Object.values(S.players).filter(p=>!p.hidden).sort((a,b)=>pname(a).localeCompare(pname(b),'ru'));
  const opts=sel=>`<option value="">${T('waPick')}</option><option value="-" ${sel==='-'?'selected':''}>✕ ${T('waSkip')}</option>`+P.map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${esc(pname(p))}</option>`).join('');
  const st=pid=>!pid?'':site.has(pid)?`<span class="wa-st s">${T('waOnSite')}</span>`:cur.has(pid)?`<span class="wa-st h">${T('waHas')}</span>`:`<span class="wa-st n">${T('waNew')}</span>`;
  const gone=[...cur].filter(pid=>!WA_DRAFT.rows.some(r=>r.pid===pid));
  openModal(sheetHead(T('waT'))+`<form class="cl-form wa-f" onsubmit="return CL.waSave(event)">
    ${date&&ed&&date!==ed?`<p class="wa-warn">${T('waDate')(date,ed)}</p>`:''}
    <div class="wa-rows">${WA_DRAFT.rows.map((r,i)=>`<div class="wa-row"><span class="wa-raw">${i+1}. ${esc(r.raw)}</span><select name="p${i}" class="${r.pid?'':'need'}" onchange="this.className=this.value?'':'need'">${opts(r.pid)}</select>${st(r.pid)}</div>`).join('')}</div>
    ${gone.length?`<p class="cl-p wa-gone-h">${T('waRemove')}</p>${gone.map(pid=>`<label class="wa-gone"><input type="checkbox" name="g_${esc(pid)}" checked> ${esc(pname(S.players[pid]))}</label>`).join('')}`:''}
    <div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('waSave')}</button></form>`);
  return false;
}
async function waSave(ev){
  ev.preventDefault(); const f=ev.target, D=WA_DRAFT; if(!D||!isAdmin()) return false;
  const eid=D.eid, al=lsGet(WA_ALIAS,{}), want=new Set();
  D.rows.forEach((r,i)=>{ const v=f[`p${i}`].value; if(v&&v!=='-'){ want.add(v); al[waNorm(r.raw)]=v; } else if(v==='-') al[waNorm(r.raw)]=undefined; });
  lsSet(WA_ALIAS,JSON.parse(JSON.stringify(al)));
  const sitePids=new Set(C.rsvps.filter(r=>r.event_id===eid).map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const cur=new Set((C.wa||[]).filter(w=>w.event_id===eid).map(w=>w.player_id));
  const add=[...want].filter(p=>!cur.has(p)&&!sitePids.has(p));
  const del=[...f.querySelectorAll('input[type=checkbox][name^="g_"]')].filter(x=>x.checked).map(x=>x.name.slice(2));
  formBusy(f,true);
  if(add.length){ const {error}=await C.sb.from('wa_rsvps').upsert(add.map(player_id=>({event_id:eid,player_id})),{onConflict:'event_id,player_id',ignoreDuplicates:true});
    if(error){ formBusy(f,false); formErr(/relation|does not exist|schema cache/i.test(error.message||'')?T('waOff'):errText(error)); return false; } }
  if(del.length){ const {error}=await C.sb.from('wa_rsvps').delete().eq('event_id',eid).in('player_id',del); if(error){ formBusy(f,false); formErr(errText(error)); return false; } }
  const now=new Date().toISOString();
  C.wa=(C.wa||[]).filter(w=>!(w.event_id===eid&&del.includes(w.player_id))).concat(add.map(player_id=>({event_id:eid,player_id,created_at:now})));
  WA_DRAFT=null; closeModal(); drawWidgets(); toast(T('waSaved')(add.length,del.length)); return false;
}
async function waOut(eid){
  if(!isAdmin()) return; const e=(C.events||[]).find(x=>x.id===eid); if(!e) return;
  const R=C.rsvps.filter(r=>r.event_id===eid&&r.status==='yes').sort((a,b)=>String(a.updated_at||'').localeCompare(String(b.updated_at||'')));
  const sitePids=new Set(C.rsvps.filter(r=>r.event_id===eid).map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const ppl=R.map(r=>{ const pr=C.profiles[r.user_id]||{}; const p=plOf(pr); return p?{p}:{n:pr.display_name||'—'}; })
    .concat((C.wa||[]).filter(w=>w.event_id===eid&&!sitePids.has(w.player_id)&&S.players[w.player_id]).map(w=>({p:S.players[w.player_id]})));
  const ru=p=>p.first_ru||p.first, dup=p=>Object.values(S.players).filter(x=>ru(x)===ru(p)).length>1; // «Сергей М.» как в группе
  const nm=x=>x.p?ru(x.p)+(dup(x.p)&&(x.p.last_ru||x.p.last)?' '+(x.p.last_ru||x.p.last)[0]+'.':''):x.n;
  const d=new Date(e.starts_at), day=d.toLocaleDateString('ru-RU',{timeZone:'Asia/Baku',weekday:'long'}), date=d.toLocaleDateString('ru-RU',{timeZone:'Asia/Baku',day:'2-digit',month:'2-digit',year:'numeric'}), tm=d.toLocaleTimeString('ru-RU',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit'}).replace(':','.');
  const n=Math.max(20,ppl.length);
  const txt=['Salamlar','Softball Azerbaijan,',`${day[0].toUpperCase()+day.slice(1)}, ${date} в ${tm}`,`«${e.place||'Amiradjan Stadium'}»`,'',...Array.from({length:n},(_,i)=>`${i+1}. ${ppl[i]?nm(ppl[i]):''}`.trimEnd())].join('\n');
  try{ await navigator.clipboard.writeText(txt); toast(T('waCopied')); }catch(err){ prompt('',txt); }
}

/* ---------- Блоки на главной и на странице «Игры» ---------- */
function teamSpan(d,k){ const t=(d.teams||{})[k]||{}; return `<span class="lv-tn"><i style="background:${okColor(t.color)}"></i>${esc(t.name||k)}</span>`; }
const outsDots=n=>`<span class="lv-outs">${[0,1,2].map(i=>`<i class="${i<(n||0)?'on':''}"></i>`).join('')}</span>`;
function liveCard(){
  const r=C.live, vid=videoOn();
  if(vid&&!(r&&isLiveNow(r))) return `<a class="card lv-mini on" href="#live"><span class="lv-tag on"><i></i>${T('cLivePill')}</span><span class="lv-t">🎥 ${T('cVideo')}</span><span class="lv-go">${T('cWatchLive')} →</span></a>`;
  if(!r) return ''; const live=isLiveNow(r); if(!live&&!isRecentFinal(r)) return '';
  const d=r.data||{}, s=d.score||{};
  return `<a class="card lv-mini ${live?'on':''}" href="#live"><span class="lv-tag ${live?'on':''}">${live?`<i></i>${T('cLivePill')}`:T('cFinal')}</span>
    <span class="lv-t">${teamSpan(d,'A')}<b>${s.A??0}</b><em>:</em><b>${s.B??0}</b>${teamSpan(d,'B')}</span>
    ${live?`<span class="lv-inn">${d.top==null?T('cInnL'):d.top?'▲':'▼'} ${d.inning||1} ${d.outs==null?'':outsDots(d.outs)}</span>`:''}<span class="lv-go">${T('cWatchLive')} →</span></a>`;
}
// мини-карточка «Следующая игра» в футере (15.12.2026): дата, погода, сколько идут, кнопка «Буду»
function drawFootNext(){
  const el=$id('foot-next'); if(!el) return;
  if(C.events==null){ el.innerHTML=''; return; }
  const e=(C.events||[]).find(x=>x.status!=='cancelled');
  if(!e){ el.innerHTML=`<div class="fn-card fn-wait"><span class="fn-k">${T('cNextOne')}</span><b>⏳ ${T('cAwait')}</b></div>`; return; }
  const R=C.rsvps.filter(r=>r.event_id===e.id), sitePids=new Set(R.map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const yes=R.filter(r=>r.status==='yes').length+(C.wa||[]).filter(w=>w.event_id===e.id&&!sitePids.has(w.player_id)&&S.players[w.player_id]).length;
  const mine=C.user?(R.find(r=>r.user_id===C.user.id)||{}).status:null, can=canRsvp();
  el.innerHTML=`<div class="fn-card"><span class="fn-k">⚾ ${T('cNextOne')}</span><b class="fn-when">${evWhen(e.starts_at)}</b>
    <div class="fn-row">${window.WX?WX.chip(e.starts_at):''}<span class="fn-cnt"><b>${yes}</b> ${T('cComing')}</span></div>
    ${can?(mine==='yes'?`<span class="fn-on">✓ ${T('cYes')}</span>`:`<button class="fn-btn" onclick="CL.rsvp(${+e.id},'yes')">✓ ${T('cYes')}</button>`)
      :`<a class="fn-btn ghost" href="#rating" onclick="setTimeout(()=>{const n=document.getElementById('cl-next');n&&n.scrollIntoView({behavior:'smooth',block:'center'})},300)">${T('cNextOne')} →</a>`}</div>`;
}
function drawWidgets(){
  drawFootNext();
  const top=$id('cl-next'); if(top){ const e=(C.events||[]).find(x=>x.status!=='cancelled')||(C.events||[])[0];
    // игры пока нет — так и пишем: ждём подтверждения
    top.innerHTML=e?evCard(e,true):C.events==null?'':`<div class="card ev compact ev-wait"><div class="ev-when"><span class="eyebrow">${T('cNextOne')}</span><b>⏳ ${T('cAwait')}</b></div>${isAdmin()?`<a class="btn sm" href="#admin">+ ${T('cAwaitAdm')}</a>`:''}</div>`; }
  const sc=$id('cl-sched'); if(sc){
    sc.innerHTML=C.events==null?'':`<div class="section-title" style="margin-top:0"><h2>${T('cNext')}</h2></div>`+
      (C.events.length?`<div class="ev-list">${C.events.map(e=>evCard(e,false)).join('')}</div>`:`<div class="card empty" style="margin-top:0">${T('cNoEvents')}</div>`);
  }
  if(C.page==='admin'&&$id('adm-ev')) drawAdminEvents();
  if(window.WX&&WX.drawSec) WX.drawSec();
}
function afterRoute(){
  const h=(location.hash||'').slice(1), i=h.indexOf('-'), page=i<0?h:h.slice(0,i), id=i<0?'':decodeURIComponent(h.slice(i+1));
  const FR=window.FEATURE_ROUTES||{}, isHome=!['player','game','games'].includes(page)&&!FR[page];
  C.page=isHome?'home':page;
  document.querySelectorAll('nav a').forEach(a=>{ if(['me','admin','live'].includes(page)) a.classList.remove('active'); });
  if(!C.ok||!siteLoaded()) return;
  const A=app();
  if(isHome){ A.insertAdjacentHTML('afterbegin',`<div id="cl-livecard">${liveCard()}</div><div id="cl-next"></div>`); }
  if(page==='games'){ A.insertAdjacentHTML('afterbegin',`<div id="cl-sched" class="cl-sched"></div>`); }
  if(isHome||page==='games'){ drawWidgets(); loadEvents().then(drawWidgets); }
  else if(C.events==null) loadEvents().then(drawFootNext); else drawFootNext(); // «Следующая игра» в футере — на любой странице
  // кнопка «Назад» на страницах игрока и игры
  if(['player','game'].includes(page)) A.insertAdjacentHTML('afterbegin',`<button class="back-btn" onclick="CL.back('${page==='game'?'#games':'#rating'}')">← ${T('cBack')}</button>`);
  if(page==='game'&&id&&S.games.some(g=>g.id===id)) A.insertAdjacentHTML('beforeend',commentsBlock('game:'+id));
  if(page==='player'&&id&&S.players[id]) A.insertAdjacentHTML('beforeend',commentsBlock('player:'+id));
  A.querySelectorAll('[data-cm]').forEach(el=>loadComments(el.dataset.cm));
  maybeWelcome();
}

/* ---------- Онлайн-счёт ---------- */
function diamondSVG(bases){
  const pts=[[150,78],[100,28],[50,78]], lbl=[[150,108],[100,14],[50,108]];
  let s=`<svg class="lv-dia" viewBox="0 0 200 140" aria-hidden="true"><path d="M100 128 L150 78 L100 28 L50 78 Z" fill="rgba(31,95,191,.05)" stroke="#B9C6DA" stroke-width="2"/>
    <path d="M92 124 h16 v6 l-8 7 l-8 -7 z" fill="#10233F"/>`;
  pts.forEach(([x,y],i)=>{ const on=bases&&bases[i];
    s+=`<rect x="${x-10}" y="${y-10}" width="20" height="20" transform="rotate(45 ${x} ${y})" fill="${on?'#1F5FBF':'#FFFFFF'}" stroke="${on?'#1F5FBF':'#8A99B0'}" stroke-width="2"/>`;
    if(on) s+=`<text x="${lbl[i][0]}" y="${lbl[i][1]}" text-anchor="middle" fill="#10233F" font-size="12" font-weight="700">${esc(plShort(on))}</text>`; });
  return s+'</svg>';
}
function playLabel(p){
  const L=T('cPl');
  return p.type==='pa'?(L[p.result]||p.result):p.type==='sb'?L.SB:p.type==='adv'?L.ADV:p.type==='runout'?L.RO:p.type==='endhalf'?L.EH:p.type==='end'?L.END:'';
}
function lineToday(b){
  if(!b||!b.PA) return T('cFirstPA');
  const x=[`${b.H}/${b.AB}`]; if(b.HR) x.push(`${b.HR} HR`); if(b.RBI) x.push(`${b.RBI} RBI`); if(b.BB) x.push(`${b.BB} BB`); if(b.K) x.push(`${b.K} K`);
  return `${T('cTodayL')}: ${x.join(', ')}`;
}
function liveMain(){
  const r=C.live, d=r.data||{}, live=isLiveNow(r), fin=r.status==='final'||!!d.over;
  const s=d.score||{A:0,B:0}, tm=d.teams||{}, k=d.batting||(d.src==='board'?null:'A');
  const win=fin?(s.A>s.B?'A':s.B>s.A?'B':null):null;
  const tmBox=x=>{const t=tm[x]||{}; return `<div class="lv-tm ${live&&k===x?'bat':''} ${win===x?'win':''}"><i style="background:${okColor(t.color)}"></i><span>${esc(t.name||x)}</span><b>${s[x]??0}</b></div>`;};
  let h=`<div class="card lv-board"><div class="lv-status"><span class="lv-tag ${live?'on':''}">${live?`<i></i>${T('cLivePill')}`:fin?T('cFinal'):T('cPaused')}</span>
      <span class="muted">${/^\d{4}-\d\d-\d\d$/.test(r.id)?fmtDate(r.id):esc(r.id)}${d.venue?` · ${esc(d.venue)}`:''}</span></div>
    <div class="lv-score">${tmBox('A')}<div class="lv-mid">${live?`<b>${d.top==null?`<small class="lv-innl">${T('cInnL')}</small>`:d.top?'▲':'▼'} ${d.inning||1}</b>${d.outs==null?'':outsDots(d.outs)}`:`<b>${T('cFinalShort')}</b>`}</div>${tmBox('B')}</div></div>`;
  const box=d.box||[], bx=(id,t)=>box.find(b=>b.player===id&&b.team===t);
  if(live&&d.batter){
    const b=bx(d.batter,k), p=S.players[d.batter];
    h+=`<div class="lv-sit"><div class="card lv-field">${diamondSVG(d.bases)}</div>
      <div class="card lv-bat"><span class="eyebrow">${T('cAtBat')} · ${esc((tm[k]||{}).name||'')}</span>
        <div class="lv-who">${p?av(p,'m'):''}<div><b>${esc(plName(d.batter))}</b><span>${p?`#${p.number} · `:''}${esc(lineToday(b))}</span></div>${b&&b.PA?rt(rating(b,false)):''}</div>
        ${d.next?`<div class="lv-deck">${T('cOnDeck')}: <b>${esc(plName(d.next))}</b></div>`:''}</div></div>`;
  }
  else if(live&&d.bases&&d.bases.some(Boolean)) h+=`<div class="lv-sit"><div class="card lv-field">${diamondSVG(d.bases)}</div></div>`; // табло (board/): без отбивающего — только базы
  const n=Math.max((d.line&&d.line.A||[]).length,(d.line&&d.line.B||[]).length,1), pad=a=>Array.from({length:n},(_,i)=>(a||[])[i]??(i<(a||[]).length?0:''));
  const pg={teams:{A:{name:esc((tm.A||{}).name||'A'),color:okColor((tm.A||{}).color)},B:{name:esc((tm.B||{}).name||'B'),color:okColor((tm.B||{}).color)}},
    linescore:{A:pad(d.line&&d.line.A),B:pad(d.line&&d.line.B)},score:{A:s.A??0,B:s.B??0},winner:win};
  h+=`<div class="card lv-ls tablewrap">${linescore(pg)}</div>`;
  const plays=(d.plays||[]).filter(p=>p.type!=='mark').slice(-12).reverse();
  if(plays.length){
    h+=`<div class="section-title"><h2>${T('cPlays')}</h2><span class="hint">${T('cUpdated')} ${hm(new Date(r.updated_at))}</span></div><div class="card lv-plays">`+
      plays.map(p=>`<div class="lv-play ${p.runs?'run':''}"><span class="lp-inn">${p.top?'▲':'▼'}${p.inning}</span><span class="lp-what"><b>${esc(playLabel(p))}</b>${p.player?` · ${esc(plName(p.player))}`:''}${p.runs?` <em>+${p.runs} ${T('cRuns')}</em>`:''}</span><span class="lp-sc">${p.score?`${p.score.A}:${p.score.B}`:''}</span></div>`).join('')+'</div>';
  }
  if(box.some(b=>b.PA||b.PO||b.A)){
    h+=`<div class="section-title"><h2>${T('cLiveBox')}</h2><span class="hint">⚡ ${T('cLiveRt')}</span></div><div class="lv-boxes">`;
    for(const t of ['A','B']){
      const order=(d.lineup&&d.lineup[t])||[], rows=box.filter(b=>b.team===t).sort((a,b)=>order.indexOf(a.player)-order.indexOf(b.player));
      h+=`<div class="card tablewrap"><table class="lb lv-bx"><thead><tr><th class="l"><span class="tbar" style="background:${okColor((tm[t]||{}).color)}"></span>${esc((tm[t]||{}).name||t)}</th><th>AB</th><th>H</th><th>HR</th><th>RBI</th><th>R</th><th>BB</th><th>K</th><th>⚡</th></tr></thead><tbody>`+
        rows.map(b=>`<tr class="${live&&d.batter===b.player&&k===t?'atbat':''}"><td class="l">${esc(plShort(b.player))} <span class="muted">${esc(b.pos||'')}</span></td><td>${b.AB}</td><td>${b.H}</td><td>${b.HR}</td><td>${b.RBI}</td><td>${b.R}</td><td>${b.BB}</td><td>${b.K}</td><td>${b.PA||b.PO||b.A||b.E?rt(rating(b,fin&&win===t)):'–'}</td></tr>`).join('')+'</tbody></table></div>';
    }
    h+='</div>';
  }
  return h;
}
function drawLive(){
  const m=$id('lv-main'); if(!m) return;
  if(!C.live||(videoOn()&&!isLiveNow(C.live)&&!isRecentFinal(C.live))){ m.innerHTML=videoOn()?'':noLiveHTML(); return; }
  m.innerHTML=liveMain();
  const cm=$id('lv-cm'), t='live:'+C.live.id;
  if(cm&&cm.dataset.t!==t){ cm.dataset.t=t; cm.innerHTML=commentsBlock(t); loadComments(t); }
}
function noLiveHTML(){
  const e=(C.events||[]).find(x=>x.status!=='cancelled');
  return `<div class="card empty lv-none"><div class="lv-none-ic">⚾</div><h2>${T('cNoLive')}</h2><p>${T('cNoLiveTxt')}</p></div>${e?evCard(e,true):''}`;
}
function livePage(){
  C.page='live';
  if(!C.ok){ app().innerHTML=notReady(); return; }
  app().innerHTML=`<div class="pagehead"><span class="eyebrow">${S.league||''}</span><h1>${T('cLive')}</h1></div><div id="lv-video"></div><div id="lv-main"><div class="loading">…</div></div><div id="lv-cm"></div>`;
  drawVideo(); drawLive(); loadLive(); loadVideo(); if(C.events==null) loadEvents().then(()=>{ if(!C.live) drawLive(); });
}

const notReady=()=>C.failed?`<div class="card empty">${T('cOffline')}</div>`:`<div class="loading">…</div>`;

/* ---------- Комментарии ---------- */
function commentsBlock(t){
  return `<div class="section-title"><h2>${T('cComments')}</h2></div><div class="card cm" data-cm="${esc(t)}"><div class="cm-list"><div class="muted cm-empty">…</div></div>${commentForm(t)}</div>`;
}
function commentForm(t){
  if(!C.user) return `<div class="cm-login"><button class="btn sm" onclick="CL.auth('login')">${T('cLoginToComment')}</button></div>`;
  return `<form class="cm-form" onsubmit="return CL.sendComment(event,'${esc(t)}')">${personAv(C.profile,'s')}<textarea name="body" maxlength="1000" rows="1" placeholder="${T('cWrite')}" oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px'" onkeydown="if(event.key==='Enter'&&(event.ctrlKey||event.metaKey))this.form.requestSubmit()"></textarea><button class="btn pri sm" type="submit">${T('cSend')}</button></form>`;
}
async function loadComments(t){
  const {data,error}=await C.sb.from('comments').select('id,target,user_id,body,created_at').eq('target',t).order('created_at',{ascending:true}).limit(300);
  if(error){ console.warn('[club] comments',error); return; }
  C.cm[t]=data||[];
  const need=(data||[]).some(c=>!C.profiles[c.user_id]); if(need) await loadProfiles(true);
  drawComments(t);
}
function drawComments(t){
  document.querySelectorAll('[data-cm]').forEach(el=>{
    if(el.dataset.cm!==t) return; const L=C.cm[t]||[], list=el.querySelector('.cm-list');
    list.innerHTML=L.length?L.map(c=>{ const pr=C.profiles[c.user_id]||{}, mine=C.user&&c.user_id===C.user.id;
      return `<div class="cm-item">${personAv(pr,'s')}<div class="cm-b"><div class="cm-h"><b>${esc(personName(pr))}</b>${pr.role&&pr.role!=='guest'?roleBadge(pr.role):''}<span class="muted">${whenShort(c.created_at)}</span>
        ${mine||isAdmin()?`<button class="cm-del" onclick="CL.delComment(${+c.id},'${esc(t)}')" title="${T('cDelete')}">×</button>`:''}</div><div class="cm-t">${esc(c.body).replace(/\n/g,'<br>')}</div></div></div>`; }).join('')
      :`<div class="muted cm-empty">${T('cNoComments')}</div>`;
  });
}
async function sendComment(ev,t){
  ev.preventDefault(); const f=ev.target, body=f.body.value.trim(); if(!body||!C.user) return false;
  const btn=f.querySelector('button'); btn.disabled=true;
  const {error}=await C.sb.from('comments').insert({target:t,user_id:C.user.id,body});
  btn.disabled=false;
  if(error){ const m=String(error.message||''); if(/cm_slow/.test(m)) toast(T('cmSlow')); else if(/cm_links/.test(m)) toast(T('cmNoLinks')); else fail(error); return false; }
  f.body.value=''; f.body.style.height=''; loadComments(t); return false;
}
async function delComment(id,t){
  if(!confirm(T('cDelQ'))) return;
  const {error}=await C.sb.from('comments').delete().eq('id',id);
  if(error){ fail(error); return; } loadComments(t);
}

/* ---------- Профиль ---------- */
function mePage(){
  C.page='me';
  if(!C.ok){ app().innerHTML=notReady(); return; }
  if(!C.ready){ app().innerHTML=`<div class="loading">…</div>`; return; }
  if(!C.user){ app().innerHTML=`<div class="card empty cl-out"><h2>${T('cNotLogged')}</h2><p>${T('cNotLoggedTxt')}</p><div class="cl-btns"><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button><button class="btn" onclick="CL.auth('signup')">${T('cSignup')}</button></div></div>`; return; }
  const pr=C.profile||{}, p=plOf(pr), req=pr.requested_player_id&&S.players[pr.requested_player_id];
  let h=`<div class="card me-head">${personAv(pr,'xl')}<div><span class="eyebrow">${T('cProfile')}</span><h1>${esc(personName(pr))}</h1><div class="me-sub">${roleBadge(pr.role)}<span class="muted">${esc(C.user.email||'')}</span></div></div></div>
    <div class="me-grid">
    <div class="card me-card"><h3>${T('cName')}</h3><form class="cl-row" onsubmit="return CL.saveName(event)"><input name="name" maxlength="40" value="${esc(pr.display_name||'')}" required><button class="btn sm" type="submit">${T('cSave')}</button></form></div>
    ${C.bday!=='?'?`<div class="card me-card"><h3>${T('cBday')}</h3><form class="cl-row" onsubmit="return CL.saveBday(event)">${bdaySel(C.bday||'')}<button class="btn sm" type="submit">${T('cSave')}</button></form><span class="cl-hint">${T('cBdayHint')}</span></div>`:''}
    ${!p?`<div class="card me-card me-photo"><h3>${T('cPhoto')}</h3><div class="me-ph-row">${personAv(pr,'xl')}<div class="me-ph-btns"><label class="btn sm pri me-ph-up"><input type="file" accept="image/*" hidden onchange="CL.photo(this)"><span>${T(pr.avatar_url?'cPhotoChange':'cPhotoPick')}</span></label>${pr.avatar_url?`<button type="button" class="btn sm" onclick="CL.photoDel()">${T('cPhotoDel')}</button>`:''}</div></div><span class="cl-hint">${T('cPhotoHint')}</span></div>`:''}
    <div class="card me-card"><h3>${T('cPlayerL')}</h3>`;
  if(p) h+=`<a class="me-pl" href="#player-${esc(p.id)}">${av(p,'m')}<div><b>${esc(pname(p))}</b><span>#${p.number} · ${T('cLinked')}</span></div></a>`;
  else if(req) h+=`<p class="cl-p">${T('cPending')(`#${req.number} ${esc(pname(req))}`)}</p><button class="btn sm" onclick="CL.request(null)">${T('cCancelReq')}</button>`;
  else h+=`<form class="cl-row" onsubmit="return CL.request(this.player.value)"><select name="player">${playerOptions('')}</select><button class="btn sm" type="submit">${T('cSendReq')}</button></form><span class="cl-hint">${T('cIAmHint')}</span>${I18N[LANG].jnNotListed?`<a class="cl-hint cl-join" href="#join">${T('jnNotListed')}</a>`:''}`;
  h+=`</div><div class="card me-card"><h3>${T('cChangePass')}</h3><form class="cl-row cl-col" onsubmit="return CL.changePass(event)"><input name="pass" type="password" autocomplete="new-password" minlength="6" placeholder="${T('cNewPass')} · ${T('cPassHint')}" required><input name="pass2" type="password" autocomplete="new-password" minlength="6" placeholder="${T('cPass2')}" required><button class="btn sm" type="submit">${T('cSave')}</button></form></div>
    </div><button class="btn me-out" onclick="CL.logout()">${T('cLogout')}</button>`;
  app().innerHTML=h;
  if(window.DUES&&C.profile&&C.profile.player_id) DUES.mine().then(x=>{ const g=document.querySelector('.me-grid'); if(x&&g&&C.page==='me') g.insertAdjacentHTML('beforeend',x); });
  if(!C.profAt) loadProfiles().then(()=>{ if(C.page==='me'&&!p&&!req) { const s=app().querySelector('select[name=player]'); if(s) s.innerHTML=playerOptions(''); } });
}
// фото профиля гостя: квадрат 256×256 JPEG по центру, в хранилище avatars/<uid>/<время>.jpg (25.11.2026)
const AV_BUCKET='avatars';
function avPath(url){ const m=/\/object\/public\/avatars\/(.+)$/.exec(url||''); return m?decodeURIComponent(m[1]):null; }
async function shrink(file){
  let img; try{ img=await createImageBitmap(file,{imageOrientation:'from-image'}); }
  catch(e){ img=await new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=URL.createObjectURL(file); }); }
  const w=img.width||img.naturalWidth, h=img.height||img.naturalHeight, m=Math.min(w,h), S=256;
  const c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d');
  x.imageSmoothingQuality='high'; x.drawImage(img,(w-m)/2,(h-m)/2,m,m,0,0,S,S);
  return await new Promise(ok=>c.toBlob(ok,'image/jpeg',.86));
}
async function photo(inp){
  const f=inp.files&&inp.files[0]; inp.value=''; if(!f||!C.user) return;
  const lbl=document.querySelector('.me-ph-up span'), old=lbl&&lbl.textContent; if(lbl) lbl.textContent=T('cPhotoBusy');
  try{
    const blob=await shrink(f); if(!blob) throw new Error('canvas');
    const path=`${C.user.id}/${Date.now()}.jpg`;
    const up=await C.sb.storage.from(AV_BUCKET).upload(path,blob,{contentType:'image/jpeg',cacheControl:'31536000',upsert:false});
    if(up.error){ console.warn('[club] avatar',up.error); toast(/bucket|not found/i.test(up.error.message||'')?T('cPhotoOff'):T('cPhotoErr')); if(lbl) lbl.textContent=old; return; }
    const url=C.sb.storage.from(AV_BUCKET).getPublicUrl(path).data.publicUrl, prev=avPath(C.profile.avatar_url);
    const {error}=await C.sb.from('profiles').update({avatar_url:url}).eq('id',C.user.id);
    if(error){ await C.sb.storage.from(AV_BUCKET).remove([path]); console.warn('[club] avatar_url',error); toast(/avatar_url|column/i.test(error.message||'')?T('cPhotoOff'):T('cPhotoErr')); if(lbl) lbl.textContent=old; return; }
    if(prev) C.sb.storage.from(AV_BUCKET).remove([prev]).catch(()=>{});
    C.profile.avatar_url=url; C.profiles[C.user.id]=C.profile; renderAcct(); mePage(); toast(T('cSaved'));
  }catch(e){ console.warn('[club] avatar',e); toast(T('cPhotoErr')); if(lbl) lbl.textContent=old; }
}
async function admPhotoDel(uid){
  const pr=C.profiles[uid]; if(!isAdmin()||!pr||!pr.avatar_url||!confirm(T('cPhotoDelQ'))) return;
  const prev=avPath(pr.avatar_url);
  const {error}=await C.sb.from('profiles').update({avatar_url:null}).eq('id',uid);
  if(error){ fail(error); return; }
  if(prev) C.sb.storage.from(AV_BUCKET).remove([prev]).catch(()=>{});
  pr.avatar_url=null; drawAdminUsers(); toast(T('cSaved'));
}
async function photoDel(){
  if(!C.user||!C.profile.avatar_url||!confirm(T('cPhotoDelQ'))) return;
  const prev=avPath(C.profile.avatar_url);
  const {error}=await C.sb.from('profiles').update({avatar_url:null}).eq('id',C.user.id);
  if(error){ fail(error); return; }
  if(prev) C.sb.storage.from(AV_BUCKET).remove([prev]).catch(()=>{});
  C.profile.avatar_url=null; C.profiles[C.user.id]=C.profile; renderAcct(); mePage(); toast(T('cSaved'));
}
async function saveName(ev){
  ev.preventDefault(); const v=ev.target.name.value.trim(); if(!v) return false;
  const {error}=await C.sb.from('profiles').update({display_name:v}).eq('id',C.user.id);
  if(error){ fail(error); return false; }
  C.profile.display_name=v; C.profiles[C.user.id]=C.profile; renderAcct(); mePage(); toast(T('cSaved')); return false;
}
async function request(pid){
  const {error}=await C.sb.from('profiles').update({requested_player_id:pid||null}).eq('id',C.user.id);
  if(error){ fail(error); return false; }
  C.profile.requested_player_id=pid||null; C.profiles[C.user.id]=C.profile; mePage(); if(pid) toast(T('cReqSent')); return false;
}
async function changePass(ev){
  ev.preventDefault(); const f=ev.target, v=f.pass.value; if(v.length<6){ toast(T('cErrShort')); return false; }
  if(v!==f.pass2.value){ toast(T('cErrMismatch')); f.pass2.focus(); return false; }
  const {error}=await C.sb.auth.updateUser({password:v});
  if(error){ fail(error); return false; }
  f.pass.value=''; f.pass2.value=''; toast(T('cPassChanged')); return false;
}

/* ---------- Админка ---------- */
const ADM={users:null,events:null,rsvps:[]};
async function adminPage(){
  C.page='admin';
  if(!C.ok){ app().innerHTML=notReady(); return; }
  if(!C.ready){ app().innerHTML=`<div class="loading">…</div>`; return; }
  if(!isAdmin()){ app().innerHTML=`<div class="card empty">${T('cErrPerm')}</div>`; return; }
  const d=new Date(Date.now()+864e5), pre=lsGet('sb.prefillDate',null), ymd=pre||`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  if(pre) lsSet('sb.prefillDate',null);
  app().innerHTML=`<div class="pagehead"><span class="eyebrow">${S.league||''}</span><h1>${T('cAdminTitle')}</h1></div>
    <div class="section-title" style="margin-top:0"><h2>${T('cRequests')}</h2></div><div id="adm-req"><div class="loading">…</div></div>
    <div class="section-title"><h2>${T('cSchedule')}</h2></div>
    <form class="card adm-add" onsubmit="return CL.addEvent(event)">
      <label>${T('cDate')}<input type="date" name="date" value="${ymd}" required></label>
      <label>${T('cTime')}<input type="time" name="time" value="08:00" required></label>
      <label>${T('cPlace')}<input name="place" value="Əmircan" maxlength="80" required></label>
      <label class="wide">${T('cNote')}<input name="note" maxlength="200" placeholder="${T('cNotePh')}"></label>
      <button class="btn pri" type="submit">+ ${T('cAddEvent')}</button></form>
    <div id="adm-ev"></div>
    <div class="section-title"><h2>${T('cLiveAdmin')}</h2></div><div id="adm-live"></div>
    <div class="section-title"><h2>${T('cUsers')}</h2></div><div id="adm-users"><div class="loading">…</div></div>`;
  if(pre){ const f=document.querySelector('.adm-add'); if(f){ f.scrollIntoView({block:'center'}); f.classList.add('flash'); } }
  drawAdminLive(); loadVideo(); await Promise.all([admLoadUsers(),admLoadEvents()]);
}
async function admLoadUsers(){
  const {data,error}=await C.sb.rpc('admin_users');
  if(error){ fail(error); return; }
  ADM.users=data||[]; ADM.users.forEach(u=>{ C.profiles[u.id]={...(C.profiles[u.id]||{}),id:u.id,display_name:u.display_name,role:u.role,player_id:u.player_id,requested_player_id:u.requested_player_id}; });
  renderAcct(); drawAdminUsers();
}
async function admLoadEvents(){
  const since=new Date(Date.now()-21*864e5).toISOString();
  const {data,error}=await C.sb.from('events').select('*').gte('starts_at',since).order('starts_at',{ascending:false}).limit(40);
  if(error){ fail(error); return; }
  ADM.events=data||[];
  const ids=ADM.events.map(e=>e.id);
  ADM.rsvps=ids.length?((await C.sb.from('rsvps').select('event_id,user_id,status').in('event_id',ids)).data||[]):[];
  drawAdminEvents();
}
function drawAdminEvents(){
  const el=$id('adm-ev'); if(!el||!ADM.events) return;
  if(!ADM.events.length){ el.innerHTML=`<div class="card empty" style="margin-top:12px">${T('cNoEvents')}</div>`; return; }
  el.innerHTML=`<div class="card adm-list">`+ADM.events.map(e=>{
    const R=ADM.rsvps.filter(r=>r.event_id===e.id), c=s=>R.filter(r=>r.status===s).length, past=new Date(e.starts_at)<Date.now()-3*3600e3;
    const nm=st=>R.filter(r=>r.status===st).map(r=>esc(shortName(C.profiles[r.user_id]||{}))).join(', ');
    return `<div class="adm-ev ${e.status==='cancelled'?'cancelled':''} ${past?'past':''}"><div class="adm-ev-t"><b>${evWhen(e.starts_at)}</b><span class="muted">${esc(e.place||'')}${e.note?` · ${esc(e.note)}`:''}</span>${R.length?`<span class="adm-ev-who">${c('yes')?`<i class="y">✓ ${nm('yes')}</i>`:''}${c('maybe')?`<i class="m">? ${nm('maybe')}</i>`:''}${c('no')?`<i class="n">✕ ${nm('no')}</i>`:''}</span>`:''}</div>
      <div class="adm-ev-c"><span class="y">✓ ${c('yes')}</span><span class="m">? ${c('maybe')}</span><span class="n">✕ ${c('no')}</span>${e.status==='cancelled'?`<span class="ev-x">${T('cCancelled')}</span>`:past?`<span class="muted">${T('cPast')}</span>`:''}</div>
      <div class="adm-ev-a">${e.status==='cancelled'?`<button class="btn sm" onclick="CL.evStatus(${+e.id},'planned')">${T('cRestoreEv')}</button>`:past?'':`<button class="btn sm" onclick="CL.evStatus(${+e.id},'cancelled')">${T('cCancelEv')}</button>`}
        <button class="btn sm danger" onclick="CL.delEvent(${+e.id})">${T('cDelete')}</button></div></div>`; }).join('')+'</div>';
}
function drawAdminLive(){
  setTimeout(()=>window.MEDIA&&MEDIA.adm(),0);
  const el=$id('adm-live'); if(!el) return; const r=C.live, d=(r&&r.data)||{}, s=d.score||{};
  const off=S.scorer===false;
  el.innerHTML=`<div class="card adm-live"><p class="cl-p">${T(off?'cBoardHow':'cLiveHow')}</p><div class="cl-btns"><a class="btn pri" href="board/">📟 ${T('cOpenBoard')}</a>${off?'':`<a class="btn" href="scorer/" target="_blank" rel="noopener">📱 ${T('cOpenScorer')}</a>`}
    ${r?`<a class="btn" href="#live">${T('cWatchLive')}</a>`:''}</div>
    ${r?`<div class="adm-live-row"><span class="lv-tag ${isLiveNow(r)?'on':''}">${isLiveNow(r)?`<i></i>${T('cLivePill')}`:r.status==='final'?T('cFinal'):T('cPaused')}</span>
      <b>${esc(r.id)}</b><span>${esc(((d.teams||{}).A||{}).name||'A')} ${s.A??0} : ${s.B??0} ${esc(((d.teams||{}).B||{}).name||'B')}</span>
      <span class="muted">${T('cUpdated')} ${whenShort(r.updated_at)}</span>
      ${r.status==='live'?`<button class="btn sm" onclick="CL.endLive()">${T('cEndLive')}</button>`:''}<button class="btn sm danger" onclick="CL.delLive()">🗑 ${T('cDelLive')}</button></div>`:`<p class="muted">${T('cNoLiveRow')}</p>`}</div>
    <div class="card adm-live adm-video"><b>🎥 ${T('cVideo')}</b><p class="cl-p">${T('cVideoHow')}</p>
      <label class="adm-vlab">${T('cVideoUrl')}<input id="adm-vurl" type="url" inputmode="url" placeholder="https://youtube.com/live/…" value="${esc((C.video&&C.video.url)||'')}"></label>
      <div class="adm-live-row"><span class="lv-tag ${videoOn()?'on':''}">${videoOn()?`<i></i>${T('cVideoIsOn')}`:T('cVideoIsOff')}</span>
        <button class="btn sm pri" onclick="CL.vidSet(true)">${T('cVideoShow')}</button>${videoOn()?`<button class="btn sm" onclick="CL.vidSet(false)">${T('cVideoHide')}</button>`:''}${videoOn()?'<a class="btn sm" href="#live">→ #live</a>':''}</div>
      ${C.videoErr?`<p class="muted">${T('cVideoNoTbl')}</p>`:''}</div>`;
}
function drawAdminUsers(){
  const el=$id('adm-users'), rq=$id('adm-req'); if(!el||!ADM.users) return;
  const reqs=ADM.users.filter(u=>u.requested_player_id&&!u.player_id);
  if(rq) rq.innerHTML=reqs.length?`<div class="card adm-list">`+reqs.map(u=>{ const p=S.players[u.requested_player_id];
      return `<div class="adm-req">${p?av(p,'s'):''}<div class="adm-u-t"><b>${esc(u.display_name||'—')}</b><span class="muted">${esc(u.email||'')} · ${T('cWants')} <b>${p?`#${p.number} ${esc(pname(p))}`:esc(u.requested_player_id)}</b></span></div>
        <div class="adm-ev-a"><button class="btn sm pri" onclick="CL.approve('${esc(u.id)}')">✓ ${T('cApprove')}</button><button class="btn sm" onclick="CL.reject('${esc(u.id)}')">${T('cReject')}</button></div></div>`; }).join('')+'</div>'
    :`<div class="card empty" style="margin-top:0">${T('cNoRequests')}</div>`;
  const now=Date.now(), seenT=u=>u.last_seen_at?new Date(u.last_seen_at).getTime():0;
  const hasSeen=ADM.users.some(u=>'last_seen_at' in u);
  const dayStart=new Date(new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Baku'})+'T00:00:00+04:00').getTime();
  const sum=hasSeen?`<p class="muted adm-seen-sum">${T('cSeenSum')(ADM.users.filter(u=>seenT(u)>=dayStart).length,ADM.users.filter(u=>now-seenT(u)<7*864e5).length,ADM.users.length)}</p>`:'';
  const list=hasSeen?[...ADM.users].sort((a,b)=>seenT(b)-seenT(a)):ADM.users;
  el.innerHTML=sum+`<div class="card adm-list">`+list.map(u=>{ const self=C.user&&u.id===C.user.id, pr=C.profiles[u.id]||u;
    return `<div class="adm-user">${personAv(pr,'s')}<div class="adm-u-t"><b>${esc(u.display_name||'—')}${self?` <span class="muted">(${T('cYou')})</span>`:''}</b><span class="muted">${esc(u.email||'')} · ${T('cLastSeen')}: ${u.last_sign_in_at?whenShort(u.last_sign_in_at):T('cNever')}${u.last_seen_at?` · <b class="adm-seen ${now-seenT(u)<864e5?'fresh':''}">${T('cSeen')}: ${whenShort(u.last_seen_at)}</b>${u.visits?` · ${T('cVisits')(u.visits)}`:''}`:''}</span></div>
      <div class="adm-u-c"><select onchange="CL.setRole('${esc(u.id)}',this.value)" ${self?'disabled':''}>${['guest','player','admin'].map(r=>`<option value="${r}" ${u.role===r?'selected':''}>${T('cRole_'+r)}</option>`).join('')}</select>
        <select onchange="CL.setPlayer('${esc(u.id)}',this.value)"><option value="">${T('cPlayerL')}: —</option>${sortedPlayers().map(p=>`<option value="${esc(p.id)}" ${u.player_id===p.id?'selected':''}>#${p.number} ${esc(pname(p))}</option>`).join('')}</select>
        <button class="btn sm" onclick="CL.resetPass('${esc(u.id)}')">🔑 ${T('cReset')}</button><button class="btn sm" onclick="CL.setEmail('${esc(u.id)}')">✉️ ${T('cMailBtn')}</button>${pr&&pr.avatar_url?`<button class="btn sm" onclick="CL.admPhotoDel('${esc(u.id)}')">🖼 ${T('cPhotoDel')}</button>`:''}${self||u.role==='admin'?'':`<button class="btn sm danger" onclick="CL.delUser('${esc(u.id)}')">🗑 ${T('cDel')}</button>`}</div></div>`; }).join('')+'</div>';
}
async function admUpdate(uid,patch){
  const {error}=await C.sb.from('profiles').update(patch).eq('id',uid);
  if(error){ fail(error); await admLoadUsers(); return false; }
  await admLoadUsers(); C.profAt=0; return true;
}
function approve(uid){ const u=ADM.users.find(x=>x.id===uid); if(!u) return;
  admUpdate(uid,{role:u.role==='admin'?'admin':'player',player_id:u.requested_player_id,requested_player_id:null}).then(ok=>ok&&toast('✓')); }
function reject(uid){ admUpdate(uid,{requested_player_id:null}); }
function setRole(uid,r){ admUpdate(uid,{role:r}); }
function setPlayer(uid,pid){ admUpdate(uid,{player_id:pid||null,...(pid?{requested_player_id:null}:{})}); }
function tempPass(){ const a='abcdefghjkmnpqrstuvwxyz23456789'; let s=''; const r=new Uint32Array(6); crypto.getRandomValues(r); r.forEach(x=>s+=a[x%a.length]); return 'softball-'+s; }
async function resetPass(uid){
  const u=ADM.users.find(x=>x.id===uid); if(!u||!confirm(T('cResetQ')(u.display_name||u.email))) return;
  const pw=tempPass();
  const {error}=await C.sb.rpc('admin_reset_password',{target:uid,new_password:pw});
  if(error){ fail(error); return; }
  const msg=T('cWAtext')(u.email,pw);
  openModal(sheetHead(T('cTempPass'))+`<p class="cl-p"><b>${esc(u.display_name||'')}</b> · ${esc(u.email||'')}</p><div class="cl-temp">${esc(pw)}</div><p class="cl-p muted">${T('cTempHint')}</p>
    <div class="cl-btns"><button class="btn" onclick="CL.copy(${esc(JSON.stringify(msg))})">${T('cCopy')}</button><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${T('cSendWA')}</a></div>`);
}
async function setEmail(uid){
  const u=ADM.users.find(x=>x.id===uid); if(!u) return;
  let e=prompt(T('cMailQ')(u.display_name||u.email),u.email||''); if(e==null) return; e=e.trim().toLowerCase();
  if(!e||e===(u.email||'').toLowerCase()) return;
  if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e)){ toast(T('cErrEmail')); return; }
  const {error}=await C.sb.rpc('admin_set_email',{target:uid,new_email:e});
  if(error){ if(/admin_set_email|function|schema cache/i.test(error.message||'')) toast(T('cMailNeedSQL')); else fail(error); return; }
  u.email=e; toast(T("cMailDone")); drawAdminUsers();
}
async function delUser(uid){
  const u=ADM.users.find(x=>x.id===uid); if(!u) return;
  if(u.role==='admin'){ toast(T('cDelNoAdm')); return; }
  if(!confirm(T('cDelUQ')(u.display_name||'—',u.email||''))) return;
  const {error}=await C.sb.rpc('admin_delete_user',{target:uid});
  if(error){ if(/admin_delete_user|function|schema cache/i.test(error.message||'')) toast(T('cDelNeedSQL')); else fail(error); return; }
  toast(T('cDelDone')); delete C.profiles[uid]; C.profAt=0; await admLoadUsers();
}
function copy(t){ (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(T('tmCopied'))).catch(()=>prompt('',t)); }
async function addEvent(ev){
  ev.preventDefault(); const f=ev.target, dt=new Date(`${f.date.value}T${f.time.value}`);
  if(isNaN(dt)) return false;
  const btn=f.querySelector('button'); btn.disabled=true;
  const {error}=await C.sb.from('events').insert({starts_at:dt.toISOString(),place:f.place.value.trim()||'Əmircan',note:f.note.value.trim(),created_by:C.user.id});
  btn.disabled=false;
  if(error){ fail(error); return false; }
  f.note.value=''; toast('✓'); await admLoadEvents(); C.events=null; loadEvents(); return false;
}
async function evStatus(id,st){
  const {error}=await C.sb.from('events').update({status:st}).eq('id',id);
  if(error){ fail(error); return; } await admLoadEvents(); loadEvents();
}
async function delEvent(id){
  if(!confirm(T('cDelQ'))) return;
  const {error}=await C.sb.from('events').delete().eq('id',id);
  if(error){ fail(error); return; } await admLoadEvents(); loadEvents();
}
async function endLive(){
  if(!C.live) return;
  const {error}=await C.sb.from('live_games').update({status:'final',updated_at:new Date().toISOString()}).eq('id',C.live.id);
  if(error){ fail(error); return; } await loadLive(); drawAdminLive();
}

// удалить онлайн-счёт (например, тестовый) вместе с комментариями к нему
async function delLive(){
  if(!C.live||!confirm(T('cDelLiveQ'))) return;
  const id=C.live.id;
  const {error}=await C.sb.from('live_games').delete().eq('id',id);
  if(error){ fail(error); return; }
  await C.sb.from('comments').delete().eq('target','live:'+id);
  toast('✓'); await loadLive(); drawAdminLive();
}

// сколько переходов было внутри сайта — чтобы «Назад» не уводил с сайта
const NAV={n:-1}; window.addEventListener('hashchange',()=>{ NAV.n++; }); NAV.n=0;

/* ---------- Подключение к сайту ---------- */
window.CL={waIn,waParse,waSave,waOut,back:fb=>{ if(NAV.n>0) history.back(); else location.hash=fb; },oldBrowser:()=>openModal(sheetHead(T('cLogin'))+`<p class="cl-p">${T('cOldBrowser')}</p>`),redraw:()=>drawWidgets(),events:()=>C.events||[],isAdmin,canDecide:()=>C.ready&&canRsvp(),auth,google,close:closeModal,menu,closeMenu,logout,doLogin,doSignup,doReset,doNewPass,rsvp,toTeams,sendComment,delComment,saveName,photo,photoDel,admPhotoDel,request,changePass,
  saveBday,approve,reject,setRole,setPlayer,resetPass,setEmail,delUser,copy,addEvent,evStatus,delEvent,endLive,delLive,vidSet,
  ctx:()=>({C,role,isAdmin,canRsvp,fail,openModal,closeModal,sheetHead,toast})};  // для mvpvote.js и rbreak.js (16.11.2026)
const TEAMS_PAGE=(window.FEATURE_ROUTES||{}).teams||(()=>home());
Object.assign(window.FEATURE_ROUTES=window.FEATURE_ROUTES||{},{live:livePage,me:mePage,admin:adminPage,teams:teamsGate});
applyGates();
const _route=route; route=function(){ C.page=''; _route(); afterRoute(); };
const _chrome=chrome; chrome=function(){ _chrome(); renderAcct(); renderPill(); };

// supabase-js грузится асинхронно и не задерживает показ сайта.
// Свежие версии не запускаются в старом Safari (например, iPad mini 4 — максимум iPadOS 15),
// поэтому, если свежая не завелась, берём проверенную старую версию 2.45.4.
const SDK_NEW='@supabase/supabase-js@2', SDK_OLD='@supabase/supabase-js@2.45.4';
const SDK_SRC=[`https://cdn.jsdelivr.net/npm/${SDK_NEW}`,`https://cdn.jsdelivr.net/npm/${SDK_OLD}`,`https://unpkg.com/${SDK_NEW}`,`https://unpkg.com/${SDK_OLD}`];
function makeClient(){
  try{
    if(!(window.supabase&&typeof window.supabase.createClient==='function')) return false;
    const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,flowType:'pkce'}});
    if(!sb||typeof sb.from!=='function'||!sb.auth) return false;
    C.sb=sb; return true;
  }catch(e){ console.warn('[club]',e); return false; }
}
function loadSdk(){
  if(makeClient()){ init(); return; }
  const next=i=>{
    if(i>=SDK_SRC.length){ C.failed=true; console.warn('[club] supabase-js не загрузился'); renderAcct(); if(['live','me','admin','teams'].includes(C.page)) rerender(); return; }
    try{ window.supabase=undefined; }catch(e){}
    const sc=document.createElement('script'); sc.src=SDK_SRC[i]; sc.async=true;
    sc.onload=()=>{ if(makeClient()) init(); else next(i+1); }; sc.onerror=()=>next(i+1);
    document.head.appendChild(sc);
  };
  next(0);
}
function init(){
  C.ok=true;
  rerender();
  finishOAuth();
  C.sb.auth.onAuthStateChange((ev,session)=>{ setTimeout(()=>onSession(session,false),0); });
  loadLive(); loadVideo(); subscribe();
  setInterval(()=>{ if(document.visibilityState!=='visible') return;
    if(C.page==='live'&&C.rt!=='SUBSCRIBED') loadLive();
    if(C.page==='live'&&C.live) loadComments('live:'+C.live.id); },15e3);
  setInterval(()=>{ if(document.visibilityState==='visible'){ loadLive(); loadVideo(); if(['home','games'].includes(C.page)) loadEvents().then(drawWidgets); } },120e3);
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'){ loadLive(); if(['home','games'].includes(C.page)) loadEvents().then(drawWidgets); } });
}
loadSdk();
})();

/* iOS: если поле уже в фокусе, а клавиатуры нет (так бывает в режиме приложения на старых iPad/iPhone),
   нажатие на него клавиатуру не открывает. Тогда переставляем фокус внутри самого нажатия — так iOS клавиатуру показывает. */
(function(){
  const iOS=/iP(ad|hone|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&(navigator.maxTouchPoints||0)>1);
  if(!iOS) return;
  document.addEventListener('touchend',e=>{
    const t=e.target; if(!t||!t.matches||!t.matches('input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea')) return;
    if(document.activeElement!==t) return;
    const vv=window.visualViewport; if(vv&&vv.height<window.innerHeight*0.8) return; // клавиатура уже открыта
    t.blur(); t.focus();
  },{passive:true});
})();
;
/* ==== weather.js ==== */
// Softball Baku — погода в игровые дни (Əmircan).
// Игровые дни: все воскресенья + праздничные нерабочие дни из data/calendar.json.
// Блок с вердиктами видят только игроки и админ; гостям — только прогноз у назначенной игры.
// Прогноз: Open-Meteo (бесплатно, без ключа). Обновляется сам: каждые 15 минут, пока сайт открыт,
// и сразу, когда сайт / приложение снова открывают (кэш в браузере 15 минут).
// На сегодня и завтра пороги строже, а если дождь идёт прямо сейчас — это тоже учитывается.
// Оценка по часам игры: дождь, вероятность дождя, гроза, ветер, холод и дождь за 12 часов до игры (мокрое поле).
'use strict';
(function(){

const SITE='https://softball.az/';
const CACHE='sb.wx.v4', TTL=15*60e3;
Object.assign(I18N.ru,{
  wxTitle:'Погода в игровые дни',wxSub:'Амирджан · воскресенья и праздничные дни · прогноз обновляется автоматически каждые 15 минут',
  wxGood:'Игровая погода',wxRisk:'Под вопросом',wxBad:'Неигровая погода',wxWait:'Ждём подтверждения игры',wxBest:'Лучший день',wxFar:'прогноз на 8+ дней, может измениться',
  wxRain:mm=>`дождь ${mm} мм`,wxNoRain:'без дождя',wxProb:p=>`вероятность дождя ${p}%`,wxStorm:'гроза',wxWet:mm=>`до игры дождь ${mm} мм — поле может быть мокрым`,
  wxWind:v=>`порывы ветра до ${v} км/ч`,wxCold:t=>`холодно: ${t}°`,wxKmh:'км/ч',wxCopy:'Скопировать для WhatsApp',wxSet:'Назначить игру',wxGame:t=>`Игра назначена · ${t}`,
  wxErr:'Не удалось загрузить прогноз погоды',wxUpd:t=>`обновлено в ${t}`,wxNow:'сейчас идёт дождь',wxRefresh:'Обновить',wxSrc:'Прогноз: Open-Meteo.com',wxHead:t=>`погода (Амирджан), ${t}`,wxNone:'В ближайшие 16 дней игровых дней нет'
});
Object.assign(I18N.ru,{wxTitle2:'Погода в Амирджане',wxSub2:'игровые дни выделены · прогноз обновляется сам каждые 15 минут',wxGameDay:'Игровой день',wxNowT:'Сейчас',wxFeels:t=>`ощущается ${t}°`,wxToday:'Сегодня',wxTomorrow:'Завтра',wxWindNow:v=>`ветер ${v} км/ч`});
Object.assign(I18N.az,{
  wxTitle:'Oyun günlərində hava',wxSub:'Əmircan · bazar günləri və bayram günləri · proqnoz hər 15 dəqiqədən bir avtomatik yenilənir',
  wxGood:'Hava uyğundur',wxRisk:'Sual altındadır',wxBad:'Hava uyğun deyil',wxWait:'Oyunun təsdiqi gözlənilir',wxBest:'Ən yaxşı gün',wxFar:'8+ günlük proqnoz, dəyişə bilər',
  wxRain:mm=>`yağış ${mm} mm`,wxNoRain:'yağışsız',wxProb:p=>`yağış ehtimalı ${p}%`,wxStorm:'ildırım',wxWet:mm=>`oyundan əvvəl yağış ${mm} mm — meydança yaş ola bilər`,
  wxWind:v=>`külək ${v} km/saata qədər`,wxCold:t=>`soyuq: ${t}°`,wxKmh:'km/saat',wxCopy:'WhatsApp üçün kopyala',wxSet:'Oyun təyin et',wxGame:t=>`Oyun təyin olunub · ${t}`,
  wxErr:'Hava proqnozunu yükləmək alınmadı',wxUpd:t=>`${t}-da yeniləndi`,wxNow:'hazırda yağış yağır',wxRefresh:'Yenilə',wxSrc:'Proqnoz: Open-Meteo.com',wxHead:t=>`hava (Əmircan), ${t}`,wxNone:'Yaxın 16 gündə oyun günü yoxdur'
});
Object.assign(I18N.az,{wxTitle2:'Əmircanda hava',wxSub2:'oyun günləri seçilib · proqnoz hər 15 dəqiqədən bir yenilənir',wxGameDay:'Oyun günü',wxNowT:'İndi',wxFeels:t=>`hiss olunur ${t}°`,wxToday:'Bu gün',wxTomorrow:'Sabah',wxWindNow:v=>`külək ${v} km/saat`});
Object.assign(I18N.en,{
  wxTitle:'Weather on game days',wxSub:'Amirajan · Sundays and holidays · forecast refreshes automatically every 15 minutes',
  wxGood:'Playable weather',wxRisk:'Doubtful',wxBad:'Unplayable weather',wxWait:'Awaiting game confirmation',wxBest:'Best day',wxFar:'8+ days out, may change',
  wxRain:mm=>`rain ${mm} mm`,wxNoRain:'dry',wxProb:p=>`${p}% chance of rain`,wxStorm:'thunderstorm',wxWet:mm=>`${mm} mm of rain before the game — field may be wet`,
  wxWind:v=>`gusts up to ${v} km/h`,wxCold:t=>`cold: ${t}°`,wxKmh:'km/h',wxCopy:'Copy for WhatsApp',wxSet:'Schedule a game',wxGame:t=>`Game set · ${t}`,
  wxErr:'Could not load the weather forecast',wxUpd:t=>`updated at ${t}`,wxNow:'raining right now',wxRefresh:'Refresh',wxSrc:'Forecast: Open-Meteo.com',wxHead:t=>`weather (Amirajan), ${t}`,wxNone:'No game days in the next 16 days'
});

Object.assign(I18N.en,{wxTitle2:'Weather in Amirajan',wxSub2:'game days highlighted · forecast refreshes every 15 minutes',wxGameDay:'Game day',wxNowT:'Now',wxFeels:t=>`feels like ${t}°`,wxToday:'Today',wxTomorrow:'Tomorrow',wxWindNow:v=>`wind ${v} km/h`});
const W={cal:null,data:null,err:false,busy:null};
const WD_AZ=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'];
const pad=n=>String(n).padStart(2,'0');
const bakuToday=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Baku',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const bakuHour=()=>+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',hour:'2-digit',hour12:false}).format(new Date())%24;
const addDays=(ymd,n)=>{ const d=new Date(ymd+'T12:00:00Z'); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
const wday=ymd=>new Date(ymd+'T12:00:00Z').getUTCDay();
const evYmd=iso=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Baku',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(iso));
const evHM=iso=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit'}).format(new Date(iso));
function dayName(ymd){
  const d=new Date(ymd+'T12:00:00Z');
  if(LANG==='az') return `${WD_AZ[d.getUTCDay()]}, ${d.getUTCDate()} ${AZ_M[d.getUTCMonth()]}`;
  const s=d.toLocaleDateString(LOCALE[LANG],{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'}); return s[0].toUpperCase()+s.slice(1);
}
const icon=c=>c>=95?'⛈️':c>=85?'🌨️':c>=80?'🌧️':c>=71?'🌨️':c>=61?'🌧️':c>=51?'🌦️':c>=45?'🌫️':c>=3?'☁️':c>=1?'🌤️':'☀️';
const r1=x=>Math.round(x*10)/10;

/* ---------- данные ---------- */
function load(force){
  if(W.busy) return W.busy;
  W.busy=(async()=>{
    if(!W.cal) W.cal=await fetch('data/calendar.json?v=202611070315',{cache:'no-cache'}).then(r=>r.json());
    let c=null; try{ c=JSON.parse(localStorage.getItem(CACHE)); }catch(e){}
    if(!force&&c&&Date.now()-c.at<TTL&&c.data&&c.data.hourly&&c.data.hourly.relative_humidity_2m&&c.data.daily&&c.data.daily.precipitation_sum){ W.data=c.data; W.at=c.at; return; }
    const p=W.cal.place||{lat:40.4306275,lon:49.9843899};
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}`+
      `&hourly=temperature_2m,precipitation,precipitation_probability,weather_code,wind_gusts_10m,relative_humidity_2m,wind_speed_10m`+
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max`+
      `&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,relative_humidity_2m`+
      `&timezone=Asia%2FBaku&forecast_days=16`;
    const r=await fetch(url); if(!r.ok) throw new Error('HTTP '+r.status);
    W.data=await r.json(); W.err=false; W.at=Date.now();
    try{ localStorage.setItem(CACHE,JSON.stringify({at:W.at,data:W.data})); }catch(e){}
  })().catch(e=>{ console.warn('[weather]',e); W.err=true; if(c0()) W.data=c0(); }).finally(()=>{ W.busy=null; });
  return W.busy;
}
function c0(){ try{ const c=JSON.parse(localStorage.getItem(CACHE)); if(c&&c.at) W.at=c.at; return c&&c.data; }catch(e){ return null; } }
const periodOf=ymd=>((W.cal&&W.cal.periods)||[]).find(p=>ymd>=p.from&&ymd<=p.to)||null;
const eventsOn=ymd=>((window.CL&&CL.events&&CL.events())||[]).filter(e=>e.status!=='cancelled'&&evYmd(e.starts_at)===ymd);

/* ---------- оценка дня ---------- */
function evalDay(ymd,startHM){
  const H=W.data&&W.data.hourly; if(!H) return null;
  const g=(W.cal&&W.cal.game)||{start:'10:00',hours:3};
  const ev=eventsOn(ymd)[0], start=startHM||(ev?evHM(ev.starts_at):g.start), hours=g.hours||3;
  const sh=+start.slice(0,2), s=H.time.indexOf(`${ymd}T${pad(sh)}:00`); if(s<0) return null;
  const end=Math.min(H.time.length-1,s+hours), win=[], inst=[], pre=[];
  for(let i=s+1;i<=end;i++) win.push(i);          // осадки и вероятность — «за предыдущий час»
  for(let i=s;i<=end;i++) inst.push(i);
  for(let i=Math.max(0,s-11);i<=s;i++) pre.push(i); // 12 часов до начала игры
  const num=a=>a.filter(v=>v!=null&&isFinite(v));
  const rain=r1(num(win.map(i=>H.precipitation[i])).reduce((a,b)=>a+b,0));
  const probs=num(win.map(i=>(H.precipitation_probability||[])[i])), prob=probs.length?Math.max(...probs):null;
  const codes=num(inst.map(i=>H.weather_code[i])), code=codes.length?Math.max(...codes):0;
  const gusts=num(inst.map(i=>H.wind_gusts_10m[i])), gust=gusts.length?Math.round(Math.max(...gusts)):0;
  const temps=num(inst.map(i=>H.temperature_2m[i])), tmin=temps.length?Math.round(Math.min(...temps)):null, tmax=temps.length?Math.round(Math.max(...temps)):null;
  const before=r1(num(pre.map(i=>H.precipitation[i])).reduce((a,b)=>a+b,0));
  const storm=code>=95;
  // сегодня и завтра прогноз точнее, поэтому и строже: даже небольшой дождь или вероятность 30%+ — уже «под вопросом»
  const days=(new Date(ymd)-new Date(bakuToday()))/864e5, near=days<=1;
  const C=W.data.current||{}, nowRain=days===0&&bakuHour()<sh+hours&&((C.precipitation||0)>0||((C.weather_code||0)>=51&&(C.weather_code||0)<=99));
  const pRisk=near?30:40, pBad=near?60:80, rRisk=near?0.1:0.2, rBad=near?0.5:1;
  const bad=storm||rain>=rBad||(prob!=null&&prob>=pBad)||before>=6||gust>=75||(nowRain&&bakuHour()>=sh-2);
  const risk=!bad&&(rain>=rRisk||(prob!=null&&prob>=pRisk)||before>=(near?1:2)||gust>=55||nowRain); // холод не в счёт: играем и в мороз (решение пользователя 15.12.2026)
  const why=[], note=[];
  if(nowRain){ why.push(T('wxNow')); note.push(T('wxNow')); }
  if(storm){ why.push(T('wxStorm')); note.push(T('wxStorm')); }
  if(rain>=rRisk) why.push(T('wxRain')(rain));
  if(prob!=null&&prob>=pRisk) why.push(T('wxProb')(prob));
  if(before>=(near?1:2)){ why.push(T('wxWet')(before)); note.push(T('wxWet')(before)); }
  if(gust>=55) why.push(T('wxWind')(gust));
  if(tmin!=null&&tmin<3) note.push(T('wxCold')(tmin)); // только подсказка «холодно», на вердикт не влияет
  // при равной погоде предпочитаем воскресенье — обычный игровой день
  const score=rain*3+(prob||0)/20+(storm?10:0)+Math.max(0,gust-40)/10+before*0.5+(wday(ymd)===0?0:0.3);
  const di=(W.data.daily&&W.data.daily.time||[]).indexOf(ymd), D=W.data.daily||{};
  return {ymd,start,end:`${pad(Math.min(24,sh+hours))}:00`,rain,prob,gust,tmin,tmax,before,storm,code,why,note,score,
    v:bad?'bad':risk?'risk':'good',ev:!!ev,
    dmax:di>=0?Math.round(D.temperature_2m_max[di]):tmax,dmin:di>=0?Math.round(D.temperature_2m_min[di]):tmin,
    far:(new Date(ymd)-new Date(bakuToday()))/864e5>=8};
}
function candidates(){
  if(!W.data) return [];
  const today=bakuToday(), out=[];
  for(let i=0;i<16;i++){
    const d=addDays(today,i), per=periodOf(d);
    if(wday(d)!==0&&!per) continue;
    const e=evalDay(d); if(!e) continue;
    if(i===0&&bakuHour()>=+e.end.slice(0,2)) continue; // сегодняшняя игра уже прошла
    e.period=per; out.push(e);
  }
  // лучший день внутри каждого праздничного периода
  const groups={}; out.forEach(e=>{ if(e.period){ (groups[e.period.from]=groups[e.period.from]||[]).push(e); } });
  Object.values(groups).forEach(g=>{ if(g.length<2) return; const b=[...g].sort((a,b)=>a.score-b.score)[0]; if(b.v!=='bad') b.best=true; });
  return out;
}

/* ---------- вывод ---------- */
const VL={good:'wxGood',risk:'wxRisk',bad:'wxBad'}, VI={good:'✅',risk:'⚠️',bad:'❌'};
function card(e){
  const admin=window.CL&&CL.isAdmin&&CL.isAdmin();
  const det=[`${e.start}–${e.end}`, e.rain>=0.1?`${e.rain} mm`:T('wxNoRain')];
  if(e.prob!=null) det.push(`☔ ${e.prob}%`);
  det.push(`💨 ${e.gust} ${T('wxKmh')}`);
  return `<div class="card wx-card ${e.v} ${e.best?'best':''}">
    <div class="wx-h"><b>${dayName(e.ymd)}</b>${e.period?`<span class="wx-hol">${esc(e.period.name[LANG]||e.period.name.az)}</span>`:''}${e.best?`<span class="wx-best">★ ${T('wxBest')}</span>`:''}</div>
    <div class="wx-m"><span class="wx-ic">${icon(e.code)}</span><span class="wx-t">${e.dmax}°<i>/${e.dmin}°</i></span></div>
    <div class="wx-v"><i></i>${T(VL[e.v])}</div>
    <div class="wx-d">${det.join(' · ')}</div>
    ${e.note.length?`<div class="wx-why">${e.note.join(' · ')}</div>`:''}
    ${e.far?`<div class="wx-far">${T('wxFar')}</div>`:''}
    ${e.ev?`<div class="wx-ev">📅 ${T('wxGame')(e.start)}</div>`:`<div class="wx-wait">⏳ ${T('wxWait')}</div>${admin&&e.v!=='bad'?`<button class="btn sm wx-set" onclick="WX.setGame('${e.ymd}')">+ ${T('wxSet')}</button>`:''}`}
  </div>`;
}
// обычный прогноз на каждый день, игровые дни (воскресенья, праздники, назначенные игры) — крупной карточкой с вердиктом
const WD_AZ_S=['B.','B.e.','Ç.a.','Ç.','C.a.','C.','Ş.'];
function shortDay(ymd,i){
  if(i===0) return T('wxToday'); if(i===1) return T('wxTomorrow');
  const d=new Date(ymd+'T12:00:00Z');
  if(LANG==='az') return WD_AZ_S[d.getUTCDay()];
  const w=d.toLocaleDateString(LOCALE[LANG],{timeZone:'UTC',weekday:'short'}); return w[0].toUpperCase()+w.slice(1).replace('.','');
}
const shortDate=ymd=>{ const d=new Date(ymd+'T12:00:00Z'); return LANG==='az'?`${d.getUTCDate()} ${AZ_M[d.getUTCMonth()].slice(0,3)}`:d.toLocaleDateString(LOCALE[LANG],{timeZone:'UTC',day:'numeric',month:'short'}).replace('.',''); };
function days(n){
  const D=(W.data&&W.data.daily)||{}, today=bakuToday(), out=[];
  for(let i=0;i<n;i++){
    const ymd=addDays(today,i), k=(D.time||[]).indexOf(ymd); if(k<0) continue;
    const per=periodOf(ymd), isGame=wday(ymd)===0||!!per||eventsOn(ymd).length>0;
    let g=null; if(isGame){ g=evalDay(ymd); if(g){ g.period=per; if(i===0&&bakuHour()>=+g.end.slice(0,2)) g.past=true; } }
    out.push({ymd,i,code:D.weather_code[k],max:Math.round(D.temperature_2m_max[k]),min:Math.round(D.temperature_2m_min[k]),
      prob:(D.precipitation_probability_max||[])[k],sum:r1((D.precipitation_sum||[])[k]||0),g});
  }
  const best=new Set(candidates().filter(e=>e.best).map(e=>e.ymd)); out.forEach(d=>{ if(d.g&&best.has(d.ymd)) d.g.best=true; });
  return out;
}
function dayTile(d){
  const rain=d.prob!=null?`<em class="${d.prob>=50?'hi':''}">☔ ${d.prob}%</em>`:'';
  if(!d.g||d.g.past) return `<div class="wd ${d.i===0?'today':''}"><b>${shortDay(d.ymd,d.i)}</b><span class="wd-dt">${shortDate(d.ymd)}</span>
    <span class="wd-ic">${icon(d.code)}</span><span class="wd-t">${d.max}°<i>${d.min}°</i></span>${rain}</div>`;
  const e=d.g, admin=window.CL&&CL.isAdmin&&CL.isAdmin();
  const det=[`${e.start}–${e.end}`, e.rain>=0.1?`${e.rain} mm`:T('wxNoRain')];
  if(e.prob!=null) det.push(`☔ ${e.prob}%`);
  det.push(`💨 ${e.gust} ${T('wxKmh')}`);
  return `<div class="wd wd-game ${e.v} ${e.best?'best':''} ${d.i===0?'today':''}">
    <div class="wd-tag">⚾ ${e.period?esc(e.period.name[LANG]||e.period.name.az):T('wxGameDay')}${e.best?` · ★ ${T('wxBest')}`:''}</div>
    <div class="wd-gh"><div><b>${shortDay(d.ymd,d.i)}</b><span class="wd-dt">${shortDate(d.ymd)}</span></div>
      <span class="wd-ic">${icon(d.code)}</span><span class="wd-t">${d.max}°<i>${d.min}°</i></span></div>
    <div class="wx-v"><i></i>${T(VL[e.v])}</div>
    <div class="wx-d">${det.join(' · ')}</div>
    ${e.note.length?`<div class="wx-why">${e.note.join(' · ')}</div>`:''}
    ${e.far?`<div class="wx-far">${T('wxFar')}</div>`:''}
    ${e.ev?`<div class="wx-ev">📅 ${T('wxGame')(e.start)}</div>`:`<div class="wx-wait">⏳ ${T('wxWait')}</div>${admin&&e.v!=='bad'?`<button class="btn sm wx-set" onclick="WX.setGame('${e.ymd}')">+ ${T('wxSet')}</button>`:''}`}
  </div>`;
}
function nowBox(){
  const c=W.data&&W.data.current; if(!c||c.temperature_2m==null) return '';
  return `<div class="wx-now"><span class="wx-now-l">${T('wxNowT')}</span><span class="wx-now-ic">${icon(c.weather_code||0)}</span><b>${Math.round(c.temperature_2m)}°</b>
    <span class="muted">${c.apparent_temperature!=null?T('wxFeels')(Math.round(c.apparent_temperature))+' · ':''}${c.wind_speed_10m!=null?T('wxWindNow')(Math.round(c.wind_speed_10m)):''}</span></div>`;
}
/* ---------- новый вид (25.11.2026): как погода в Google + карточки игровых дней ---------- */
Object.assign(I18N.ru,{gwLoc:'Амирджан',gwHava:'Погода',gwProb:'Вероятность осадков',gwHum:'Влажность',gwWind:'Ветер',gwT:'Температура',gwP:'Осадки',gwW:'Ветер',
  gdTitle:'Игровой день',gdWait:'Ждём подтверждения',gdOk:'Игра подтверждена',gdNone:'В ближайшие дни игровых дней нет',
  gwC:{0:'Ясно',1:'Преимущественно ясно',2:'Переменная облачность',3:'Облачно',45:'Туман',51:'Морось',61:'Дождь',66:'Ледяной дождь',71:'Снег',80:'Ливень',85:'Снегопад',95:'Гроза'}});
Object.assign(I18N.az,{gwLoc:'Əmircan',gwHava:'Hava',gwProb:'Yağış ehtimalı',gwHum:'Rütubət',gwWind:'Külək',gwT:'Temperatur',gwP:'Yağış ehtimalı',gwW:'Külək',
  gdTitle:'Oyun günü',gdWait:'Təsdiq gözlənilir',gdOk:'Oyun təsdiqlənib',gdNone:'Yaxın günlərdə oyun günü yoxdur',
  gwC:{0:'Açıq',1:'Əsasən açıq',2:'Dəyişkən buludlu',3:'Buludlu',45:'Duman',51:'Çiskin',61:'Yağış',66:'Buzlu yağış',71:'Qar',80:'Leysan',85:'Qar yağır',95:'İldırım'}});
Object.assign(I18N.en,{gwLoc:'Amirjan',gwHava:'Weather',gwProb:'Chance of rain',gwHum:'Humidity',gwWind:'Wind',gwT:'Temperature',gwP:'Precipitation',gwW:'Wind',
  gdTitle:'Game day',gdWait:'Awaiting confirmation',gdOk:'Game confirmed',gdNone:'No game days coming up',
  gwC:{0:'Clear',1:'Mostly clear',2:'Partly cloudy',3:'Cloudy',45:'Fog',51:'Drizzle',61:'Rain',66:'Freezing rain',71:'Snow',80:'Showers',85:'Snow showers',95:'Thunderstorm'}});
const GW={day:0,tab:'t'};
const condTxt=c=>{ const M=T('gwC'), ks=Object.keys(M).map(Number).sort((a,b)=>b-a); for(const k of ks) if(c>=k) return M[k]; return M[0]; };
const wdLong=ymd=>{ const d=new Date(ymd+'T12:00:00Z'); if(LANG==='az') return WD_AZ[d.getUTCDay()].toLowerCase(); return d.toLocaleDateString(LOCALE[LANG],{timeZone:'UTC',weekday:'long'}); };
const wdShort=ymd=>{ const d=new Date(ymd+'T12:00:00Z'); if(LANG==='az') return WD_AZ_S[d.getUTCDay()]; const w=d.toLocaleDateString(LOCALE[LANG],{timeZone:'UTC',weekday:'short'}).replace('.',''); return w[0].toUpperCase()+w.slice(1); };
function hourIdx(ymd,h){ const H=W.data.hourly; return H.time.indexOf(`${ymd}T${pad(h)}:00`); }
function gwState(L){
  const d=L[Math.min(GW.day,L.length-1)], H=W.data.hourly, C=W.data.current||{}, now=d.i===0;
  const h=now?bakuHour():12, k=hourIdx(d.ymd,h);
  const v=(a,f)=>k>=0&&a?a[k]:f;
  return {d,h,
    temp:Math.round(now&&C.temperature_2m!=null?C.temperature_2m:v(H.temperature_2m,d.max)),
    code:now&&C.weather_code!=null?C.weather_code:v(H.weather_code,d.code),
    prob:v(H.precipitation_probability,d.prob??0)??0,
    hum:Math.round(now&&C.relative_humidity_2m!=null?C.relative_humidity_2m:v(H.relative_humidity_2m,null)??0),
    wind:Math.round(now&&C.wind_speed_10m!=null?C.wind_speed_10m:v(H.wind_speed_10m,0)??0)};
}
function gwChart(s){
  const H=W.data.hourly, start=s.d.i===0?bakuHour():2, pts=[];
  for(let j=0;j<8;j++){ const hh=start+j*3, base=hourIdx(s.d.ymd,0); if(base<0) break; const k=base+hh; if(k>=H.time.length) break;
    const val=GW.tab==='t'?H.temperature_2m[k]:GW.tab==='p'?(H.precipitation_probability||[])[k]:(H.wind_speed_10m||[])[k];
    pts.push({lab:H.time[k].slice(11,16),v:Math.round(val??0)}); }
  if(!pts.length) return '';
  const Wd=640,Hh=120,px=20,top=26,bot=30, vs=pts.map(p=>p.v);
  let mn=Math.min(...vs), mx=Math.max(...vs); if(GW.tab!=='t'){ mn=0; mx=Math.max(mx,GW.tab==='p'?100:20); } if(mx===mn) mx=mn+1;
  const X=i=>px+i*(Wd-2*px)/(pts.length-1||1), Y=v=>top+(Hh-top-bot)*(1-(v-mn)/(mx-mn));
  const col=GW.tab==='t'?'#F4B400':GW.tab==='p'?'#4285F4':'#7E8C9E', fill=GW.tab==='t'?'rgba(244,180,0,.18)':GW.tab==='p'?'rgba(66,133,244,.16)':'rgba(126,140,158,.14)';
  const line=pts.map((p,i)=>`${X(i).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' ');
  const unit=GW.tab==='p'?'%':'';
  return `<svg class="gw-svg" viewBox="0 0 ${Wd} ${Hh}" preserveAspectRatio="none" aria-hidden="true">
    <polygon points="${X(0)},${Hh-bot} ${line} ${X(pts.length-1)},${Hh-bot}" fill="${fill}"/><polyline points="${line}" fill="none" stroke="${col}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>
    <div class="gw-lbl">${pts.map((p,i)=>`<span style="left:${(X(i)/Wd*100).toFixed(2)}%;top:${(Y(p.v)/Hh*100-18).toFixed(1)}%" class="${i===0?'b':''}">${p.v}${unit}</span>`).join('')}</div>
    <div class="gw-hrs">${pts.map((p,i)=>`<span style="left:${(X(i)/Wd*100).toFixed(2)}%">${p.lab}</span>`).join('')}</div>`;
}
function gwCard(L){
  if(!L.length) return '';
  const s=gwState(L), now=s.d.i===0;
  const gd=d=>d.g&&!d.g.past;
  return `<div class="card gw">
    <div class="gw-top"><span class="gw-loc"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>${T('gwLoc')}</span>
      ${W.at?`<button class="gw-upd" onclick="WX.refresh()" title="${T('wxRefresh')}">↻ ${new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit'}).format(new Date(W.at))}</button>`:''}</div>
    <div class="gw-main"><div class="gw-now"><span class="gw-ic">${icon(s.code)}</span><b class="gw-t">${s.temp}</b><span class="gw-u">°C</span>
      <div class="gw-meta"><span>${T('gwProb')}: <b>${s.prob}%</b></span><span>${T('gwHum')}: <b>${s.hum}%</b></span><span>${T('gwWind')}: <b>${s.wind} ${T('wxKmh')}</b></span></div></div>
      <div class="gw-when"><b>${T('gwHava')}</b><span>${wdLong(s.d.ymd)} ${pad(s.h)}:00</span><span>${condTxt(s.code)}</span></div></div>
    <div class="gw-tabs">${[['t','gwT'],['p','gwP'],['w','gwW']].map(([k,l])=>`<button class="${GW.tab===k?'on':''}" onclick="WX.tab('${k}')">${T(l)}</button>`).join('')}</div>
    <div class="gw-chart">${gwChart(s)}</div>
    <div class="gw-days">${L.map((d,j)=>`<button class="gw-day ${j===GW.day?'on':''} ${gd(d)?(d.g.ev?'gd-ok':'gd-wait'):''}" onclick="WX.day(${j})">
      <span class="gw-dn">${j===0?T('wxToday'):wdShort(d.ymd)}</span>${gd(d)?'<i class="gw-ball">⚾</i>':''}<span class="gw-di">${icon(d.code)}</span><span class="gw-dt"><b>${d.max}°</b> ${d.min}°</span></button>`).join('')}</div>
  </div>`;
}
// анимированные песочные часы для «ждём подтверждения» (25.11.2026): своё SVG + CSS, без внешних библиотек
const SAND=`<span class="sand" aria-hidden="true"><svg viewBox="0 0 40 56">
  <defs><clipPath id="sandTop"><path d="M10 9h20c0 8-6 12-9 16h-2c-3-4-9-8-9-16z"/></clipPath><clipPath id="sandBot"><path d="M19 31h2c3 4 9 8 9 16H10c0-8 6-12 9-16z"/></clipPath></defs>
  <rect x="6" y="3" width="28" height="5" rx="2.5" class="sd-cap"/><rect x="6" y="48" width="28" height="5" rx="2.5" class="sd-cap"/>
  <path d="M9 8h22c0 10-7 14-9.5 20C24 34 31 38 31 48H9c0-10 7-14 9.5-20C16 22 9 18 9 8z" class="sd-glass"/>
  <g clip-path="url(#sandTop)"><rect x="8" y="9" width="24" height="17" class="sd-sand sd-top"/></g>
  <g clip-path="url(#sandBot)"><rect x="8" y="31" width="24" height="17" class="sd-sand sd-bot"/></g>
  <rect x="19.2" y="25" width="1.6" height="22" rx=".8" class="sd-sand sd-flow"/>
</svg></span>`;
function gdCard(d){
  const e=d.g, admin=window.CL&&CL.isAdmin&&CL.isAdmin(), ok=e.ev;
  const det=[]; if(e.prob!=null) det.push(`☔ ${e.prob}%`); det.push(`💨 ${e.gust} ${T('wxKmh')}`); if(e.rain>=0.1) det.push(`${e.rain} mm`);
  return `<div class="gd ${ok?'ok':'wait'} ${e.v}" onclick="WX.day(${GW._map&&GW._map[d.ymd]!=null?GW._map[d.ymd]:0})">
    <div class="gd-h"><span class="gd-ball">⚾</span>${e.period?esc(e.period.name[LANG]||e.period.name.az):T('gdTitle')}${e.best?` <em>★ ${T('wxBest')}</em>`:''}</div>
    <div class="gd-r"><div class="gd-dt"><b>${wdShort(d.ymd)} ${shortDate(d.ymd)}</b><span>🕗 ${e.start}–${e.end}</span></div><div class="gd-w"><span>${icon(e.code)}</span>${e.tmax??d.max}°</div></div>
    <div class="gd-v"><i></i>${T(VL[e.v])}</div>
    <div class="gd-d">${det.join(' · ')}${e.note.length?` · ${e.note.join(' · ')}`:''}${e.far?` · ${T('wxFar')}`:''}</div>
    <div class="gd-st">${ok?`✅ ${T('gdOk')}`:`${SAND}<span>${T('gdWait')}</span>`}</div>
    ${!ok&&admin&&e.v!=='bad'?`<button class="btn sm wx-set" onclick="event.stopPropagation();WX.setGame('${e.ymd}')">+ ${T('wxSet')}</button>`:''}
  </div>`;
}
function section(compact){
  if(compact&&W.err&&!W.data) return ''; // на главной не показываем пустую карточку с ошибкой
  const L=W.data?days(compact?8:16):[];
  GW._map={}; L.forEach((d,j)=>GW._map[d.ymd]=j);
  if(GW.day>=L.length) GW.day=0;
  let body;
  if(!W.data) body=W.err?`<div class="card empty" style="margin-top:0">${T('wxErr')} <button class="btn sm" onclick="WX.refresh()">↻ ${T('wxRefresh')}</button></div>`:`<div class="loading" style="padding:20px">…</div>`;
  else { const G2=L.filter(d=>d.g&&!d.g.past);
    body=`<div class="gw-wrap">${gwCard(L)}<div class="gd-list">${G2.length?G2.map(gdCard).join(''):`<div class="card empty gd-none">${T('gdNone')}</div>`}</div></div>`; }
  const hasGame=L.some(d=>d.g&&!d.g.past);
  return `<div class="section-title wx-title"><h2>${T('wxTitle2')}</h2>${hasGame?`<button class="btn sm" onclick="WX.copy()">${T('wxCopy')}</button>`:''}</div>${body}
    <p class="wx-src muted small"><a href="https://open-meteo.com/" target="_blank" rel="noopener">${T('wxSrc')}</a></p>`;
}

function drawSec(){ const el=document.getElementById('wx-sec'); if(el) el.innerHTML=section(el.dataset.compact==='1'); }
function draw(){ drawSec(); if(window.CL&&CL.redraw) CL.redraw(); }
function copy(){
  const L=candidates(); if(!L.length) return;
  const g=(W.cal&&W.cal.game)||{start:'10:00',hours:3};
  const lines=[`⚾ Softball Baku — ${T('wxHead')(`${g.start}–${pad(+g.start.slice(0,2)+g.hours)}:00`)}`];
  L.forEach(e=>lines.push(`${VI[e.v]} ${dayName(e.ymd)}${e.period?` (${e.period.name[LANG]||e.period.name.az})`:''} — ${T(VL[e.v])}: ${icon(e.code)} ${e.dmax}°, ${e.why.length?e.why.join(', '):T('wxNoRain')}${e.best?` ★ ${T('wxBest')}`:''}`));
  lines.push(SITE);
  const t=lines.join('\n');
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(T('tmCopied'))).catch(()=>prompt('',t));
}
function setGame(ymd){ lsSet('sb.prefillDate',ymd); location.hash='#admin'; }
// значок погоды для карточки игры в расписании
function chip(iso){
  if(!W.data) return '';
  const ymd=evYmd(iso), e=evalDay(ymd,evHM(iso)); if(!e) return '';
  const t=e.tmax??e.dmax;
  return `<span class="wx-chip ${e.v}" title="${esc(e.why.join(' · ')||T('wxNoRain'))}">${icon(e.code)} ${t}° · ${T(VL[e.v])}</span>`;
}
function refresh(){ const b=document.querySelector('.wx-ref'); if(b) b.textContent='…'; return load(true).then(draw); }
window.WX={copy,setGame,chip,candidates,drawSec,refresh,ready:()=>!!W.data,day:j=>{ GW.day=j; drawSec(); },tab:k=>{ GW.tab=k; drawSec(); }};

const _route=route; route=function(){
  _route();
  const h=(location.hash||'').slice(1), page=h.split('-')[0];
  const FR=window.FEATURE_ROUTES||{}, isHome=!['player','game','games'].includes(page)&&!FR[page];
  if(!(isHome||page==='games')||!S.league) return;
  // с 11.11.2026 блок погоды видят все (и гости); «+ Назначить игру» — только админу, «буду / не буду» в карточке игры — только игрокам
  const A=app(), sec=`<div id="wx-sec" class="wx-sec" data-compact="${isHome?1:0}">${section(isHome)}</div>`;
  const anchor=isHome?document.getElementById('cl-next'):document.getElementById('cl-sched');
  if(anchor) anchor.insertAdjacentHTML('afterend',sec); else A.insertAdjacentHTML('afterbegin',sec);
  let at=0; try{ at=(JSON.parse(localStorage.getItem(CACHE)||'{}').at)||0; }catch(e){}
  if(!W.data||Date.now()-at>TTL) load().then(draw);
};
load().then(draw);
// автообновление: пока сайт открыт — раз в 15 минут; при возвращении в сайт / приложение — сразу, если данные старше 10 минут
setInterval(()=>{ if(document.visibilityState==='visible') load(true).then(draw); },TTL);
const stale=()=>!W.at||Date.now()-W.at>10*60e3;
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&stale()) load(true).then(draw); });
window.addEventListener('pageshow',()=>{ if(stale()) load(true).then(draw); });
window.addEventListener('online',()=>load(true).then(draw));
})();
;
/* ==== extras.js ==== */
// Softball Baku — лента событий на главной и карта ударов на странице игрока.
// Всё считается из протоколов игр (data/games/*.json → box и plays), без сервера.
'use strict';
(function(){

const HITS=['1B','2B','3B','HR'];
Object.assign(I18N.ru,{
  fdTitle:'Лента событий',fdHint:'обновляется после каждой игры',
  fdGame:(a,sa,sb,b)=>`${a} ${sa}:${sb} ${b}`,fdGameSub:n=>`Игрок матча — ${n}`,
  fdFirstHR:n=>`${n} выбил первый хоум-ран`,fdMultiHR:(n,k)=>`${n}: ${k} хоум-рана за игру`,
  fdStreak:(n,k)=>`${n} — ${k} игры подряд с хитом`,fdBig:(n,r)=>`${n} сыграл на ${r}`,
  fdRecH:(n,k)=>`Новый рекорд: ${n} — ${k} хитов за игру`,fdRecRBI:(n,k)=>`Новый рекорд: ${n} — ${k} RBI за игру`,
  fdDebut:n=>`${n} провёл первую игру`,fdPerfect:(n,h,ab)=>`${n} — ${h} из ${ab}, ни одного аута на бите`,
  spTitle:'Карта ударов',spGround:'по земле',spFly:'в воздухе',spLine:'лайн-драйв',spReplay:'Повторить',spHint:'куда игрок отправляет мяч',spHit:'хит',spOut:'аут',spErr:'ошибка защиты',
  spLeft:'влево',spCenter:'центр',spRight:'вправо',spBalls:n=>`мячей в игре: ${n}`,
  spNoDir:'Направление хитов записывается с новых игр — пока на карте в основном ауты.',spFew:'Пока нет мячей с известным направлением — карта заполнится с новыми играми.'
});
Object.assign(I18N.az,{
  fdTitle:'Hadisələr lenti',fdHint:'hər oyundan sonra yenilənir',
  fdGame:(a,sa,sb,b)=>`${a} ${sa}:${sb} ${b}`,fdGameSub:n=>`Oyunun ən yaxşısı — ${n}`,
  fdFirstHR:n=>`${n} ilk homeranını vurdu`,fdMultiHR:(n,k)=>`${n}: bir oyunda ${k} homeran`,
  fdStreak:(n,k)=>`${n} — ardıcıl ${k} oyunda hit`,fdBig:(n,r)=>`${n} ${r} reytinqlə oynadı`,
  fdRecH:(n,k)=>`Yeni rekord: ${n} — bir oyunda ${k} hit`,fdRecRBI:(n,k)=>`Yeni rekord: ${n} — bir oyunda ${k} RBI`,
  fdDebut:n=>`${n} ilk oyununu keçirdi`,fdPerfect:(n,h,ab)=>`${n} — ${ab} vuruşdan ${h} hit, bir dəfə də aut olmadı`,
  spTitle:'Zərbə xəritəsi',spGround:'yerlə',spFly:'havadan',spLine:'düz zərbə',spReplay:'Təkrarla',spHint:'oyunçu topu hara göndərir',spHit:'hit',spOut:'aut',spErr:'müdafiə səhvi',
  spLeft:'sola',spCenter:'mərkəz',spRight:'sağa',spBalls:n=>`oyundakı toplar: ${n}`,
  spNoDir:'Hitlərin istiqaməti yeni oyunlardan qeyd olunur — hələlik xəritədə əsasən autlar var.',spFew:'Hələ istiqaməti məlum olan top yoxdur — xəritə yeni oyunlarla dolacaq.'
});
Object.assign(I18N.en,{
  fdTitle:'Activity feed',fdHint:'updates after every game',
  fdGame:(a,sa,sb,b)=>`${a} ${sa}:${sb} ${b}`,fdGameSub:n=>`Player of the game — ${n}`,
  fdFirstHR:n=>`${n} hit his first home run`,fdMultiHR:(n,k)=>`${n}: ${k} home runs in one game`,
  fdStreak:(n,k)=>`${n} — hits in ${k} straight games`,fdBig:(n,r)=>`${n} played to a ${r}`,
  fdRecH:(n,k)=>`New record: ${n} — ${k} hits in a game`,fdRecRBI:(n,k)=>`New record: ${n} — ${k} RBI in a game`,
  fdDebut:n=>`${n} played his first game`,fdPerfect:(n,h,ab)=>`${n} — ${h} for ${ab}, never out at the plate`,
  spTitle:'Spray Chart',spGround:'ground ball',spFly:'fly ball',spLine:'line drive',spReplay:'Replay',spHint:'where this batter hits the ball',spHit:'hit',spOut:'out',spErr:'reached on error',
  spLeft:'left field',spCenter:'center field',spRight:'right field',spBalls:n=>`batted balls: ${n}`,
  spNoDir:'Hit locations are tracked from the next game on, so for now the chart mostly shows outs.',spFew:'No batted balls with a known location yet. The chart fills in as new games are scored.'
});

const P=id=>S.players[id];
const nm=id=>{ const p=P(id); return p?esc(pname(p)):esc(id); };

/* ---------- лента событий ---------- */
function feedEvents(){
  const games=S.games.filter(g=>g.stats), out=[];
  const hrSeen={}, played={}, streak={}, rec={H:0,RBI:0};
  games.forEach((g,gi)=>{
    const ev=[], add=(ic,txt,href,pid,w)=>ev.push({g,ic,txt,href,pid,w});
    const win=g.score.A>g.score.B?'A':g.score.B>g.score.A?'B':null, lose=win==='A'?'B':'A';
    const a=win||'A', b=win?lose:'B';
    add('game',T('fdGame')(esc(g.teams[a].name),g.score[a],g.score[b],esc(g.teams[b].name))+(g.mvp?`<span>${T('fdGameSub')(nm(g.mvp.player))}</span>`:''),`#game-${g.id}`,g.mvp&&g.mvp.player,0);
    const recH=rec.H, recR=rec.RBI;
    for(const x of g.box){ const id=x.player; if(!P(id)) continue;
      if(gi>0&&!played[id]) add('debut',T('fdDebut')(nm(id)),`#player-${id}`,id,9);
      played[id]=true;
      if(x.HR>0&&!hrSeen[id]) add('hr',T('fdFirstHR')(nm(id)),`#player-${id}`,id,2);
      if(x.HR>1) add('hr',T('fdMultiHR')(nm(id),x.HR),`#player-${id}`,id,3);
      if(x.HR>0) hrSeen[id]=true;
      streak[id]=x.H>0?(streak[id]||0)+1:0;
      if(streak[id]>=3) add('streak',T('fdStreak')(nm(id),streak[id]),`#player-${id}`,id,4);
      if(x.rating>=9) add('big',T('fdBig')(nm(id),x.rating.toFixed(1)),`#player-${id}`,id,5);
      if(x.AB>=4&&x.H===x.AB) add('perfect',T('fdPerfect')(nm(id),x.H,x.AB),`#player-${id}`,id,6);
      if(gi>0&&x.H>recH&&x.H>=3) add('rec',T('fdRecH')(nm(id),x.H),`#player-${id}`,id,1);
      if(gi>0&&x.RBI>recR&&x.RBI>=3) add('rec',T('fdRecRBI')(nm(id),x.RBI),`#player-${id}`,id,1);
      rec.H=Math.max(rec.H,x.H); rec.RBI=Math.max(rec.RBI,x.RBI);
    }
    out.push(...ev);
  });
  if(window.achFeed) for(const a of achFeed()) out.push({g:a.g,ic:'ach',txt:a.txt,href:`#player-${a.pid}`,pid:a.pid,w:a.w});
  return out;
}
const FD_IC={game:'plate',debut:'cap',hr:'hr',streak:'fire',big:'star',perfect:'target',rec:'trophy',ach:'medal'};
/* ---------- лента событий в виде газеты (25.11.2026): 3 варианта оформления, выбор — localStorage sb.fdv (a/b/c) ---------- */
Object.assign(I18N.ru,{npName:'Вестник Softball Baku',npTag:'Еженедельная газета любительского софтбола · Баку',npNo:n=>`№ ${n}`,npPrice:'Цена: одна хорошая подача',npPrev:'Прошлые выпуски',npMore:'Читать',npBrief:'Коротко',
  npK:{game:'Итог игры',hr:'Хоум-ран',streak:'Серия',big:'Звезда игры',perfect:'Идеальная игра',rec:'Рекорд',debut:'Дебют',ach:'Достижение'},npMvp:'Игрок матча',npRt:'рейтинг'});
Object.assign(I18N.az,{npName:'Softball Baku Qəzeti',npTag:'Həvəskar softbolun həftəlik qəzeti · Bakı',npNo:n=>`№ ${n}`,npPrice:'Qiyməti: bir yaxşı atış',npPrev:'Əvvəlki saylar',npMore:'Oxu',npBrief:'Qısa xəbərlər',
  npK:{game:'Oyunun nəticəsi',hr:'Homeran',streak:'Seriya',big:'Oyunun ulduzu',perfect:'Mükəmməl oyun',rec:'Rekord',debut:'Debüt',ach:'Nailiyyət'},npMvp:'Oyunun ən yaxşısı',npRt:'reytinq'});
Object.assign(I18N.en,{npName:'The Softball Baku Times',npTag:'The weekly paper of amateur softball · Baku',npNo:n=>`No. ${n}`,npPrice:'Price: one good pitch',npPrev:'Past issues',npMore:'Read',npBrief:'In brief',
  npK:{game:'Final score',hr:'Home run',streak:'Streak',big:'Star of the game',perfect:'Perfect day',rec:'Record',debut:'Debut',ach:'Achievement'},npMvp:'Player of the game',npRt:'rating'});
const strip=s=>String(s).replace(/<span>.*?<\/span>/,'');
function paperIssues(){
  const games=S.games.filter(g=>g.stats); if(!games.length) return [];
  const all=feedEvents();
  return [...games].reverse().map(g=>({g,no:games.indexOf(g)+1,ev:all.filter(e=>e.g===g&&e.ic!=='game').sort((p,q)=>p.w-q.w)}));
}
function bigPhoto(p,cls){ return p&&p.photo?`<img class="${cls}" src="${avSrc(p.photo,'xl')}" alt="${esc(pname(p))}" loading="lazy">`:`<span class="${cls} np-nophoto">⚾</span>`; }
function feedBlock(){
  const I=paperIssues(); if(!I.length) return '';
  const v=(()=>{ try{ const q=new URLSearchParams(location.search).get('gazeta'); if(/^[abc]$/.test(q||'')) localStorage.setItem('sb.fdv',q); return localStorage.getItem('sb.fdv')||'c'; }catch(e){ return 'c'; } })(); // ?gazeta=a|b|c — посмотреть вариант
  const cur=I[0], g=cur.g, win=g.score.A>g.score.B?'A':g.score.B>g.score.A?'B':null, a=win||'A', b=a==='A'?'B':'A';
  const mvp=g.mvp&&P(g.mvp.player), K=T('npK'), date=fmtDate(g.date,{day:'numeric',month:'long',year:'numeric'});
  const head=`${esc(g.teams[a].name)} ${g.score[a]}:${g.score[b]} ${esc(g.teams[b].name)}`;
  const lead=mvp?`${T('npMvp')} — <b>${esc(pname(mvp))}</b>, ${T('npRt')} ${g.mvp.rating.toFixed(1)}`:''; // без вложенных ссылок: вся заметка — ссылка на игру
  const items=cur.ev.slice(0,v==='c'?6:5);
  const prev=I.slice(1,4).map(x=>{ const w=x.g.score.A>=x.g.score.B?'A':'B', l=w==='A'?'B':'A';
    return `<a class="np-prev-i" href="#game-${x.g.id}"><b>${T('npNo')(x.no)}</b> · ${fmtDate(x.g.date,{day:'numeric',month:'short'})}<span>${esc(x.g.teams[w].name)} ${x.g.score[w]}:${x.g.score[l]} ${esc(x.g.teams[l].name)}</span></a>`; }).join('');
  let h='';
  if(v==='a'){ // классическая газета: шапка с названием, крупный заголовок, колонки
    h=`<div class="np np-a"><div class="np-mast"><div class="np-meta"><span>${T('npNo')(cur.no)}</span><span>${date}</span><span>${T('npPrice')}</span></div>
      <h3 class="np-title">${T('npName')}</h3><div class="np-tag">${T('npTag')}</div></div>
      <a class="np-lead" href="#game-${g.id}"><div class="np-lead-t"><span class="np-kick">${K.game}</span><h4>${head}</h4><p>${lead}</p></div>${mvp?`<figure>${bigPhoto(mvp,'np-ph')}<figcaption>${esc(pname(mvp))}</figcaption></figure>`:''}</a>
      <div class="np-cols">${items.map(e=>{ const p=e.pid&&P(e.pid); return `<a class="np-art" href="${e.href}"><span class="np-kick">${K[e.ic]||''}</span><p>${e.txt}</p>${p?`<span class="np-by">${av(p)}${esc(pname(p))}</span>`:''}</a>`; }).join('')}</div>
      ${prev?`<div class="np-prev"><span class="np-prev-h">${T('npPrev')}</span>${prev}</div>`:''}</div>`;
  } else if(v==='b'){ // спортивный таблоид: красная шапка, огромный заголовок, фото звезды, колонка «Коротко»
    h=`<div class="np np-b"><div class="np-mast"><h3 class="np-title">${T('npName')}</h3><span>${T('npNo')(cur.no)} · ${date}</span></div>
      <div class="np-b-grid"><a class="np-lead" href="#game-${g.id}">${mvp?bigPhoto(mvp,'np-ph'):''}<div class="np-lead-t"><span class="np-kick">${K.game}</span><h4>${head}</h4><p>${lead}</p></div></a>
      <div class="np-brief"><div class="np-brief-h">${T('npBrief')}</div>${items.map(e=>{ const p=e.pid&&P(e.pid); return `<a class="np-art" href="${e.href}">${p?av(p):''}<div><span class="np-kick">${K[e.ic]||''}</span><p>${e.txt}</p></div></a>`; }).join('')}</div></div>
      ${prev?`<div class="np-prev"><span class="np-prev-h">${T('npPrev')}</span>${prev}</div>`:''}</div>`;
  } else { // вырезки из газеты на пробковой доске
    const rot=[-2.2,1.6,-1.2,2.4,-1.8,1.1,-.8], seen=new Set(mvp?[mvp.id]:[]);
    h=`<div class="np np-c"><a class="np-clip np-clip-lead" href="#game-${g.id}" style="--r:-1deg"${mvp?` data-pid="${mvp.id}"`:''}><span class="np-tape"></span><div class="np-paper-name">${T('npName')} · ${T('npNo')(cur.no)} · ${date}</div><div class="np-cl-row"><div><h4>${head}</h4><p>${lead}</p></div>${mvp?bigPhoto(mvp,'np-ph'):''}</div></a>
      ${items.map((e,i)=>{ const p=e.pid&&P(e.pid), ph=p&&!seen.has(p.id); if(p) seen.add(p.id); return `<a class="np-clip" href="${e.href}" style="--r:${rot[i%rot.length]}deg"${p?` data-pid="${p.id}"`:''}><span class="np-tape"></span><span class="np-kick">${K[e.ic]||''}</span>${ph?bigPhoto(p,'np-ph'):''}<p>${e.txt}</p></a>`; }).join('')}</div>`;
  }
  return `<div class="section-title"><h2>${T('fdTitle')}</h2><span class="hint">${T('fdHint')}</span></div>${h}`;
}
window.fdVariant=v=>{ try{ localStorage.setItem('sb.fdv',v); }catch(e){} const s=document.querySelector('.feed-sec'); if(s) s.innerHTML=feedBlock(); };

/* ---------- карта ударов ---------- */
const XY={P:[150,168],C:[150,226],'1B':[204,160],'2B':[180,124],SS:[120,124],'3B':[96,160],LF:[62,82],LCF:[104,54],CF:[150,42],RCF:[196,54],RF:[238,82]};
const SIDE={'3B':'L',SS:'L',LF:'L',LCF:'C',CF:'C',RCF:'C',P:'C',C:'C','2B':'R','1B':'R',RF:'R'};
function posOf(g,id){ const b=g.box.find(x=>x.player===id); return b?b.pos:null; }
// как летел мяч: g — по земле (прямая), l — лайн-драйв (лёгкая дуга), f — флай (высокая дуга)
const INF=['P','C','1B','2B','3B','SS'];
function trajOf(r,pos,bt){
  if(bt==='g'||bt==='l'||bt==='f') return bt;   // записано в счётчике
  const inf=INF.includes(pos);
  if(r==='GO'||r==='FC') return 'g';
  if(r==='FO'||r==='SAC') return 'f';
  if(r==='HR'||r==='3B') return 'f';
  if(r==='2B') return inf?'g':'l';
  if(r==='1B') return inf?'g':'l';
  return inf?'g':'f';   // ROE: по зоне ошибки
}
function ballsOf(p){
  const out=[]; let hitsNoDir=0;
  for(const {game:g} of p.log){ if(!g.plays) continue;
    for(const x of g.plays){ if(x.b!==p.id) continue;
      let pos=null, kind=null;
      if(HITS.includes(x.r)){ kind='h'; pos=x.d||(x.f&&x.f[0]?posOf(g,x.f[0]):null); if(!pos){ hitsNoDir++; continue; } }
      else if(['GO','FO','FC','SAC'].includes(x.r)&&(x.d||x.f&&x.f[0])){ kind='o'; pos=x.d||posOf(g,x.f[0]); }
      else if(x.r==='ROE'&&(x.d||x.e&&x.e[0])){ kind='e'; pos=x.d||posOf(g,x.e[0]); }   // d — куда ушёл мяч (ошибиться мог принимающий, напр. 1B)
      if(pos&&XY[pos]) out.push({pos,kind,r:x.r,ow:x.r==='HR'&&!!x.ow,tr:trajOf(x.r,pos,x.bt)});
    } }
  return {balls:out,hitsNoDir};
}
window.SPRAY={XY,SIDE,HITS,posOf,trajOf}; // для scout.js
const R_=new Proxy({},{get:(o,k)=>((I18N[LANG]&&I18N[LANG].pbR)||{})[k]});
window.spReplay=btn=>{ const sv=btn.closest('.spray').querySelector('.sp-svg'); sv.classList.remove('go'); void sv.getBoundingClientRect(); sv.classList.add('go'); };
function spObserve(){
  document.querySelectorAll('.sp-svg:not(.obs)').forEach(sv=>{ sv.classList.add('obs');
    if(!('IntersectionObserver' in window)){ sv.classList.add('go'); return; }
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ sv.classList.add('go'); io.disconnect(); } }),{threshold:.35}); io.observe(sv); });
}
function spray(p){
  if(!p.log||!p.log.some(l=>l.game.plays)) return '';
  const {balls,hitsNoDir}=ballsOf(p);
  let h=`<div class="section-title"><h2>${T('spTitle')}</h2><span class="hint">${T('spHint')}</span></div><div class="card spray">`;
  if(balls.length<1) return h+`<p class="muted sp-note">${T('spFew')}</p></div>`;
  const by={}; balls.forEach(b=>(by[b.pos]=by[b.pos]||[]).push(b));
  const COL={h:'var(--r-good)',o:'var(--r-low)',e:'var(--amber)'};
  let svg=`<svg viewBox="0 0 300 250" class="sp-svg" role="img" aria-label="${T('spTitle')}">
    <path d="M150 236 L14 100 A190 190 0 0 1 286 100 Z" fill="#CFE8D6"/>
    <path d="M150 236 L14 100 A190 190 0 0 1 286 100 Z" fill="none" stroke="#7FB894" stroke-width="2"/>
    <path d="M150 236 L204 176 L150 124 L96 176 Z" fill="#E6D3BC"/>
    <path d="M150 236 L204 176 L150 124 L96 176 Z" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
    ${[[204,176],[150,124],[96,176]].map(([x,y])=>`<rect x="${x-4}" y="${y-4}" width="8" height="8" transform="rotate(45 ${x} ${y})" fill="#FFFFFF" stroke="#8A99B0" stroke-width=".8"/>`).join('')}
    <path d="M145 233 h10 v4 l-5 4 l-5 -4 z" fill="#FFFFFF" stroke="#8A99B0" stroke-width=".8"/>`;
  const HX=150, HY=230; let paths='', dots='', labels='', k=0;
  for(const [pos,L] of Object.entries(by)){ const [cx,cy]=XY[pos], n=L.length;
    L.sort((a,b)=>'hoe'.indexOf(a.kind)-'hoe'.indexOf(b.kind)).forEach((b,i)=>{ // точки по спирали вокруг зоны
      const a=i*2.4, r=i?5+3.2*Math.sqrt(i):0;
      let x=cx+r*Math.cos(a), y=cy+r*Math.sin(a);
      if(b.ow){ const dx=x-HX, dy=y-HY, d=Math.hypot(dx,dy)||1; x=HX+dx/d*Math.max(d,224); y=HY+dy/d*Math.max(d,224); } // хоум-ран за забор — мяч за дугой (15.12.2026); хоум-ран в поле остаётся в поле
      const dx=x-HX, dy=y-HY, d=Math.hypot(dx,dy)||1;
      // дуга: контрольная точка сдвинута перпендикулярно (вид сверху, как на трансляциях)
      const bend=b.tr==='f'?0.32:b.tr==='l'?0.12:0, side=dx>=0?-1:1;
      const mx=HX+dx/2+(-dy/d)*d*bend*side, my=HY+dy/2+(dx/d)*d*bend*side;
      const dpath=b.tr==='g'?`M${HX} ${HY} L${x.toFixed(1)} ${y.toFixed(1)}`:`M${HX} ${HY} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      const del=(k*0.12).toFixed(2); k++;
      paths+=`<path class="sp-tr sp-${b.tr}" d="${dpath}" pathLength="1" stroke="${COL[b.kind]}" style="animation-delay:${del}s"><title>${pos} · ${R_[b.r]||b.r}</title></path>`;
      if(b.tr==='g') paths+=`<path class="sp-hop" d="${dpath}" pathLength="1" stroke="${COL[b.kind]}" style="animation-delay:${del}s"/>`;
      if(b.ow){ paths=paths.replace(/class="sp-tr sp-f"([^>]*)stroke="[^"]*"([^>]*)><title>([^<]*)<\/title><\/path>$/,`class="sp-tr sp-f sp-owtr"$1stroke="url(#spOW)"$2><title>$3</title></path>`);
        dots+=`<g class="sp-ow" style="animation-delay:${(+del+0.55).toFixed(2)}s;transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px"><polygon points="${(()=>{let s='';for(let q=0;q<16;q++){const a=Math.PI/8*q, r=q%2?5.5:11;s+=`${(x+r*Math.cos(a)).toFixed(1)},${(y+r*Math.sin(a)).toFixed(1)} `;}return s;})()}" class="sp-ow-st" fill="#FFD23F" stroke="#E8590C" stroke-width="1.2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="#fff" stroke="#E8590C" stroke-width="1"/><title>${pos} · ${T('pbOW')}</title></g>`; return; }
      if(b.r==='HR') { dots+=`<circle class="sp-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="${COL.h}" stroke="#FFD23F" stroke-width="2.4" style="animation-delay:${(+del+0.55).toFixed(2)}s"><title>${pos} · ${T('pbIP')}</title></circle>`; return; }
      dots+=`<circle class="sp-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${COL[b.kind]}" stroke="#FFFFFF" stroke-width="1.2" style="animation-delay:${(+del+0.55).toFixed(2)}s"><title>${pos} · ${R_[b.r]||b.r}</title></circle>`; });
    labels+=`<text x="${cx}" y="${cy-12-Math.min(14,3.2*Math.sqrt(n))}" text-anchor="middle" font-size="10" font-weight="800" fill="#2C3F5C">${pos} · ${n}</text>`;
  }
  const nOW=balls.filter(b=>b.ow).length, nIP=balls.filter(b=>b.r==='HR'&&!b.ow).length;
  if(nOW) svg+=`<defs><linearGradient id="spOW" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFB703"/><stop offset="1" stop-color="#E8590C"/></linearGradient></defs><path class="sp-fence" d="M14 100 A190 190 0 0 1 286 100" fill="none" stroke="#E8590C" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  svg+=`<g fill="none">${paths}</g>${dots}${labels}`;
  svg+='</svg>';
  const side={L:0,C:0,R:0}; balls.forEach(b=>side[SIDE[b.pos]]++); const tot=balls.length, pct=k=>Math.round(side[k]/tot*100);
  const cnt=k=>balls.filter(b=>b.kind===k).length;
  h+=`<div class="sp-wrap">${svg}<div class="sp-side">
      <div class="sp-bars">${[['L','spLeft'],['C','spCenter'],['R','spRight']].map(([k,l])=>`<div class="sp-bar"><span>${T(l)}</span><i><b style="width:${pct(k)}%"></b></i><em>${pct(k)}%</em></div>`).join('')}</div>
      <div class="sp-leg"><span><i style="background:var(--r-good)"></i>${T('spHit')} · ${cnt('h')}</span><span><i style="background:var(--r-low)"></i>${T('spOut')} · ${cnt('o')}</span>${cnt('e')?`<span><i style="background:var(--amber)"></i>${T('spErr')} · ${cnt('e')}</span>`:''}${nOW?`<span class="sp-lg-ow"><b>💥</b>${T('pbOW')} · ${nOW}</span>`:''}${nIP?`<span><i style="background:var(--r-good);box-shadow:0 0 0 2px #FFD23F"></i>${T('pbIP')} · ${nIP}</span>`:''}</div>
      <div class="sp-leg sp-leg2"><span><svg width="26" height="10" aria-hidden="true"><path d="M1 8 L25 2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M7 6.5 L19 3.5" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 6" fill="none" opacity=".6"/></svg>${T('spGround')}</span><span><svg width="26" height="12" aria-hidden="true"><path d="M1 10 Q10 -2 25 6" stroke="currentColor" stroke-width="2" fill="none"/></svg>${T('spFly')}</span><button type="button" class="cl-link sp-replay" onclick="spReplay(this)">↻ ${T('spReplay')}</button></div>
      <div class="muted sp-note">${T('spBalls')(tot)}${hitsNoDir?` · ${T('spNoDir')}`:''}</div></div></div></div>`;
  return h;
}

/* ---------- подключение ---------- */
const _pe=window.playerExtras;
window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''}; return {top:r.top,bottom:spray(p)+r.bottom}; };
const _route=route; route=function(){
  _route();
  setTimeout(spObserve,0);
  const h=(location.hash||'').slice(1), page=h.split('-')[0], FR=window.FEATURE_ROUTES||{};
  const isHome=!['player','game','games'].includes(page)&&!FR[page];
  if(!isHome||!S.league) return;
  const f=feedBlock(); if(!f) return;
  // 16.11.2026: лента событий — после таблицы рейтинга (раньше была сразу после лидеров)
  const lb=document.querySelector('#app #lb'), anchor=(lb&&lb.closest('.tablewrap'))||document.querySelector('#app .podium');
  const box=document.createElement('div'); box.className='feed-sec'; box.innerHTML=f;
  if(anchor) anchor.after(box); else app().appendChild(box);
};
})();
;
/* ==== mvpvote.js ==== */
/* Голосование «Игрок матча» среди игроков (16.11.2026).
   Админ на странице «Админ» создаёт голосование на дату игры и отмечает, кто был на игре.
   Голосуют только вошедшие игроки, которые были на игре; за себя нельзя; голос можно поменять, пока голосование открыто.
   Итоги видны всем после закрытия (админу — сразу). Карточка — на главной (открытое или недавно закрытое голосование)
   и на странице игры с той же датой. Данные — Supabase: mvp_polls, mvp_votes, функции cast_mvp_vote / mvp_results / mvp_count
   (supabase/schema.sql, раздел 6d). */
(function(){
  if(!window.CL||!CL.ctx) return;
  Object.assign(I18N.ru,{mvTitle:'Игрок матча — голос игроков',mvSub:'голосуют те, кто был на игре · за себя нельзя',mvVoted:(n,m)=>`проголосовали ${n} из ${m}`,
    mvLogin:'Войти, чтобы проголосовать',mvNotAtt:'Голосуют только игроки, которые были на этой игре.',mvNotPlayer:'Голосуют только игроки команды. Привяжите аккаунт к себе в составе в профиле.',
    mvPick:'Выберите лучшего игрока матча:',mvMine:'ваш голос',mvChange:'Голос можно поменять, пока голосование открыто.',mvThanks:'Голос принят',
    mvClosed:'Голосование закрыто',mvRes:'Итоги голосования',mvWinner:'Выбор игроков',mvVotesN:n=>`${n} ${n%10===1&&n%100!==11?'голос':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'голоса':'голосов'}`,
    mvNoVotes:'Голосов не было',mvAdmin:'Голосование «Игрок матча»',mvAdmHint:'Отметьте, кто был на игре, — только они смогут голосовать (за себя нельзя).',
    mvDate:'Дата игры',mvAtt:'Были на игре',mvAll:'все',mvNone:'никого',mvFrom:'Взять из «буду»',mvFromBox:'Взять из протокола',mvSave:'Сохранить и открыть голосование',mvSaved:'Голосование открыто',
    mvClose:'Закрыть голосование',mvReopen:'Открыть снова',mvDel:'Удалить',mvDelQ:'Удалить голосование вместе с голосами?',mvEdit:'Изменить',mvStOpen:'идёт',mvStClosed:'закрыто',mvNoPolls:'Голосований пока нет',
    mvNeed2:'Отметьте хотя бы двух игроков',mvAdmLive:'админу итоги видны сразу',mvLive:'голосование открытое',mvWho:'Кто за кого',
    mvE:{mvp_not_player:'Голосуют только игроки команды',mvp_closed:'Голосование уже закрыто',mvp_not_attendee:'Голосуют только те, кто был на игре',mvp_bad_candidate:'Этого игрока не было на игре',mvp_self:'За себя голосовать нельзя'}});
  Object.assign(I18N.az,{mvTitle:'Oyunun ən yaxşısı — oyunçuların səsi',mvSub:'oyunda olanlar səs verir · özünə səs vermək olmaz',mvVoted:(n,m)=>`${m} nəfərdən ${n} səs verdi`,
    mvLogin:'Səs vermək üçün daxil olun',mvNotAtt:'Yalnız bu oyunda olan oyunçular səs verir.',mvNotPlayer:'Yalnız komanda oyunçuları səs verir. Profildə hesabınızı heyətdəki adınıza bağlayın.',
    mvPick:'Oyunun ən yaxşı oyunçusunu seçin:',mvMine:'sizin səsiniz',mvChange:'Səsvermə açıq olduqca səsi dəyişmək olar.',mvThanks:'Səs qəbul edildi',
    mvClosed:'Səsvermə bağlanıb',mvRes:'Səsvermənin nəticələri',mvWinner:'Oyunçuların seçimi',mvVotesN:n=>`${n} səs`,mvLive:'açıq səsvermə',mvWho:'Kim kimə səs verdi',
    mvNoVotes:'Səs verilməyib',mvAdmin:'«Oyunun ən yaxşısı» səsverməsi',mvAdmHint:'Oyunda kimlərin olduğunu qeyd edin — yalnız onlar səs verə biləcək (özünə olmaz).',
    mvDate:'Oyunun tarixi',mvAtt:'Oyunda olanlar',mvAll:'hamısı',mvNone:'heç kim',mvFrom:'«Gələcəyəm»dən götür',mvFromBox:'Protokoldan götür',mvSave:'Yadda saxla və səsverməni aç',mvSaved:'Səsvermə açıldı',
    mvClose:'Səsverməni bağla',mvReopen:'Yenidən aç',mvDel:'Sil',mvDelQ:'Səsvermə səslərlə birlikdə silinsin?',mvEdit:'Dəyiş',mvStOpen:'gedir',mvStClosed:'bağlanıb',mvNoPolls:'Hələ səsvermə yoxdur',
    mvNeed2:'Ən azı iki oyunçu qeyd edin',mvAdmLive:'admin nəticələri dərhal görür',
    mvE:{mvp_not_player:'Yalnız komanda oyunçuları səs verir',mvp_closed:'Səsvermə artıq bağlanıb',mvp_not_attendee:'Yalnız oyunda olanlar səs verir',mvp_bad_candidate:'Bu oyunçu oyunda olmayıb',mvp_self:'Özünə səs vermək olmaz'}});
  Object.assign(I18N.en,{mvTitle:'Player of the game — players’ vote',mvSub:'only those who played can vote · no voting for yourself',mvVoted:(n,m)=>`${n} of ${m} voted`,
    mvLogin:'Log in to vote',mvNotAtt:'Only players who were at this game can vote.',mvNotPlayer:'Only team players can vote. Link your account to yourself in the roster in your profile.',
    mvPick:'Pick the best player of the game:',mvMine:'your vote',mvChange:'You can change your vote while voting is open.',mvThanks:'Vote saved',
    mvClosed:'Voting closed',mvRes:'Voting results',mvWinner:'Players’ choice',mvVotesN:n=>`${n} vote${n===1?'':'s'}`,mvLive:'open ballot',mvWho:'Who voted for whom',
    mvNoVotes:'No votes',mvAdmin:'“Player of the game” vote',mvAdmHint:'Mark who was at the game — only they can vote (not for themselves).',
    mvDate:'Game date',mvAtt:'At the game',mvAll:'all',mvNone:'none',mvFrom:'Take from “going”',mvFromBox:'Take from the box score',mvSave:'Save and open voting',mvSaved:'Voting is open',
    mvClose:'Close voting',mvReopen:'Reopen',mvDel:'Delete',mvDelQ:'Delete this vote together with all votes?',mvEdit:'Edit',mvStOpen:'open',mvStClosed:'closed',mvNoPolls:'No votes yet',
    mvNeed2:'Mark at least two players',mvAdmLive:'admin sees results right away',
    mvE:{mvp_not_player:'Only team players can vote',mvp_closed:'Voting is already closed',mvp_not_attendee:'Only those who were at the game can vote',mvp_bad_candidate:'This player was not at the game',mvp_self:'You cannot vote for yourself'}});

  const X=()=>CL.ctx(), esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const M={polls:null,mine:{},count:{},res:{},at:0,busy:null};
  const nm=id=>{ const p=S.players[id]; return p?pname(p):id; };
  const me=()=>{ const c=X().C; return c.profile&&['player','admin'].includes(c.profile.role)?c.profile.player_id:null; };
  const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const errMsg=e=>{ const m=(e&&e.message)||''; const k=Object.keys(T('mvE')).find(k=>m.includes(k)); return k?T('mvE')[k]:m; };

  function load(force){
    const c=X().C; if(!c.ok||!c.sb) return Promise.resolve();
    const uid=c.user?c.user.id:''; if(!force&&M.polls&&Date.now()-M.at<60e3&&M.uid===uid) return Promise.resolve();
    if(M.busy) return M.busy;
    M.busy=(async()=>{
      const {data,error}=await c.sb.from('mvp_polls').select('*').order('game_id',{ascending:false}).limit(8);
      if(error){ console.warn('[mvp]',error.message); M.polls=[]; return; }
      M.polls=data||[]; M.at=Date.now(); M.uid=c.user?c.user.id:'';
      await Promise.all(M.polls.map(async p=>{
        const a=await c.sb.rpc('mvp_count',{p_game:p.game_id}); M.count[p.game_id]=a.data||0;
        const r=await c.sb.rpc('mvp_results',{p_game:p.game_id}); M.res[p.game_id]=r.data||[];
        const b=await c.sb.rpc('mvp_ballots',{p_game:p.game_id}); M.bal=M.bal||{}; M.bal[p.game_id]=b.error?null:(b.data||[]);
      }));
      M.mine={};
      if(c.user){ const v=await c.sb.from('mvp_votes').select('game_id,candidate,voter').eq('voter',c.user.id); (v.data||[]).forEach(x=>M.mine[x.game_id]=x.candidate); }
    })().finally(()=>{M.busy=null;});
    return M.busy;
  }

  function avatar(id){ const p=S.players[id]; return p?av(p):`<span class="av"></span>`; }
  function card(p){
    const c=X().C, mine=me(), att=p.attendees||[], n=M.count[p.game_id]||0, adm=X().isAdmin();
    const g=S.games.find(x=>x.id===p.game_id);
    let h=`<div class="card mv-card" data-mv="${esc(p.game_id)}"><div class="mv-head"><div><span class="eyebrow">🏆 ${T('mvTitle')}</span>
      <div class="mv-date">${g?`<a href="#game-${esc(p.game_id)}">${fmtDate(p.game_id)}</a>`:fmtDate(p.game_id)} · ${p.status==='open'?T('mvVoted')(n,att.length):T('mvClosed')}</div></div>
      ${adm?`<div class="mv-adm">${p.status==='open'?`<button class="btn sm" onclick="MV.status('${esc(p.game_id)}','closed')">${T('mvClose')}</button>`:`<button class="btn sm" onclick="MV.status('${esc(p.game_id)}','open')">${T('mvReopen')}</button>`}</div>`:''}</div>`;
    let res=M.res[p.game_id]||[];
    const bal=(M.bal||{})[p.game_id];   // открытое голосование: видно, кто за кого (SQL 6h)
    if(bal&&bal.length){ const cn={}; bal.forEach(x=>cn[x.candidate]=(cn[x.candidate]||0)+1); res=Object.entries(cn).map(([candidate,votes])=>({candidate,votes})).sort((a,b)=>b.votes-a.votes); }
    if(p.status==='closed'||(adm&&res.length)||(bal&&res.length)){
      const tot=res.reduce((s,r)=>s+r.votes,0), top=res.length?res[0].votes:0;
      h+=`<div class="mv-sub">${p.status==='closed'?T('mvRes'):bal?`${T('mvRes')} · ${T('mvLive')}`:`${T('mvRes')} · ${T('mvAdmLive')}`}</div>`;
      h+=res.length?`<div class="mv-res">${res.slice(0,bal?20:6).map(r=>`<a class="mv-r${r.votes===top?' win':''}" href="#player-${esc(r.candidate)}">${avatar(r.candidate)}<span class="mv-rn">${esc(nm(r.candidate))}${r.votes===top&&p.status==='closed'?` <span class="chip main">${T('mvWinner')}</span>`:''}</span><span class="mv-bar"><i style="width:${tot?Math.round(r.votes/tot*100):0}%"></i></span><b>${T('mvVotesN')(r.votes)}</b></a>`+(bal?`<div class="mv-by">${bal.filter(x=>x.candidate===r.candidate).map(x=>`<span class="mv-bv" title="${esc(nm(x.voter_player))}">${avatar(x.voter_player)}<span>${esc(S.players[x.voter_player]?first(S.players[x.voter_player]):x.voter_player)}</span></span>`).join('')}</div>`:'')).join('')}</div>`:`<div class="muted">${T('mvNoVotes')}</div>`;
    }
    if(bal&&bal.length){
      h+=`<details class="mv-who"><summary>${T('mvWho')} (${bal.length})</summary><div class="mv-wl">${bal.map(x=>`<div class="mv-w">${avatar(x.voter_player)}<span>${esc(nm(x.voter_player))}</span><i>→</i>${avatar(x.candidate)}<b>${esc(nm(x.candidate))}</b></div>`).join('')}</div></details>`;
    }
    if(p.status==='open'){
      if(!c.user) h+=`<p class="mv-note">${T('mvSub')}</p><button class="btn pri" onclick="CL.auth('login')">${T('mvLogin')}</button>`;
      else if(!mine) h+=`<p class="mv-note">${T('mvNotPlayer')}</p>`;
      else if(!att.includes(mine)) h+=`<p class="mv-note">${T('mvNotAtt')}</p>`;
      else{
        const my=M.mine[p.game_id];
        h+=`<p class="mv-note">${T('mvPick')}</p><div class="mv-grid">${att.filter(id=>id!==mine).sort((a,b)=>nm(a).localeCompare(nm(b))).map(id=>`<button type="button" class="mv-c${my===id?' on':''}" onclick="MV.vote('${esc(p.game_id)}','${esc(id)}',this)">${avatar(id)}<span>${esc(nm(id))}</span>${my===id?`<em>${T('mvMine')}</em>`:''}</button>`).join('')}</div><p class="mv-note muted">${T('mvChange')}</p>`;
      }
    }
    return h+'</div>';
  }
  function homePoll(){ if(!M.polls) return null; const o=M.polls.find(p=>p.status==='open'); if(o) return o;
    return M.polls.find(p=>p.status==='closed'&&p.closed_at&&Date.now()-new Date(p.closed_at).getTime()<4*864e5)||null; }
  function page(){ const h=(location.hash||'').slice(1), i=h.indexOf('-'); return {page:i<0?h:h.slice(0,i), id:i<0?'':decodeURIComponent(h.slice(i+1))}; }
  function place(){
    const c=X().C; if(!c.ok) return;
    const {page:pg,id}=page(), FR=window.FEATURE_ROUTES||{}, home=!['player','game','games'].includes(pg)&&!FR[pg];
    document.querySelectorAll('.mv-sec').forEach(e=>e.remove());
    if(pg==='admin'){ if(X().isAdmin()) adminBlock(); return; }
    let p=null, anchor=null;
    if(home){ p=homePoll(); anchor=document.getElementById('cl-next'); }
    else if(pg==='game'){ p=(M.polls||[]).find(x=>x.game_id===id); anchor=document.querySelector('#app .lastgame'); }
    if(!p) return;
    const box=document.createElement('div'); box.className='mv-sec'; box.innerHTML=card(p);
    if(anchor) anchor.after(box); else { const a=document.getElementById('app'); a&&a.prepend(box); }
  }
  async function refresh(force){ await load(force); place(); }

  /* ---------- Админ ---------- */
  const A={date:null,att:null};
  function adminBlock(){
    const live=document.getElementById('adm-live'); if(!live) return;
    if(!A.date){ A.date=ymd(new Date()); }
    const poll=(M.polls||[]).find(p=>p.game_id===A.date);
    if(A.att==null) A.att=new Set(poll?poll.attendees:[]);
    const ids=Object.keys(S.players).sort((a,b)=>nm(a).localeCompare(nm(b)));
    const sec=document.createElement('div'); sec.className='mv-sec';
    sec.innerHTML=`<div class="section-title"><h2>${T('mvAdmin')}</h2><span class="hint">${T('mvAdmHint')}</span></div>
      <div class="card mv-admin"><div class="mv-arow"><label>${T('mvDate')} <input type="date" value="${A.date}" onchange="MV.date(this.value)"></label>
        <span class="mv-qs"><button class="btn sm" onclick="MV.fill('all')">${T('mvAll')}</button><button class="btn sm" onclick="MV.fill('none')">${T('mvNone')}</button>
        <button class="btn sm" onclick="MV.fill('rsvp')">${T('mvFrom')}</button>${S.games.some(g=>g.id===A.date&&g.box&&g.box.length)?`<button class="btn sm" onclick="MV.fill('box')">${T('mvFromBox')}</button>`:''}</span></div>
        <div class="mv-alab">${T('mvAtt')}: <b id="mv-n">${A.att.size}</b></div>
        <div class="mv-checks">${ids.map(id=>`<label class="mv-ck${A.att.has(id)?' on':''}"><input type="checkbox" value="${esc(id)}" ${A.att.has(id)?'checked':''} onchange="MV.tick(this)">${avatar(id)}<span>${esc(nm(id))}</span></label>`).join('')}</div>
        <button class="btn pri" onclick="MV.save()">${T('mvSave')}</button></div>
      <div class="card mv-list">${(M.polls||[]).length?(M.polls||[]).map(p=>`<div class="mv-li"><b>${fmtDate(p.game_id)}</b><span class="chip ${p.status==='open'?'main':''}">${p.status==='open'?T('mvStOpen'):T('mvStClosed')}</span>
        <span class="muted">${T('mvVoted')(M.count[p.game_id]||0,(p.attendees||[]).length)}</span><span class="mv-li-b">
        <button class="btn sm" onclick="MV.edit('${esc(p.game_id)}')">${T('mvEdit')}</button>
        ${p.status==='open'?`<button class="btn sm" onclick="MV.status('${esc(p.game_id)}','closed')">${T('mvClose')}</button>`:`<button class="btn sm" onclick="MV.status('${esc(p.game_id)}','open')">${T('mvReopen')}</button>`}
        <button class="btn sm danger" onclick="MV.del('${esc(p.game_id)}')">${T('mvDel')}</button></span></div>`).join(''):`<div class="muted">${T('mvNoPolls')}</div>`}</div>`;
    const sectTitle=live.previousElementSibling; (sectTitle||live).before(sec);
  }
  async function fillFrom(kind){
    const ids=Object.keys(S.players);
    if(kind==='all') A.att=new Set(ids);
    else if(kind==='none') A.att=new Set();
    else if(kind==='box'){ const g=S.games.find(x=>x.id===A.date); A.att=new Set((g&&g.box||[]).map(b=>b.player)); }
    else if(kind==='rsvp'){
      const c=X().C, d0=new Date(A.date+'T00:00:00'), d1=new Date(d0.getTime()+864e5);
      const ev=await c.sb.from('events').select('id,starts_at').gte('starts_at',d0.toISOString()).lt('starts_at',d1.toISOString());
      const evIds=(ev.data||[]).map(e=>e.id); const set=new Set();
      if(evIds.length){ const r=await c.sb.from('rsvps').select('event_id,user_id,status').in('event_id',evIds);
        (r.data||[]).filter(x=>x.status==='yes').forEach(x=>{ const pr=c.profiles[x.user_id]; if(pr&&pr.player_id) set.add(pr.player_id); }); }
      A.att=set; if(!set.size) toast('—');
    }
    place();
  }
  window.MV={
    vote:async(gid,cand,btn)=>{ const c=X().C; if(btn) btn.classList.add('busy');
      const {error}=await c.sb.rpc('cast_mvp_vote',{p_game:gid,p_candidate:cand});
      if(error){ toast(errMsg(error)); if(btn) btn.classList.remove('busy'); return; }
      toast(T('mvThanks')); M.mine[gid]=cand; await refresh(true); },
    status:async(gid,st)=>{ const c=X().C; const {error}=await c.sb.from('mvp_polls').update({status:st,closed_at:st==='closed'?new Date().toISOString():null}).eq('game_id',gid);
      if(error){ X().fail(error); return; } await refresh(true); },
    del:async gid=>{ if(!confirm(T('mvDelQ'))) return; const c=X().C; const {error}=await c.sb.from('mvp_polls').delete().eq('game_id',gid); if(error){ X().fail(error); return; } if(A.date===gid) A.att=null; await refresh(true); },
    edit:gid=>{ A.date=gid; A.att=null; place(); const el=document.querySelector('.mv-admin'); el&&el.scrollIntoView({block:'center',behavior:'smooth'}); },
    date:v=>{ A.date=v; A.att=null; place(); },
    tick:el=>{ el.checked?A.att.add(el.value):A.att.delete(el.value); el.closest('.mv-ck').classList.toggle('on',el.checked); const n=document.getElementById('mv-n'); if(n) n.textContent=A.att.size; },
    fill:k=>fillFrom(k),
    save:async()=>{ if(A.att.size<2){ toast(T('mvNeed2')); return; } const c=X().C;
      const {error}=await c.sb.from('mvp_polls').upsert({game_id:A.date,attendees:[...A.att],status:'open',closed_at:null});
      if(error){ X().fail(error); return; } toast(T('mvSaved')); await refresh(true); }
  };
  // после каждой отрисовки страницы (и после входа — club.js перерисовывает страницу)
  const _route=route; route=function(){ _route(); place(); load().then(place); };
  setInterval(()=>{ if(document.visibilityState==='visible'&&M.polls&&M.polls.some(p=>p.status==='open')) refresh(true); },90e3);
})();
;
/* ==== lineupvote.js ==== */
/* Голосование за деление на составы (20.11.2026).
   Админ на странице «Составы» (#teams) получает варианты деления и кнопкой «В голосование» складывает их в черновик,
   затем выбирает дату игры и игроков, которые голосуют, и открывает голосование.
   Голосуют только отмеченные игроки (вошедшие, с привязкой к себе в составе); голос можно поменять.
   Как только за вариант больше половины голосующих — он побеждает и голосование закрывается (это делает сервер).
   Админ может закрыть голосование вручную, утвердив любой вариант (например, при ничьей).
   Карточка — на главной (открытое или недавно закрытое голосование) и на странице «Составы».
   Данные — Supabase: lineup_polls, lineup_votes, функции cast_lineup_vote / lineup_counts / lineup_voted (schema.sql, 6g). */
(function(){
  if(!window.CL||!CL.ctx) return;
  Object.assign(I18N.ru,{lpTitle:'Голосование за составы',lpPubT:'Составы на игру',lpPub:'Опубликовать составы',lpPubQ:'Дата игры (ГГГГ-ММ-ДД):',lpPubbed:'Составы опубликованы',lpPubSQL:'Чтобы публиковать составы, выполните SQL из раздела 6j (supabase/schema.sql).',lpVoted:(n,m)=>`проголосовали ${n} из ${m}`,lpOpt:n=>`Вариант ${n}`,
    lpVote:'Голосую за этот',lpMine:'ваш голос',lpLogin:'Войти, чтобы проголосовать',lpNotVoter:'Голосуют только игроки, которых отметил админ.',
    lpNotPlayer:'Голосуют только игроки команды. Привяжите аккаунт к себе в составе (профиль).',lpRule:'Побеждает вариант, за который больше половины голосующих. Голос можно поменять.',
    lpThanks:'Голос принят',lpWon:'Составы определены',lpWinner:'выбран',lpClosed:'Голосование закрыто',lpVotesN:n=>`${n} ${n%10===1&&n%100!==11?'голос':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'голоса':'голосов'}`,
    lpWho:'Голосуют',lpOpenB:'Голосование открытое: видно, кто за какой вариант.',lpAvg:'сила',
    lpAdd:'В голосование',lpAdded:n=>`Вариант добавлен в голосование (вариантов: ${n})`,lpDraft:'Новое голосование за составы',lpDraftHint:'Нажимайте «В голосование» под нужными вариантами деления — они появятся здесь. Позицию можно поменять, стрелкой ⇄ — перевести игрока в другую команду. Нужно минимум 2 варианта.',
    lpDate:'Дата игры',lpVoters:'Кто голосует',lpFromPresent:'кто на игре',lpAll:'все',lpNone:'никого',lpOpen:'Открыть голосование',lpOpened:'Голосование открыто',
    lpNeed2:'Добавьте хотя бы 2 варианта',lpNeedV:'Отметьте хотя бы двух голосующих',lpRm:'Убрать',lpClear:'Очистить',
    lpApprove:'Утвердить этот',lpApproveQ:'Утвердить этот вариант и закрыть голосование?',lpReopen:'Открыть снова',lpDel:'Удалить',lpDelQ:'Удалить голосование вместе с голосами?',
    lpShare:'Ссылка для WhatsApp',lpShareTxt:d=>`🗳 Голосование за составы на ${d}. Голосуйте здесь:`,lpCopied:'Скопировано',lpScorer:'В счётчик',lpNeedSQL:'Голосование ещё не включено: админу нужно выполнить SQL (раздел 6g).',
    lpE:{lp_not_player:'Голосуют только игроки команды',lp_closed:'Голосование уже закрыто',lp_not_voter:'Вы не в списке голосующих',lp_bad_choice:'Такого варианта нет'}});
  Object.assign(I18N.az,{lpTitle:'Heyətlər üçün səsvermə',lpPubT:'Oyun üçün heyətlər',lpPub:'Heyətləri dərc et',lpPubQ:'Oyunun tarixi (İİİİ-AA-GG):',lpPubbed:'Heyətlər dərc olundu',lpPubSQL:'Heyətləri dərc etmək üçün 6j bölməsindəki SQL-i icra edin (supabase/schema.sql).',lpVoted:(n,m)=>`${m} nəfərdən ${n} səs verdi`,lpOpt:n=>`Variant ${n}`,
    lpVote:'Buna səs verirəm',lpMine:'sizin səsiniz',lpLogin:'Səs vermək üçün daxil olun',lpNotVoter:'Yalnız adminin qeyd etdiyi oyunçular səs verir.',
    lpNotPlayer:'Yalnız komanda oyunçuları səs verir. Profildə hesabınızı heyətdəki adınıza bağlayın.',lpRule:'Səs verənlərin yarıdan çoxunun seçdiyi variant qalib gəlir. Səsi dəyişmək olar.',
    lpThanks:'Səs qəbul edildi',lpWon:'Heyətlər müəyyən olundu',lpWinner:'seçildi',lpClosed:'Səsvermə bağlanıb',lpVotesN:n=>`${n} səs`,
    lpWho:'Səs verənlər',lpOpenB:'Səsvermə açıqdır: kimin hansı varianta səs verdiyi görünür.',lpAvg:'güc',
    lpAdd:'Səsverməyə',lpAdded:n=>`Variant səsverməyə əlavə olundu (variant: ${n})`,lpDraft:'Heyətlər üçün yeni səsvermə',lpDraftHint:'Lazımi bölgü variantlarının altında «Səsverməyə» düyməsini basın — onlar burada görünəcək. Mövqeyi dəyişmək, ⇄ oxu ilə oyunçunu digər komandaya keçirmək olar. Ən azı 2 variant lazımdır.',
    lpDate:'Oyunun tarixi',lpVoters:'Kim səs verir',lpFromPresent:'oyunda olanlar',lpAll:'hamısı',lpNone:'heç kim',lpOpen:'Səsverməni aç',lpOpened:'Səsvermə açıldı',
    lpNeed2:'Ən azı 2 variant əlavə edin',lpNeedV:'Ən azı iki səs verən qeyd edin',lpRm:'Çıxar',lpClear:'Təmizlə',
    lpApprove:'Bunu təsdiqlə',lpApproveQ:'Bu variant təsdiqlənsin və səsvermə bağlansın?',lpReopen:'Yenidən aç',lpDel:'Sil',lpDelQ:'Səsvermə səslərlə birlikdə silinsin?',
    lpShare:'WhatsApp üçün link',lpShareTxt:d=>`🗳 ${d} oyunu üçün heyətlər səsverməsi. Səs verin:`,lpCopied:'Kopyalandı',lpScorer:'Hesablayıcıya',lpNeedSQL:'Səsvermə hələ qoşulmayıb: admin SQL-i (6g bölməsi) icra etməlidir.',
    lpE:{lp_not_player:'Yalnız komanda oyunçuları səs verir',lp_closed:'Səsvermə artıq bağlanıb',lp_not_voter:'Siz səs verənlərin siyahısında deyilsiniz',lp_bad_choice:'Belə variant yoxdur'}});
  Object.assign(I18N.en,{lpTitle:'Team split vote',lpPubT:'Game lineups',lpPub:'Publish lineups',lpPubQ:'Game date (YYYY-MM-DD):',lpPubbed:'Lineups published',lpPubSQL:'To publish lineups, run the SQL from section 6j (supabase/schema.sql).',lpVoted:(n,m)=>`${n} of ${m} voted`,lpOpt:n=>`Option ${n}`,
    lpVote:'Vote for this one',lpMine:'your vote',lpLogin:'Log in to vote',lpNotVoter:'Only players marked by the admin can vote.',
    lpNotPlayer:'Only team players can vote. Link your account to yourself in the roster (profile).',lpRule:'The option backed by more than half of the voters wins. You can change your vote.',
    lpThanks:'Vote saved',lpWon:'Teams are set',lpWinner:'chosen',lpClosed:'Voting closed',lpVotesN:n=>`${n} vote${n===1?'':'s'}`,
    lpWho:'Voters',lpOpenB:'Open ballot: everyone sees who voted for which option.',lpAvg:'strength',
    lpAdd:'Add to vote',lpAdded:n=>`Option added to the vote (options: ${n})`,lpDraft:'New team split vote',lpDraftHint:'Press “Add to vote” under the splits you like — they will appear here. You can change positions and move a player to the other team with ⇄. At least 2 options are needed.',
    lpDate:'Game date',lpVoters:'Who votes',lpFromPresent:'present',lpAll:'all',lpNone:'none',lpOpen:'Open voting',lpOpened:'Voting is open',
    lpNeed2:'Add at least 2 options',lpNeedV:'Mark at least two voters',lpRm:'Remove',lpClear:'Clear',
    lpApprove:'Approve this',lpApproveQ:'Approve this option and close voting?',lpReopen:'Reopen',lpDel:'Delete',lpDelQ:'Delete this vote together with all votes?',
    lpShare:'Link for WhatsApp',lpShareTxt:d=>`🗳 Team split vote for ${d}. Vote here:`,lpCopied:'Copied',lpScorer:'To scorer',lpNeedSQL:'Voting is not enabled yet: the admin needs to run the SQL (section 6g).',
    lpE:{lp_not_player:'Only team players can vote',lp_closed:'Voting is already closed',lp_not_voter:'You are not on the voters list',lp_bad_choice:'No such option'}});

  const X=()=>CL.ctx(), esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const L={polls:null,cnt:{},voted:{},mine:{},at:0,busy:null,noTable:false};
  const DK='sb.lpDraft';
  const draft=()=>{ try{ const d=JSON.parse(localStorage.getItem(DK)||'null'); return d&&Array.isArray(d.opts)?d:{opts:[]}; }catch(e){ return {opts:[]}; } };
  const setDraft=d=>{ try{ localStorage.setItem(DK,JSON.stringify(d)); }catch(e){} };
  const me=()=>{ const c=X().C; return c.profile&&['player','admin'].includes(c.profile.role)?c.profile.player_id:null; };
  const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const nextSun=()=>{ const d=new Date(); d.setDate(d.getDate()+((7-d.getDay())%7||7)); return ymd(d); };
  const nextSat=()=>{ const d=new Date(); d.setDate(d.getDate()+((6-d.getDay()+7)%7||7)); return ymd(d); };
  const errMsg=e=>{ const m=(e&&e.message)||''; const k=Object.keys(T('lpE')).find(k=>m.includes(k)); return k?T('lpE')[k]:m; };
  const TD=()=>(typeof TEAM_DEF!=='undefined'?TEAM_DEF:[{name:'Bina Warriors',color:'#D85A30'},{name:'Gilavar Baku',color:'#1f6fc0'}]);
  const str=id=>{ const p=S.players[id]; if(!p) return 6.5; try{ return strengthOf(p).v; }catch(e){ return p.level||6.5; } };

  function load(force){
    const c=X().C; if(!c.ok||!c.sb) return Promise.resolve();
    const uid=c.user?c.user.id:''; if(!force&&L.polls&&Date.now()-L.at<60e3&&L.uid===uid) return Promise.resolve();
    if(L.busy) return L.busy;
    L.busy=(async()=>{
      const {data,error}=await c.sb.from('lineup_polls').select('*').order('id',{ascending:false}).limit(6);
      if(error){ L.noTable=true; L.polls=[]; return; }
      L.noTable=false; L.polls=data||[]; L.at=Date.now(); L.uid=uid;
      await Promise.all(L.polls.map(async p=>{
        const a=await c.sb.rpc('lineup_counts',{p_poll:p.id}); L.cnt[p.id]=a.data||[];
        const b=await c.sb.rpc('lineup_voted',{p_poll:p.id}); L.voted[p.id]=(b.data||[]).map(x=>typeof x==='string'?x:(x.lineup_voted||x.voter_player));
        const q=await c.sb.rpc('lineup_ballots',{p_poll:p.id}); L.bal=L.bal||{}; L.bal[p.id]=q.error?null:(q.data||[]);
      }));
      L.mine={};
      if(c.user){ const v=await c.sb.from('lineup_votes').select('poll_id,choice,voter').eq('voter',c.user.id); (v.data||[]).forEach(x=>L.mine[x.poll_id]=x.choice); }
    })().finally(()=>{L.busy=null;});
    return L.busy;
  }

  // один вариант: две команды в колонку
  const POSL=['P','C','SS','1B','2B','3B','LF','LCF','CF','RCF','RF','SF','EH'];
  function optHtml(o,ei){ const ed=ei!=null;
    return `<div class="lp-teams">${['A','B'].map((k,ti)=>{ const d=TD()[ti], rows=o[k]||[], sub=ed?false:o[ti?'sb':'sa'];
      const avg=rows.length?rows.reduce((s,[id])=>s+str(id),0)/rows.length:0;
      return `<div class="lp-team"><div class="lp-th" style="--tc:${d.color}"><i></i><b>${esc(d.name)}</b><span>${T('lpAvg')} ${avg.toFixed(2)}</span></div>
        ${rows.map(([id,pos],i)=>{ const p=S.players[id]; return (sub&&i===(rows[0]&&rows[0][1]==='P'?1:0)?`<div class="lp-r lp-subc"><span class="chip">C</span><span class="muted">${esc(T('tmSubCs')||'—')}</span></div>`:'')+
          `<div class="lp-r">${ed?`<select class="lp-ps" onchange="LP.pos(${ei},'${k}',${i},this.value)">${POSL.map(x=>`<option ${x===pos?'selected':''}>${x}</option>`).join('')}</select>`:`<span class="chip ${pos==='EH'?'':'main'}">${esc(pos)}</span>`}${p?av(p):''}<span class="lp-n">${esc(p?pname(p):id)}</span>${ed?`<button type="button" class="lp-mv" title="⇄" onclick="LP.move(${ei},'${k}',${i})">${ti?'⇠':'⇢'}</button>`:''}</div>`; }).join('')}</div>`; }).join('')}</div>`;
  }
  // скаутинг соперника под утверждёнными составами — видят все (scout.js)
  function scoutOf(o){ if(!window.SCOUT||!SCOUT.html||!o) return ''; const D=TD();
    try{ return `<div class="lp-scout">${SCOUT.html(['A','B'].map((k,i)=>({name:D[i].name,color:D[i].color,ids:(o[k]||[]).map(r=>r[0])})),false)}</div>`; }catch(e){ console.warn('[scout]',e); return ''; } }
  function card(p,full){
    const c=X().C, adm=X().isAdmin(), mine=me(), voters=p.voters||[], voted=L.voted[p.id]||[], my=L.mine[p.id];
    const cnt={}; (L.cnt[p.id]||[]).forEach(r=>cnt[r.choice]=r.votes);
    const bal=(L.bal||{})[p.id], open=p.status==='open', canVote=open&&c.user&&mine&&voters.includes(mine);
    const pub=(p.options||[]).length===1; // опубликованные админом составы без голосования
    if(pub) return `<div class="card lp-card lp-pub" id="lp-${p.id}"><div class="lp-head"><div><span class="eyebrow">📋 ${T('lpPubT')}</span><div class="lp-date">${fmtDate(p.game_date)}</div></div>
      <div class="lp-hb"><button class="btn sm" onclick="LP.share(${p.id})">🔗 ${T('lpShare')}</button>${adm?`<button class="btn sm danger" onclick="LP.del(${p.id})">${T('lpDel')}</button>`:''}</div></div>${optHtml(p.options[0])}${scoutOf(p.options[0])}</div>`;
    let h=`<div class="card lp-card" id="lp-${p.id}"><div class="lp-head"><div><span class="eyebrow">🗳 ${T('lpTitle')}</span>
      <div class="lp-date">${fmtDate(p.game_date)} · ${open?T('lpVoted')(voted.length,voters.length):`<b class="lp-won">✓ ${T('lpWon')}</b>`}</div></div>
      <div class="lp-hb"><button class="btn sm" onclick="LP.share(${p.id})">🔗 ${T('lpShare')}</button>
      ${adm?(open?'':`<button class="btn sm" onclick="LP.reopen(${p.id})">${T('lpReopen')}</button>`)+`<button class="btn sm danger" onclick="LP.del(${p.id})">${T('lpDel')}</button>`:''}</div></div>`;
    if(open) h+=`<p class="lp-note">${T('lpRule')}${bal?' '+T('lpOpenB'):''}</p>`;
    h+=`<div class="lp-opts">${(p.options||[]).map((o,i)=>{ const n=cnt[i]||0, win=!open&&p.winner===i, pct=voters.length?Math.round(n/voters.length*100):0;
      if(!open&&!win&&!full) return '';
      return `<div class="lp-opt${win?' win':''}${my===i?' mine':''}${!open&&!win?' lose':''}"><div class="lp-oh"><b>${T('lpOpt')(i+1)}</b>${win?`<span class="lp-badge">✓ ${T('lpWinner')}</span>`:''}${my===i?`<span class="lp-my">${T('lpMine')}</span>`:''}
        <span class="lp-cnt">${T('lpVotesN')(n)}</span></div><div class="lp-bar"><i style="width:${pct}%"></i></div>${bal?`<div class="lp-by">${bal.filter(x=>x.choice===i).map(x=>{ const pl=S.players[x.voter_player]; return `<span class="lp-v ok">${pl?av(pl):''}<span>${esc(pl?first(pl):x.voter_player)}</span></span>`; }).join('')||`<span class="muted small">—</span>`}</div>`:''}${optHtml(o)}
        ${canVote?`<button class="btn ${my===i?'':'pri'} lp-vb" ${my===i?'disabled':''} onclick="LP.vote(${p.id},${i},this)">${my===i?'✓ '+T('lpMine'):T('lpVote')}</button>`:''}
        ${adm&&open?`<button class="btn sm lp-ab" onclick="LP.approve(${p.id},${i})">${T('lpApprove')}</button>`:''}
        ${adm&&win&&S.scorer!==false?`<button class="btn sm pri lp-ab" onclick="LP.scorer(${p.id})">▶ ${T('lpScorer')}</button>`:''}</div>`; }).join('')}</div>`;
    if(!open&&p.winner!=null&&p.options[p.winner]) h+=scoutOf(p.options[p.winner]);
    if(open){
      if(!c.user) h+=`<button class="btn pri" onclick="CL.auth('login')">${T('lpLogin')}</button>`;
      else if(!mine) h+=`<p class="lp-note">${T('lpNotPlayer')}</p>`;
      else if(!voters.includes(mine)) h+=`<p class="lp-note">${T('lpNotVoter')}</p>`;
      h+=`<div class="lp-who"><span class="muted small">${T('lpWho')}:</span>${voters.map(id=>{ const pl=S.players[id]; return `<span class="lp-v${voted.includes(id)?' ok':''}" title="${esc(pl?pname(pl):id)}">${pl?av(pl):''}<span>${esc(pl?first(pl):id)}</span>${bal&&bal.find(x=>x.voter_player===id)?`<em class="lp-to">→ ${bal.find(x=>x.voter_player===id).choice+1}</em>`:''}</span>`; }).join('')}</div>`;
    }
    return h+'</div>';
  }

  /* ---------- Админ: черновик на странице «Составы» ---------- */
  const A={date:null,voters:null};
  function adminDraft(){
    const d=draft(); if(!X().isAdmin()) return '';
    if(!A.date) A.date=d.date||nextSat();
    if(!A.voters){ let pr=[]; try{ pr=JSON.parse(localStorage.getItem('sb.present')||'[]'); }catch(e){} A.voters=new Set((d.voters||pr).filter(id=>S.players[id])); }
    const ids=Object.keys(S.players).sort((a,b)=>pname(S.players[a]).localeCompare(pname(S.players[b])));
    return `<div class="card lp-draft"><div class="lp-head"><div><span class="eyebrow">🗳 ${T('lpDraft')}</span><div class="lp-note">${T('lpDraftHint')}</div></div>
      ${d.opts.length?`<div class="lp-hb"><button class="btn sm" onclick="LP.clear()">${T('lpClear')}</button></div>`:''}</div>
      ${d.opts.length?`<div class="lp-opts">${d.opts.map((o,i)=>`<div class="lp-opt"><div class="lp-oh"><b>${T('lpOpt')(i+1)}</b><button class="btn sm" onclick="LP.rm(${i})">✕ ${T('lpRm')}</button></div>${optHtml(o,i)}</div>`).join('')}</div>`:''}
      <div class="lp-arow"><label>${T('lpDate')} <input type="date" value="${A.date}" onchange="LP.date(this.value)"></label>
        <span class="lp-qs">${T('lpVoters')}: <b id="lp-vn">${A.voters.size}</b> <button class="btn sm" onclick="LP.fill('present')">${T('lpFromPresent')}</button><button class="btn sm" onclick="LP.fill('all')">${T('lpAll')}</button><button class="btn sm" onclick="LP.fill('none')">${T('lpNone')}</button></span></div>
      <div class="mv-checks lp-checks">${ids.map(id=>`<label class="mv-ck${A.voters.has(id)?' on':''}"><input type="checkbox" value="${esc(id)}" ${A.voters.has(id)?'checked':''} onchange="LP.tick(this)">${av(S.players[id])}<span>${esc(pname(S.players[id]))}</span></label>`).join('')}</div>
      <button class="btn pri big" onclick="LP.open()">${T('lpOpen')}</button></div>`;
  }

  /* ---------- Размещение ---------- */
  function page(){ const h=(location.hash||'').slice(1), i=h.indexOf('-'); return i<0?h:h.slice(0,i); }
  function homePoll(){ if(!L.polls) return null; const o=L.polls.find(p=>p.status==='open'); if(o) return o;
    return L.polls.find(p=>p.status==='closed'&&p.closed_at&&Date.now()-new Date(p.closed_at).getTime()<3*864e5)||null; }
  function place(){
    const c=X().C; if(!c.ok) return;
    const pg=page(), FR=window.FEATURE_ROUTES||{}, home=!['player','game','games','admin','me','live'].includes(pg)&&!FR[pg];
    document.querySelectorAll('.lp-sec').forEach(e=>e.remove());
    const box=document.createElement('div'); box.className='lp-sec';
    if(pg==='teams'){
      const head=document.querySelector('#app .pagehead'); if(!head) return;
      const polls=(L.polls||[]).filter(p=>p.status==='open'||(p.closed_at&&Date.now()-new Date(p.closed_at).getTime()<7*864e5));
      box.innerHTML=polls.map(p=>card(p,true)).join('')+(X().isAdmin()?(L.noTable?`<div class="card lp-note">${T('lpNeedSQL')}</div>`:adminDraft()):'');
      if(box.innerHTML) head.after(box);
      const nr=document.querySelector('#app .tm-nores'); if(nr) nr.hidden=polls.length>0;
      addBtn();
      if(location.hash.startsWith('#teams-lp')){ const el=box.querySelector('.lp-card'); el&&setTimeout(()=>el.scrollIntoView({block:'start',behavior:'smooth'}),50); }
      return;
    }
    if(!home) return;
    const p=homePoll(); if(!p) return;
    box.innerHTML=card(p,false);
    const anchor=document.querySelector('#app .mv-sec')||document.getElementById('cl-next');
    if(anchor) anchor.after(box); else { const a=document.getElementById('app'); a&&a.prepend(box); }
    if(location.hash==='#vote'&&!L.jumped){ L.jumped=true; setTimeout(()=>{ const el=document.querySelector('.lp-sec'); if(!el) return; const hd=document.querySelector('.top'); scrollTo({top:el.getBoundingClientRect().top+scrollY-(hd?hd.getBoundingClientRect().bottom:0)-10,behavior:'smooth'}); },900); }
  }
  // кнопка «В голосование» под результатом деления (только админу)
  function addBtn(){
    if(!X().isAdmin()) return; const res=document.querySelector('#tmOut .tm-res'); if(!res||res.querySelector('.lp-add')) return;
    const b=document.createElement('div'); b.className='btns center lp-add';
    b.innerHTML=`<button class="btn pri" onclick="LP.publish()">📢 ${T('lpPub')}</button><button class="btn" onclick="LP.add()">🗳 ${T('lpAdd')}</button>`; res.appendChild(b);
  }
  async function refresh(force){ await load(force); place(); }

  function winTeams(p){ return p.options[p.winner]; }
  window.LP={
    vote:async(id,i,btn)=>{ const c=X().C; if(btn) btn.classList.add('busy');
      const {data,error}=await c.sb.rpc('cast_lineup_vote',{p_poll:id,p_choice:i});
      if(error){ toast(errMsg(error)); if(btn) btn.classList.remove('busy'); return; }
      toast(data&&data.closed?'✓ '+T('lpWon'):T('lpThanks')); L.mine[id]=i; await refresh(true); },
    approve:async(id,i)=>{ if(!confirm(T('lpApproveQ'))) return; const c=X().C;
      const {error}=await c.sb.from('lineup_polls').update({status:'closed',winner:i,closed_at:new Date().toISOString()}).eq('id',id);
      if(error){ X().fail(error); return; } await refresh(true); },
    reopen:async id=>{ const c=X().C; const {error}=await c.sb.from('lineup_polls').update({status:'open',winner:null,closed_at:null}).eq('id',id);
      if(error){ X().fail(error); return; } await refresh(true); },
    del:async id=>{ if(!confirm(T('lpDelQ'))) return; const c=X().C; const {error}=await c.sb.from('lineup_polls').delete().eq('id',id);
      if(error){ X().fail(error); return; } await refresh(true); },
    share:async id=>{ const p=(L.polls||[]).find(x=>x.id===id); if(!p) return;
      const dd=fmtDate(p.game_date,{day:'numeric',month:'long'}), txt=(p.options||[]).length===1?`📋 ${T('lpPubT')} · ${dd}\n${location.origin}${location.pathname}#teams`:`${T('lpShareTxt')(dd)}\n${location.origin}${location.pathname}#vote`;
      try{ await navigator.clipboard.writeText(txt); }catch(e){ const ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy')}catch(_){} ta.remove(); }
      toast(T('lpCopied')); },
    scorer:id=>{ const p=(L.polls||[]).find(x=>x.id===id); if(!p||p.winner==null) return; const w=winTeams(p), o={v:1};
      ['A','B'].forEach((k,ti)=>{ o[k]={n:TD()[ti].name,c:TD()[ti].color,l:w[k]}; });
      const b64=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
      location.href=new URL('scorer/#lineup='+b64,location.href.split('#')[0]).href; },
    // опубликовать текущее деление без голосования: lineup_polls с одним вариантом, сразу закрытое (schema.sql, 6j)
    publish:async()=>{ if(typeof tmTeams!=='function') return; const t=tmTeams();
      const ev=(CL.events?CL.events():[]).find(e=>e.status!=='cancelled'&&new Date(e.starts_at)>Date.now()-6*3600e3);
      const d=prompt(T('lpPubQ'),ev?ymd(new Date(ev.starts_at)):nextSun()); if(!d||!/^\d{4}-\d{2}-\d{2}$/.test(d.trim())) return;
      const o={A:t[0].map(x=>[x.p.id,x.pos]),B:t[1].map(x=>[x.p.id,x.pos]),sa:!!t[0].subC,sb:!!t[1].subC};
      const {error}=await X().C.sb.from('lineup_polls').insert({game_date:d.trim(),options:[o],voters:[],status:'closed',winner:0,closed_at:new Date().toISOString()});
      if(error){ if(/check/i.test(error.message||'')) toast(T('lpPubSQL')); else X().fail(error); return; }
      toast('✓ '+T('lpPubbed')); await refresh(true); const el=document.querySelector('.lp-card'); el&&el.scrollIntoView({block:'start',behavior:'smooth'}); },
    // черновик (админ)
    add:()=>{ if(typeof tmTeams!=='function') return; const t=tmTeams(), d=draft();
      d.opts.push({A:t[0].map(x=>[x.p.id,x.pos]),B:t[1].map(x=>[x.p.id,x.pos]),sa:!!t[0].subC,sb:!!t[1].subC}); if(d.opts.length>6) d.opts.shift();
      setDraft(d); toast(T('lpAdded')(d.opts.length)); place(); },
    pos:(i,k,r,v)=>{ const d=draft(); d.opts[i][k][r][1]=v; setDraft(d); },
    move:(i,k,r)=>{ const d=draft(), o=d.opts[i], to=k==='A'?'B':'A'; const [x]=o[k].splice(r,1); x[1]='EH'; o[to].push(x);
      const ord=POSL; o[to].sort((a,b)=>ord.indexOf(a[1])-ord.indexOf(b[1])); setDraft(d); place(); },
    rm:i=>{ const d=draft(); d.opts.splice(i,1); setDraft(d); place(); },
    clear:()=>{ setDraft({opts:[]}); A.voters=null; place(); },
    date:v=>{ A.date=v; const d=draft(); d.date=v; setDraft(d); },
    tick:el=>{ el.checked?A.voters.add(el.value):A.voters.delete(el.value); el.closest('.mv-ck').classList.toggle('on',el.checked);
      const d=draft(); d.voters=[...A.voters]; setDraft(d); const n=document.getElementById('lp-vn'); if(n) n.textContent=A.voters.size; },
    fill:k=>{ let pr=[]; try{ pr=JSON.parse(localStorage.getItem('sb.present')||'[]'); }catch(e){}
      A.voters=new Set(k==='all'?Object.keys(S.players):k==='none'?[]:pr.filter(id=>S.players[id])); const d=draft(); d.voters=[...A.voters]; setDraft(d); place(); },
    open:async()=>{ const d=draft(); if(d.opts.length<2){ toast(T('lpNeed2')); return; } if(A.voters.size<2){ toast(T('lpNeedV')); return; }
      d.opts.forEach(o=>{ o.sa=!o.A.some(x=>x[1]==='C'); o.sb=!o.B.some(x=>x[1]==='C'); });
      const c=X().C; const {error}=await c.sb.from('lineup_polls').insert({game_date:A.date,options:d.opts,voters:[...A.voters]});
      if(error){ X().fail(error); return; } setDraft({opts:[]}); A.voters=null; toast(T('lpOpened')); await refresh(true);
      const el=document.querySelector('.lp-card'); el&&el.scrollIntoView({block:'start',behavior:'smooth'}); }
  };
  const _route=route; route=function(){ _route(); place(); load().then(place); };
  if(typeof tmRender==='function'){ const _tr=tmRender; tmRender=function(){ _tr.apply(this,arguments); addBtn(); }; }
  setInterval(()=>{ if(document.visibilityState==='visible'&&L.polls&&L.polls.some(p=>p.status==='open')) refresh(true); },60e3);
})();
;
/* ==== teamrules.js ==== */
/* Условия деления на команды (23.11.2026).
   Админ на странице «Составы» (#teams) задаёт условия для балансировщика (splitTeams в features.js):
     pitch    — эти игроки питчеры: если пришли, подают они; двое и больше — в разных командах;
     apart    — двое игроков в разных командах;
     together — двое игроков в одной команде;
     rookies  — новичков (isRookie) поровну.
   Условие применяется, только если его игроки отмечены как пришедшие. Нарушение условия — большой штраф,
   поэтому балансировщик выполняет его всегда, когда это вообще возможно; под результатом видно ✓ / ⚠ по каждому.
   Игроки видят список условий, менять может только админ.
   Данные — Supabase, таблица team_rules (schema.sql, 6i); копия в localStorage, чтобы работало и без сети. */
(function(){
  if(!window.CL||!CL.ctx) return;
  Object.assign(I18N.ru,{trTitle:'Условия деления',trSub:'Балансировщик выполняет их, если нужные игроки пришли. Всегда уравниваются общий рейтинг, нападение и защита.',
    trPitch:'Питчеры',trPitchD:'подают они; если пришли двое — в разных командах',trApart:'в разных командах',trTogether:'в одной команде',trRookies:'Новичков поровну',
    trAdd:'+ Добавить условие',trKind:'Условие',trKinds:{pitch:'Эти игроки — питчеры',apart:'Двое в разных командах',together:'Двое в одной команде',rookies:'Новичков поровну'},
    trPick:{pitch:'Отметьте питчеров',apart:'Отметьте двух игроков',together:'Отметьте двух игроков',rookies:''},
    trSave:'Сохранить',trCancel:'Отмена',trDel:'Удалить',trDelQ:'Удалить это условие?',trOff:'выключено',trOn:'включено',trNone:'Условий пока нет.',
    trNeed1:'Отметьте хотя бы одного игрока',trNeed2:'Нужно ровно два игрока',trSaved:'Условие добавлено',trDup:'Такое условие уже есть',
    trNeedSQL:'Условия ещё не подключены: нужно один раз выполнить SQL (раздел 6i в supabase/schema.sql).',
    trCheck:'Условия',trBroken:'не удалось выполнить',trNoP:'нет'});
  Object.assign(I18N.az,{trTitle:'Bölgü şərtləri',trSub:'Lazımi oyunçular gələndə balanslaşdırıcı bunlara əməl edir. Ümumi reytinq, hücum və müdafiə həmişə bərabərləşdirilir.',
    trPitch:'Piçerlər',trPitchD:'atış onlardadır; iki nəfər gəlibsə — fərqli komandalarda',trApart:'fərqli komandalarda',trTogether:'eyni komandada',trRookies:'Yeni oyunçular bərabər',
    trAdd:'+ Şərt əlavə et',trKind:'Şərt',trKinds:{pitch:'Bu oyunçular piçerdir',apart:'İkisi fərqli komandalarda',together:'İkisi eyni komandada',rookies:'Yeni oyunçular bərabər'},
    trPick:{pitch:'Piçerləri qeyd edin',apart:'İki oyunçu qeyd edin',together:'İki oyunçu qeyd edin',rookies:''},
    trSave:'Yadda saxla',trCancel:'Ləğv et',trDel:'Sil',trDelQ:'Bu şərt silinsin?',trOff:'söndürülüb',trOn:'aktivdir',trNone:'Hələ şərt yoxdur.',
    trNeed1:'Ən azı bir oyunçu qeyd edin',trNeed2:'Düz iki oyunçu lazımdır',trSaved:'Şərt əlavə olundu',trDup:'Belə şərt artıq var',
    trNeedSQL:'Şərtlər hələ qoşulmayıb: SQL-i bir dəfə icra etmək lazımdır (supabase/schema.sql, 6i bölməsi).',
    trCheck:'Şərtlər',trBroken:'yerinə yetirilmədi',trNoP:'yoxdur'});
  Object.assign(I18N.en,{trTitle:'Split conditions',trSub:'The balancer follows them when the players involved are present. Overall rating, offense and defense are always balanced.',
    trPitch:'Pitchers',trPitchD:'they pitch; if two are present — on different teams',trApart:'on different teams',trTogether:'on the same team',trRookies:'Rookies split evenly',
    trAdd:'+ Add condition',trKind:'Condition',trKinds:{pitch:'These players pitch',apart:'Two players on different teams',together:'Two players on the same team',rookies:'Rookies split evenly'},
    trPick:{pitch:'Select the pitchers',apart:'Select two players',together:'Select two players',rookies:''},
    trSave:'Save',trCancel:'Cancel',trDel:'Delete',trDelQ:'Delete this condition?',trOff:'off',trOn:'on',trNone:'No conditions yet.',
    trNeed1:'Select at least one player',trNeed2:'Exactly two players are needed',trSaved:'Condition added',trDup:'This condition already exists',
    trNeedSQL:'Conditions are not enabled yet: run the SQL once (section 6i in supabase/schema.sql).',
    trCheck:'Conditions',trBroken:'could not be met',trNoP:'none'});

  const X=()=>CL.ctx(), CK='sb.teamRules', W=40;
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let RULES=lsGet(CK,[]), noTable=false, busy=null, form=null; // form: {kind, ids:Set}
  const nm=id=>{ const p=S.players[id]; return p?esc(pname(p)):esc(id); };
  const rk=p=>typeof isRookie==='function'&&isRookie(p);

  function load(){
    const c=X().C; if(!c.ok||!c.sb) return Promise.resolve();
    if(busy) return busy;
    busy=(async()=>{ const {data,error}=await c.sb.from('team_rules').select('*').order('id');
      if(error){ noTable=true; } else { noTable=false; RULES=data||[]; lsSet(CK,RULES); } })().finally(()=>{ busy=null; });
    return busy;
  }

  /* ---------- для балансировщика ---------- */
  function applicable(ids){
    const P=new Set(ids);
    return RULES.filter(r=>r.active!==false).map(r=>{
      if(r.kind==='rookies') return r;
      const ps=(r.players||[]).filter(id=>P.has(id));
      if(r.kind==='pitch') return ps.length?{...r,pp:ps}:null;
      return ps.length===2&&r.players.length===2?r:null; }).filter(Boolean);
  }
  function judge(A,B,r){ // штраф одного условия (0 — выполнено)
    const a=new Set(A.map(x=>x.p.id));
    if(r.kind==='apart') return a.has(r.players[0])===a.has(r.players[1])?W:0;
    if(r.kind==='together') return a.has(r.players[0])!==a.has(r.players[1])?W:0;
    if(r.kind==='pitch'){ const n=r.pp.length, pa=r.pp.filter(id=>a.has(id)).length, pb=n-pa;
      return (n>=2&&(!pa||!pb)?W:0)+Math.max(0,Math.abs(pa-pb)-n%2)*2; }
    if(r.kind==='rookies'){ const ra=A.filter(x=>rk(x.p)).length, rb=B.filter(x=>rk(x.p)).length;
      return Math.max(0,Math.abs(ra-rb)-(ra+rb)%2)*3; }
    return 0;
  }
  const cost=(A,B,R)=>R.reduce((c,r)=>c+judge(A,B,r),0);
  function pitcherOf(team){ // первый по списку условия питчер в этой команде
    const ids=team.map(x=>x.p.id);
    for(const r of RULES) if(r.active!==false&&r.kind==='pitch'){ const id=(r.players||[]).find(i=>ids.includes(i)); if(id) return id; }
    return null;
  }
  window.TR={applicable,cost,pitcherOf};

  /* ---------- Вид ---------- */
  function desc(r){
    const ps=r.players||[];
    if(r.kind==='pitch') return `⚾ <b>${T('trPitch')}:</b> ${ps.map(nm).join(', ')} — ${T('trPitchD')}`;
    if(r.kind==='apart') return `↔ <b>${nm(ps[0])}</b> ${'&'} <b>${nm(ps[1])}</b> — ${T('trApart')}`;
    if(r.kind==='together') return `🤝 <b>${nm(ps[0])}</b> ${'&'} <b>${nm(ps[1])}</b> — ${T('trTogether')}`;
    if(r.kind==='rookies'){ const n=Object.values(S.players).filter(rk); return `🌱 <b>${T('trRookies')}</b>${n.length?` <span class="muted">(${n.map(p=>esc(first(p))).join(', ')})</span>`:''}`; }
    return esc(r.kind);
  }
  function card(){
    const adm=X().isAdmin(); if(!adm) return ''; // условия видит только админ
    let h=`<div class="card tr-card"><div class="tr-head"><h3>⚖ ${T('trTitle')}</h3></div><p class="muted small tr-sub">${T('trSub')}</p>`;
    if(adm&&noTable) return h+`<div class="lp-note">${T('trNeedSQL')}</div></div>`;
    h+=RULES.length?`<div class="tr-list">${RULES.map(r=>`<div class="tr-row${r.active===false?' off':''}"><span class="tr-d">${desc(r)}</span>
      ${adm?`<span class="tr-a"><label class="tr-sw" title="${r.active===false?T('trOff'):T('trOn')}"><input type="checkbox" ${r.active===false?'':'checked'} onchange="TRU.toggle(${+r.id})"><i></i><span>${r.active===false?T('trOff'):T('trOn')}</span></label><button class="btn sm danger" title="${T('trDel')}" onclick="TRU.del(${+r.id})">✕</button></span>`:''}</div>`).join('')}</div>`
      :`<p class="muted tr-none">${T('trNone')}</p>`;
    if(adm) h+=form?formHtml():`<button class="btn sm" onclick="TRU.form()">${T('trAdd')}</button>`;
    return h+'</div>';
  }
  function formHtml(){
    const k=form.kind, ps=playersArr();
    return `<div class="tr-form"><label>${T('trKind')} <select onchange="TRU.kind(this.value)">${Object.entries(T('trKinds')).map(([v,t])=>`<option value="${v}"${v===k?' selected':''}>${t}</option>`).join('')}</select></label>
      ${k==='rookies'?'':`<p class="muted small">${T('trPick')[k]}</p><div class="mv-checks">${ps.map(p=>`<label class="mv-ck${form.ids.has(p.id)?' on':''}"><input type="checkbox" value="${esc(p.id)}" ${form.ids.has(p.id)?'checked':''} onchange="TRU.tick(this)">${av(p)}<span>${esc(pname(p))}</span></label>`).join('')}</div>`}
      <div class="btns"><button class="btn pri" onclick="TRU.save()">${T('trSave')}</button><button class="btn" onclick="TRU.cancel()">${T('trCancel')}</button></div></div>`;
  }
  function place(){
    if(!/^#teams/.test(location.hash||'')) return;
    const pick=document.querySelector('#app .tm-pick'); if(!pick) return;
    document.querySelectorAll('.tr-sec').forEach(e=>e.remove());
    const h=card(); if(!h) return;
    const box=document.createElement('div'); box.className='tr-sec'; box.innerHTML=h; pick.after(box);
  }
  // проверка под результатом деления
  function checkBox(){
    const res=document.querySelector('#tmOut .tm-res'); if(!res||typeof TM==='undefined'||!TM.sols[TM.idx]) return;
    res.querySelectorAll('.tr-check').forEach(e=>e.remove());
    const s=TM.sols[TM.idx], R=applicable([...s.A,...s.B].map(x=>x.p.id)); if(!R.length) return;
    const d=document.createElement('div'); d.className='tr-check';
    d.innerHTML=`<b>${T('trCheck')}:</b>`+R.map(r=>{ const ok=!judge(s.A,s.B,r); return `<span class="${ok?'ok':'bad'}">${ok?'✓':'⚠'} ${desc(r)}${ok?'':` — ${T('trBroken')}`}</span>`; }).join('');
    const bal=res.querySelector('.tm-bal'); bal?bal.after(d):res.prepend(d);
  }
  const reset=()=>{ if(typeof TM!=='undefined'){ TM.sols=[]; const o=document.getElementById('tmOut'); if(o) o.innerHTML=''; } };

  window.TRU={
    form:()=>{ form={kind:'pitch',ids:new Set()}; place(); },
    kind:v=>{ form.kind=v; if(v==='rookies') form.ids=new Set(); place(); },
    tick:el=>{ el.checked?form.ids.add(el.value):form.ids.delete(el.value); el.closest('.mv-ck').classList.toggle('on',el.checked); },
    cancel:()=>{ form=null; place(); },
    save:async()=>{ const k=form.kind, ids=[...form.ids];
      if(k==='pitch'&&!ids.length){ toast(T('trNeed1')); return; }
      if((k==='apart'||k==='together')&&ids.length!==2){ toast(T('trNeed2')); return; }
      const key=r=>r.kind+':'+[...(r.players||[])].sort().join(',');
      if(RULES.some(r=>key(r)===key({kind:k,players:ids}))){ toast(T('trDup')); return; }
      // питчеры — в порядке номеров, чтобы было видно, кто подаёт первым
      const pl=k==='rookies'?[]:playersArr().map(p=>p.id).filter(id=>form.ids.has(id));
      const {error}=await X().C.sb.from('team_rules').insert({kind:k,players:pl});
      if(error){ X().fail(error); return; }
      form=null; toast(T('trSaved')); await load(); reset(); place(); },
    toggle:async id=>{ const r=RULES.find(x=>x.id===id); if(!r) return;
      const {error}=await X().C.sb.from('team_rules').update({active:r.active===false}).eq('id',id);
      if(error){ X().fail(error); return; } await load(); reset(); place(); },
    del:async id=>{ if(!confirm(T('trDelQ'))) return;
      const {error}=await X().C.sb.from('team_rules').delete().eq('id',id);
      if(error){ X().fail(error); return; } await load(); reset(); place(); }
  };

  const _route=route; route=function(){ _route(); place(); load().then(place); };
  if(typeof teamsPage==='function'){ const _tp=teamsPage; teamsPage=function(){ _tp.apply(this,arguments); place(); }; }
  if(typeof tmRender==='function'){ const _tr=tmRender; tmRender=function(){ _tr.apply(this,arguments); checkBox(); }; }
})();
;
/* ==== join.js ==== */
/* «Хочу играть» для новичков (23.11.2026).
   #join — страница: когда и где, сколько стоит (первая игра бесплатно, дальше 5 ₼), что взять, кто может (13+ или отцы с сыновьями),
   форма заявки (Supabase join_requests, schema.sql 6k) и кнопка WhatsApp админу.
   На главной — карточка-приглашение для тех, кто не игрок; в админке — список заявок. */
(function(){
  const WA='994517450079', FEE=5;
  Object.assign(I18N.ru,{jnNav:'Хочу играть',jnEyebrow:'Для новичков',jnTitle:'Хочешь играть с нами?',
    jnLead:'Мы — любительская группа софтбола в Баку. Играем для удовольствия, опыт не нужен: всему научим прямо на поле.',
    jnWhen:'Когда и где',jnWhenTxt:'Обычно по воскресеньям в 08:00, в праздники бывают и другие дни. Поле в Амирджане. В дождь не играем.',jnMap:'Открыть на карте',jnNext:'Ближайшая игра',
    jnCost:'Сколько стоит',jnCostTxt:`Первая игра — бесплатно. Дальше — ${FEE} ₼ за игру.`,
    jnBring:'Что взять с собой',jnBringTxt:'Хорошее настроение и интерес. Перчатки, биты и мячи у нас есть.',
    jnWho:'Кто может играть',jnWhoTxt:'С 13 лет. Отцы с сыновьями — особенно приветствуются.',
    jnNew:'Никогда не играл?',jnNewTxt:'Это нормально. Коротко о правилах — в разделе «Правила», а как это выглядит — в наших видео.',jnRules:'Правила',jnVideo:'Видео игр',
    jnForm:'Оставить заявку',jnFormTxt:'Админ напишет вам в WhatsApp и расскажет о ближайшей игре.',
    jnName:'Имя',jnPhone:'Телефон (WhatsApp)',jnAge:'Возраст',jnAges:{teen:'13–17 лет',adult:'18+',dad:'Отец с сыном'},jnExp:'Опыт',jnExps:{none:'Никогда не играл',little:'Пробовал немного',yes:'Играю в бейсбол / софтбол'},
    jnNote:'Комментарий (необязательно)',jnSend:'Отправить заявку',jnSent:'Заявка отправлена! Админ скоро напишет вам в WhatsApp.',jnOr:'или',jnWa:'Написать админу в WhatsApp',
    jnWaTxt:'Здравствуйте! Хочу играть в софтбол с вами. Увидел сайт softball.az.',jnBadPhone:'Проверьте номер телефона',jnErr:'Не получилось отправить. Напишите админу в WhatsApp.',
    jnCta:'Хочешь играть? Первая игра — бесплатно',jnCtaTxt:'Опыт не нужен, инвентарь есть. С 13 лет.',jnCtaBtn:'Подробнее',
    jnNotListed:'Вас нет в списке и вы хотите играть? Оставьте заявку →',
    jnAdm:'Заявки новичков',jnAdmNone:'Новых заявок нет.',jnAdmSQL:'Заявки ещё не подключены: выполните SQL из раздела 6k (supabase/schema.sql).',
    jnSt:{new:'новая',contacted:'связались',added:'в составе',declined:'отказ'},jnDel:'Удалить',jnDelQ:'Удалить заявку?',jnWaHi:n=>`Здравствуйте, ${n}! Это Softball Baku, вы оставили заявку на сайте.`});
  Object.assign(I18N.az,{jnNav:'Oynamaq istəyirəm',jnEyebrow:'Yeni oyunçular üçün',jnTitle:'Bizimlə oynamaq istəyirsən?',
    jnLead:'Biz Bakıda həvəskar softbol qrupuyuq. Zövq üçün oynayırıq, təcrübə lazım deyil: hər şeyi elə meydançada öyrədərik.',
    jnWhen:'Nə vaxt və harada',jnWhenTxt:'Adətən bazar günləri saat 08:00-da, bayramlarda başqa günlər də olur. Meydança Əmircandadır. Yağışda oynamırıq.',jnMap:'Xəritədə aç',jnNext:'Növbəti oyun',
    jnCost:'Qiyməti',jnCostTxt:`İlk oyun pulsuzdur. Sonra hər oyun ${FEE} ₼.`,
    jnBring:'Özünlə nə gətirməli',jnBringTxt:'Yaxşı əhval və maraq. Əlcək, bita və toplar bizdə var.',
    jnWho:'Kim oynaya bilər',jnWhoTxt:'13 yaşdan. Ataların oğulları ilə gəlməsi xüsusilə xoşdur.',
    jnNew:'Heç oynamamısan?',jnNewTxt:'Problem deyil. Qaydalar qısaca «Qaydalar» bölməsindədir, necə göründüyü isə videolarımızda.',jnRules:'Qaydalar',jnVideo:'Oyun videoları',
    jnForm:'Müraciət et',jnFormTxt:'Admin sizə WhatsApp-da yazacaq və növbəti oyun barədə danışacaq.',
    jnName:'Ad',jnPhone:'Telefon (WhatsApp)',jnAge:'Yaş',jnAges:{teen:'13–17 yaş',adult:'18+',dad:'Ata oğlu ilə'},jnExp:'Təcrübə',jnExps:{none:'Heç oynamamışam',little:'Bir az sınamışam',yes:'Beysbol / softbol oynayıram'},
    jnNote:'Şərh (məcburi deyil)',jnSend:'Müraciəti göndər',jnSent:'Müraciət göndərildi! Admin tezliklə sizə WhatsApp-da yazacaq.',jnOr:'və ya',jnWa:'Adminə WhatsApp-da yaz',
    jnWaTxt:'Salam! Sizinlə softbol oynamaq istəyirəm. softball.az saytını gördüm.',jnBadPhone:'Telefon nömrəsini yoxlayın',jnErr:'Göndərmək alınmadı. Adminə WhatsApp-da yazın.',
    jnCta:'Oynamaq istəyirsən? İlk oyun pulsuzdur',jnCtaTxt:'Təcrübə lazım deyil, inventar var. 13 yaşdan.',jnCtaBtn:'Ətraflı',
    jnNotListed:'Siyahıda yoxsunuz və oynamaq istəyirsiniz? Müraciət edin →',
    jnAdm:'Yeni oyunçuların müraciətləri',jnAdmNone:'Yeni müraciət yoxdur.',jnAdmSQL:'Müraciətlər hələ qoşulmayıb: 6k bölməsindəki SQL-i icra edin (supabase/schema.sql).',
    jnSt:{new:'yeni',contacted:'əlaqə saxlanıldı',added:'heyətdə',declined:'imtina'},jnDel:'Sil',jnDelQ:'Müraciət silinsin?',jnWaHi:n=>`Salam, ${n}! Bu Softball Baku-dur, saytda müraciət etmisiniz.`});
  Object.assign(I18N.en,{jnNav:'Join us',jnEyebrow:'For newcomers',jnTitle:'Want to play with us?',
    jnLead:'We are an amateur softball group in Baku. We play for fun and no experience is needed — we will teach you right on the field.',
    jnWhen:'When and where',jnWhenTxt:'Usually on Sundays at 08:00, sometimes on other days during holidays. The field is in Amirjan. No games in the rain.',jnMap:'Open map',jnNext:'Next game',
    jnCost:'Cost',jnCostTxt:`Your first game is free. After that — ${FEE} ₼ per game.`,
    jnBring:'What to bring',jnBringTxt:'A good mood and curiosity. We have gloves, bats and balls.',
    jnWho:'Who can play',jnWhoTxt:'Ages 13 and up. Fathers with sons are especially welcome.',
    jnNew:'Never played?',jnNewTxt:'That is fine. The basics are in «Rules», and our videos show what it looks like.',jnRules:'Rules',jnVideo:'Game videos',
    jnForm:'Sign up',jnFormTxt:'The admin will message you on WhatsApp about the next game.',
    jnName:'Name',jnPhone:'Phone (WhatsApp)',jnAge:'Age',jnAges:{teen:'13–17',adult:'18+',dad:'Father with son'},jnExp:'Experience',jnExps:{none:'Never played',little:'Tried a little',yes:'I play baseball / softball'},
    jnNote:'Comment (optional)',jnSend:'Send request',jnSent:'Request sent! The admin will message you on WhatsApp soon.',jnOr:'or',jnWa:'Message the admin on WhatsApp',
    jnWaTxt:'Hello! I would like to play softball with you. I found softball.az.',jnBadPhone:'Please check the phone number',jnErr:'Could not send. Please message the admin on WhatsApp.',
    jnCta:'Want to play? Your first game is free',jnCtaTxt:'No experience needed, equipment provided. Ages 13+.',jnCtaBtn:'Learn more',
    jnNotListed:'Not on the list and want to play? Send a request →',
    jnAdm:'Newcomer requests',jnAdmNone:'No new requests.',jnAdmSQL:'Requests are not enabled yet: run the SQL from section 6k (supabase/schema.sql).',
    jnSt:{new:'new',contacted:'contacted',added:'on roster',declined:'declined'},jnDel:'Delete',jnDelQ:'Delete this request?',jnWaHi:n=>`Hello, ${n}! This is Softball Baku — you left a request on our site.`});

  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ctx=()=>window.CL&&CL.ctx?CL.ctx():null;
  const waLink=(num,txt)=>`https://wa.me/${num}?text=${encodeURIComponent(txt)}`;
  const isMember=()=>{ const c=ctx(); const r=c&&c.C.profile&&c.C.profile.role; return r==='player'||r==='admin'; };

  function nextGame(){
    const ev=(window.CL&&CL.events?CL.events():[]).find(e=>e.status!=='cancelled'&&new Date(e.starts_at)>Date.now()-3*3600e3);
    if(!ev) return '';
    const d=new Date(ev.starts_at);
    return `<p class="jn-next">📅 <b>${T('jnNext')}:</b> ${fmtDate(ev.starts_at.slice(0,10),{weekday:'long',day:'numeric',month:'long'})}, ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}</p>`;
  }
  function joinPage(){
    const yt=(S.links||{}).youtube;
    const info=[['📍',T('jnWhen'),T('jnWhenTxt')+nextGame()+`<a class="btn sm" href="https://maps.google.com/?q=40.4306275,49.9843899" target="_blank" rel="noopener">${T('jnMap')}</a>`],
      ['💸',T('jnCost'),T('jnCostTxt')],['🧢',T('jnBring'),T('jnBringTxt')],['👨‍👦',T('jnWho'),T('jnWhoTxt')],
      ['⚾',T('jnNew'),T('jnNewTxt')+`<span class="jn-links"><a class="btn sm" href="#rules">${T('jnRules')}</a>${yt?`<a class="btn sm" href="${esc(yt)}" target="_blank" rel="noopener">▶ ${T('jnVideo')}</a>`:''}</span>`]];
    const opt=o=>Object.entries(o).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
    app().innerHTML=`<div class="pagehead"><span class="eyebrow">${T('jnEyebrow')}</span><h1>${T('jnTitle')}</h1><p class="muted">${T('jnLead')}</p></div>
      <div class="jn-grid">${info.map(([i,h,t])=>`<div class="card jn-i"><div class="jn-ic">${i}</div><h3>${h}</h3><div class="jn-t">${t}</div></div>`).join('')}</div>
      <div class="card jn-form" id="jn-form"><h2>${T('jnForm')}</h2><p class="muted">${T('jnFormTxt')}</p>
        <form onsubmit="return JN.send(event)">
          <label>${T('jnName')}<input name="name" required minlength="2" maxlength="60" autocomplete="name"></label>
          <label>${T('jnPhone')}<input name="phone" required type="tel" inputmode="tel" maxlength="20" placeholder="+994 50 123 45 67" autocomplete="tel"></label>
          <label>${T('jnAge')}<select name="age" required>${opt(T('jnAges'))}</select></label>
          <label>${T('jnExp')}<select name="exp">${opt(T('jnExps'))}</select></label>
          <label class="wide">${T('jnNote')}<textarea name="note" maxlength="300" rows="2"></textarea></label>
          <label class="jn-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <button class="btn pri big wide" type="submit">${T('jnSend')}</button>
        </form>
        <div class="jn-or"><span>${T('jnOr')}</span></div>
        <a class="btn wa big jn-wa" href="${waLink(WA,T('jnWaTxt'))}" target="_blank" rel="noopener">💬 ${T('jnWa')}</a>
      </div>`;
    const sel=app().querySelector('select[name=age]'); if(sel) sel.value='adult';
    shownAt=Date.now();
  }

  let shownAt=0;
  const done=()=>{ document.getElementById('jn-form').innerHTML=`<div class="jn-done">✅ ${T('jnSent')}</div>`; };
  async function send(ev){
    ev.preventDefault(); const f=ev.target, btn=f.querySelector('button[type=submit]');
    // ловушка для ботов: скрытое поле заполнено или форма отправлена быстрее 3 с — делаем вид, что всё ушло (24.11.2026)
    if(f.website.value||Date.now()-shownAt<3000){ done(); return false; }
    const name=f.name.value.trim(), phone=f.phone.value.trim().replace(/\s+/g,' ');
    if(!/^[+0-9 ()-]{7,20}$/.test(phone)||phone.replace(/\D/g,'').length<7){ toast(T('jnBadPhone')); f.phone.focus(); return false; }
    const row={name,phone,age:f.age.value,exp:f.exp.value,note:f.note.value.trim()||null,lang:LANG};
    const c=ctx(); btn.disabled=true;
    let ok=false;
    if(c&&c.C.sb){ const {error}=await c.C.sb.from('join_requests').insert(row); ok=!error; if(error) console.warn('[join]',error); }
    btn.disabled=false;
    if(ok){ done(); return false; }
    // нет базы / ошибка — то же самое через WhatsApp
    toast(T('jnErr'));
    window.open(waLink(WA,`${T('jnWaTxt')}\n${name}, ${phone}, ${T('jnAges')[row.age]}, ${T('jnExps')[row.exp]}${row.note?`\n${row.note}`:''}`),'_blank','noopener');
    return false;
  }

  /* ---------- главная: приглашение (не игрокам) ---------- */
  function cta(){
    document.querySelectorAll('.jn-cta').forEach(e=>e.remove());
    const h=(location.hash||'#rating').slice(1).split('-')[0]; if(h&&h!=='rating') return;
    if(isMember()||S.demo) return;
    const head=document.querySelector('#app .pagehead')||document.querySelector('#app > *'); if(!head) return;
    const a=document.createElement('a'); a.className='card jn-cta'; a.href='#join';
    a.innerHTML=`<span class="jn-cta-ic">⚾</span><span class="jn-cta-t"><b>${T('jnCta')}</b><span>${T('jnCtaTxt')}</span></span><span class="btn pri sm">${T('jnCtaBtn')} →</span>`;
    head.parentNode.insertBefore(a,head); placeCta();
  }
  function placeCta(){ const a=document.querySelector('.jn-cta'), hb=document.querySelector('#app > .gl-hero-box'); if(a&&hb&&hb.nextElementSibling!==a) hb.after(a); } // сразу под фото команды
  /* ---------- админка: заявки ---------- */
  let REQ=null, noTable=false;
  async function admLoad(){ const c=ctx(); if(!c||!c.C.sb||!c.isAdmin()) return;
    const {data,error}=await c.C.sb.from('join_requests').select('*').order('created_at',{ascending:false}).limit(50);
    noTable=!!error; REQ=error?[]:data||[]; }
  function admDraw(){
    const c=ctx(); if(!c||!c.isAdmin()||(location.hash||'')!=='#admin') return;
    const head=document.querySelector('#app .pagehead'); if(!head||!REQ) return;
    let box=document.getElementById('jn-adm'); if(!box){ box=document.createElement('div'); box.id='jn-adm'; head.after(box); }
    const st=T('jnSt'), digits=s=>{ let d=String(s).replace(/\D/g,''); if(d.length===9) d='994'+d; else if(d.length===10&&d[0]==='0') d='994'+d.slice(1); return d; };
    const n=REQ.filter(r=>r.status==='new').length;
    box.innerHTML=`<div class="section-title" style="margin-top:0"><h2>${T('jnAdm')}${n?` <span class="jn-badge">${n}</span>`:''}</h2></div>`+
      (noTable?`<div class="card lp-note">${T('jnAdmSQL')}</div>`:!REQ.length?`<div class="card empty" style="margin-top:0">${T('jnAdmNone')}</div>`:
      `<div class="card adm-list">${REQ.map(r=>`<div class="jn-req ${esc(r.status)}"><div class="jn-req-t"><b>${esc(r.name)}</b>
        <span class="muted">${esc(r.phone)} · ${esc((T('jnAges')||{})[r.age]||'')} · ${esc((T('jnExps')||{})[r.exp]||'')} · ${new Date(r.created_at).toLocaleDateString()}</span>${r.note?`<span class="jn-note">${esc(r.note)}</span>`:''}</div>
        <div class="jn-req-a"><a class="btn sm wa" href="${waLink(digits(r.phone),T('jnWaHi')(r.name))}" target="_blank" rel="noopener">💬 WhatsApp</a>
          <select onchange="JN.status(${+r.id},this.value)">${Object.entries(st).map(([k,v])=>`<option value="${k}" ${k===r.status?'selected':''}>${v}</option>`).join('')}</select>
          <button class="btn sm danger" onclick="JN.del(${+r.id})">✕</button></div></div>`).join('')}</div>`);
  }
  window.JN={send,
    status:async(id,v)=>{ const c=ctx(); const {error}=await c.C.sb.from('join_requests').update({status:v}).eq('id',id); if(error){ c.fail(error); return; } await admLoad(); admDraw(); },
    del:async id=>{ if(!confirm(T('jnDelQ'))) return; const c=ctx(); const {error}=await c.C.sb.from('join_requests').delete().eq('id',id); if(error){ c.fail(error); return; } await admLoad(); admDraw(); }};

  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).join=joinPage;
  const _route=route; route=function(){ _route(); cta(); if((location.hash||'')==='#admin'){ admDraw(); setTimeout(()=>admLoad().then(admDraw),300); } };
  // вход / выход меняет, кому показывать приглашение
  setInterval(()=>{ const has=!!document.querySelector('.jn-cta'); const h=(location.hash||'#rating').slice(1).split('-')[0];
    if((!h||h==='rating')&&has===isMember()) cta(); else placeCta();
    if((location.hash||'')==='#admin'&&REQ&&!document.getElementById('jn-adm')) admDraw(); },2000);
})();
;
/* ==== scout.js ==== */
/* Скаутинг отбивающего (23.11.2026): куда и как бьёт игрок — по всем играм с подробным протоколом (plays: d — зона, bt — тип удара).
   1) Страница игрока: под «Картой ударов» блок «Как защищаться против него» — проценты и советы.
   2) «Составы» (админ): под делением — «Скаутинг соперника»: по каждому отбивающему одна строка.
   Нужны extras.js (XY, SIDE, HITS, posOf, trajOf). Считаем по p.logAll — за всё время, чтобы данных было больше. */
(function(){
  if(!window.SPRAY) return;
  const {SIDE,HITS,posOf,trajOf}=window.SPRAY;
  const MIN=5; // меньше мячей в игре — выводы не делаем
  Object.assign(I18N.ru,{scTitle:'Как защищаться против него',scHint:n=>`по ${n} мячам в игре за все игры`,scFew:n=>`Пока мало данных: ${n} мячей в игре, нужно хотя бы ${MIN}.`,
    scL:'влево',scC:'в центр',scR:'вправо',scG:'по земле',scLn:'лайн-драйв',scF:'флай',scIn:'в инфилд',scOut:'в аутфилд',
    scDir:'Направление',scType:'Тип удара',scDepth:'Дальность',scTips:'Совет защите',scHitG:'хитов по земле',scHitF:'хитов по воздуху',
    tPullL:'Чаще всего бьёт влево — сдвиньте 3B и SS к третьей базе, LF ближе к линии.',tPullR:'Чаще бьёт вправо — 2B и 1B шире к первой, RF ближе к линии.',
    tCenter:'Бьёт в основном в центр — закройте середину: SS и 2B ближе к второй базе, CF по центру.',tSpray:'Бьёт во все стороны — стандартная расстановка.',
    tGround:'В основном по земле — главное надёжный инфилд; аутфилд может стоять ближе.',tFly:'Много флаев — аутфилд глубже, ловите в воздухе.',tLine:'Много лайн-драйвов — следите за промежутками между аутфилдерами.',
    tDeep:'Часто бьёт далеко — аутфилд на шаг-два глубже.',tShort:'Мяч редко уходит из инфилда — аутфилд ближе, страхуйте инфилдеров.',
    tWeakF:(h,n)=>`Слабое место — флаи: хитов ${h} из ${n}.`,tWeakG:(h,n)=>`Слабое место — мячи по земле: хитов ${h} из ${n}.`,
    tTop:z=>`Любимая зона: ${z}.`,
    scTeam:'Скаутинг соперника',scTeamHint:'как бьют игроки этой команды — подсказка защите другой',scTeamFew:'мало данных',scBat:'бьют',scDefFor:t=>`подсказки защите ${t}`,scWhole:'Команда в целом',scFewList:'Мало данных',scOpen:'куда бьёт каждый игрок и где стоять защите',scBalls:n=>`${n} мячей`});
  Object.assign(I18N.az,{scTitle:'Ona qarşı necə müdafiə olunmalı',scHint:n=>`bütün oyunlarda ${n} oyuna düşən topa görə`,scFew:n=>`Hələ məlumat azdır: ${n} top, ən azı ${MIN} lazımdır.`,
    scL:'sola',scC:'mərkəzə',scR:'sağa',scG:'yerlə',scLn:'layn-drayv',scF:'flay',scIn:'infilde',scOut:'autfilde',
    scDir:'İstiqamət',scType:'Zərbənin növü',scDepth:'Məsafə',scTips:'Müdafiəyə məsləhət',scHitG:'yerlə hit',scHitF:'havadan hit',
    tPullL:'Daha çox sola vurur — 3B və SS-i üçüncü bazaya, LF-i xəttə yaxın çəkin.',tPullR:'Daha çox sağa vurur — 2B və 1B birinciyə tərəf, RF xəttə yaxın.',
    tCenter:'Əsasən mərkəzə vurur — ortanı bağlayın: SS və 2B ikinci bazaya yaxın, CF mərkəzdə.',tSpray:'Hər tərəfə vurur — standart düzülüş.',
    tGround:'Əsasən yerlə — əsas etibarlı infilddir; autfild yaxında dura bilər.',tFly:'Çox flay — autfild daha dərində, havada tutun.',tLine:'Çox layn-drayv — autfilderlər arasındakı boşluqlara diqqət.',
    tDeep:'Tez-tez uzağa vurur — autfild bir-iki addım dərinə.',tShort:'Top nadir hallarda infilddən çıxır — autfild yaxına, infilderləri sığortalayın.',
    tWeakF:(h,n)=>`Zəif yeri — flaylar: hit ${h} / ${n}.`,tWeakG:(h,n)=>`Zəif yeri — yerlə toplar: hit ${h} / ${n}.`,
    tTop:z=>`Sevimli zona: ${z}.`,
    scTeam:'Rəqibin skautinqi',scTeamHint:'bu komandanın oyunçuları necə vurur — o biri komandanın müdafiəsinə ipucu',scTeamFew:'məlumat azdır',scBat:'vurur',scDefFor:t=>`${t} müdafiəsinə ipucları`,scWhole:'Bütün komanda',scFewList:'Məlumat azdır',scOpen:'hər oyunçu hara vurur və müdafiə harada dayanmalı',scBalls:n=>`${n} top`});
  Object.assign(I18N.en,{scTitle:'How to defend against him',scHint:n=>`based on ${n} balls in play across all games`,scFew:n=>`Not enough data yet: ${n} balls in play, at least ${MIN} needed.`,
    scL:'left',scC:'center',scR:'right',scG:'ground',scLn:'line drive',scF:'fly',scIn:'infield',scOut:'outfield',
    scDir:'Direction',scType:'Ball type',scDepth:'Depth',scTips:'Defensive tips',scHitG:'hits on the ground',scHitF:'hits in the air',
    tPullL:'Mostly hits to the left — shift 3B and SS toward third, LF toward the line.',tPullR:'Mostly hits to the right — 2B and 1B wider toward first, RF toward the line.',
    tCenter:'Mostly up the middle — close the middle: SS and 2B near second, CF centered.',tSpray:'Sprays the ball everywhere — standard alignment.',
    tGround:'Mostly ground balls — a solid infield matters most; the outfield can play shallower.',tFly:'Lots of fly balls — play the outfield deeper.',tLine:'Lots of line drives — watch the gaps between outfielders.',
    tDeep:'Often hits it far — outfield a step or two deeper.',tShort:'Rarely leaves the infield — bring the outfield in and back up the infielders.',
    tWeakF:(h,n)=>`Weak spot — fly balls: ${h} hits out of ${n}.`,tWeakG:(h,n)=>`Weak spot — ground balls: ${h} hits out of ${n}.`,
    tTop:z=>`Favorite zone: ${z}.`,
    scTeam:'Scouting the opponent',scTeamHint:'how this team’s batters hit — a hint for the other team’s defense',scTeamFew:'not enough data',scBat:'at the plate',scDefFor:t=>`tips for ${t}’s defense`,scWhole:'Team overall',scFewList:'Not enough data',scOpen:'where each batter hits and where the defense should stand',scBalls:n=>`${n} balls`});

  const INFP=['P','C','1B','2B','3B','SS'];
  function balls(p){
    const out=[];
    for(const {game:g} of (p.logAll||p.log||[])){ if(!g.plays) continue;
      for(const x of g.plays){ if(x.b!==p.id) continue;
        let pos=null;
        if(HITS.includes(x.r)) pos=x.d||(x.f&&x.f[0]?posOf(g,x.f[0]):null);
        else if(['GO','FO','FC','SAC'].includes(x.r)) pos=x.d||(x.f&&x.f[0]?posOf(g,x.f[0]):null);
        else if(x.r==='ROE') pos=x.d||(x.e&&x.e[0]?posOf(g,x.e[0]):null);
        if(!pos||!SIDE[pos]) continue;
        out.push({pos,hit:HITS.includes(x.r),tr:trajOf(x.r,pos,x.bt),side:SIDE[pos],inf:INFP.includes(pos)});
      } }
    return out;
  }
  function analyze(p){ return analyzeB(balls(p)); }
  function analyzeB(B){
    const n=B.length; if(n<MIN) return {n};
    const pc=f=>Math.round(B.filter(f).length/n*100);
    const s={L:pc(b=>b.side==='L'),C:pc(b=>b.side==='C'),R:pc(b=>b.side==='R'),g:pc(b=>b.tr==='g'),l:pc(b=>b.tr==='l'),f:pc(b=>b.tr==='f'),out:pc(b=>!b.inf)};
    const tips=[];
    if(s.L>=55) tips.push(T('tPullL')); else if(s.R>=45) tips.push(T('tPullR')); else if(s.C>=50) tips.push(T('tCenter')); else tips.push(T('tSpray'));
    if(s.g>=55) tips.push(T('tGround')); else if(s.f>=45) tips.push(T('tFly')); else if(s.l>=35) tips.push(T('tLine'));
    if(s.out>=65) tips.push(T('tDeep')); else if(s.out<=25&&s.g<55) tips.push(T('tShort'));
    const fl=B.filter(b=>b.tr==='f'), gr=B.filter(b=>b.tr==='g'), hr=a=>a.filter(b=>b.hit).length;
    if(fl.length>=3&&hr(fl)/fl.length<=0.2) tips.push(T('tWeakF')(hr(fl),fl.length));
    else if(gr.length>=4&&hr(gr)/gr.length<=0.2) tips.push(T('tWeakG')(hr(gr),gr.length));
    const z={}; B.forEach(b=>z[b.pos]=(z[b.pos]||0)+1); const top=Object.entries(z).sort((a,b)=>b[1]-a[1]);
    if(top[0]&&top[0][1]/n>=0.25) tips.push(T('tTop')(`${top[0][0]} (${Math.round(top[0][1]/n*100)}%)`));
    return {n,s,tips,top};
  }
  // короткая строка для скаутинга команды
  function brief(a){
    if(!a.s) return `<span class="muted">${T('scTeamFew')} (${a.n})</span>`;
    const s=a.s, dir=[['L','scL'],['C','scC'],['R','scR']].sort((x,y)=>s[y[0]]-s[x[0]])[0], typ=[['g','scG'],['l','scLn'],['f','scF']].sort((x,y)=>s[y[0]]-s[x[0]])[0];
    return `<b>${s[dir[0]]}% ${T(dir[1])}</b> · ${s[typ[0]]}% ${T(typ[1])} · ${s.out}% ${T('scOut')}`;
  }
  const bar=(l,v)=>`<div class="sc-b"><span>${l}</span><i><b style="width:${v}%"></b></i><em>${v}%</em></div>`;
  function block(p){
    if(!(p.logAll||[]).some(l=>l.game.plays)) return '';
    const a=analyze(p);
    let h=`<div class="section-title"><h2>${T('scTitle')}</h2><span class="hint">${a.s?T('scHint')(a.n):''}</span></div><div class="card sc-card">`;
    if(!a.s) return h+`<p class="muted">${T('scFew')(a.n)}</p></div>`;
    const s=a.s;
    h+=`<div class="sc-grid"><div><h4>${T('scDir')}</h4>${bar(T('scL'),s.L)}${bar(T('scC'),s.C)}${bar(T('scR'),s.R)}</div>
      <div><h4>${T('scType')}</h4>${bar(T('scG'),s.g)}${bar(T('scLn'),s.l)}${bar(T('scF'),s.f)}</div>
      <div><h4>${T('scDepth')}</h4>${bar(T('scIn'),100-s.out)}${bar(T('scOut'),s.out)}</div></div>
      <h4 class="sc-th">🛡 ${T('scTips')}</h4><ul class="sc-tips">${a.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`;
    return h;
  }
  // страница игрока: сразу после «Карты ударов»
  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''}; const b=block(p);
    if(!b) return r;
    const i=r.bottom.indexOf('<div class="section-title"',r.bottom.indexOf('class="card spray"'));
    return {top:r.top,bottom:i>0?r.bottom.slice(0,i)+b+r.bottom.slice(i):b+r.bottom}; };

  /* ---------- Красивый скаутинг двух команд (11.12.2026) ----------
     Веер поля: три сектора (влево / центр / вправо), чем насыщеннее — тем чаще туда бьёт. Полоска — тип удара.
     Видят все в утверждённых составах (lineupvote.js), админ — ещё и под делением на «Составах». */
  const FAN_A={L:[105,135],C:[75,105],R:[45,75]};
  const pt=(r,deg)=>[50+r*Math.cos(deg*Math.PI/180),56-r*Math.sin(deg*Math.PI/180)];
  function fan(st,big){
    const R=48, mx=Math.max(st.L,st.C,st.R); let h='';
    for(const k of ['L','C','R']){ const [a0,a1]=FAN_A[k], [x0,y0]=pt(R,a0), [x1,y1]=pt(R,a1), v=st[k];
      h+=`<path d="M50 56 L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" class="scf-w${v===mx?' top':''}" style="--o:${(0.12+v/100*0.88).toFixed(2)}"/>`;
      if(big){ const [tx,ty]=pt(R*0.8,(a0+a1)/2); h+=`<text x="${tx.toFixed(1)}" y="${(ty+3).toFixed(1)}" class="scf-t">${v}%</text>`; } }
    const [ix0,iy0]=pt(22,135),[ix1,iy1]=pt(22,45);
    h+=`<path d="M${ix0.toFixed(1)} ${iy0.toFixed(1)} A22 22 0 0 1 ${ix1.toFixed(1)} ${iy1.toFixed(1)}" class="scf-in"/><path d="M50 56 L${pt(R,135).map(v=>v.toFixed(1)).join(' ')} M50 56 L${pt(R,45).map(v=>v.toFixed(1)).join(' ')}" class="scf-l"/><rect x="47.2" y="53.2" width="5.6" height="5.6" transform="rotate(45 50 56)" class="scf-hp"/>`;
    return `<svg class="scf${big?' big':''}" viewBox="0 0 100 60" aria-hidden="true">${h}</svg>`;
  }
  const tbar=st=>`<span class="sct" title="${T('scG')} ${st.g}% · ${T('scLn')} ${st.l}% · ${T('scF')} ${st.f}%"><i class="g" style="flex:${st.g||0.01}"></i><i class="l" style="flex:${st.l||0.01}"></i><i class="f" style="flex:${st.f||0.01}"></i></span>`;
  function mainLine(st){
    const dir=[['L','scL'],['C','scC'],['R','scR']].sort((x,y)=>st[y[0]]-st[x[0]])[0], typ=[['g','scG'],['l','scLn'],['f','scF']].sort((x,y)=>st[y[0]]-st[x[0]])[0];
    return `<b>${st[dir[0]]}% ${T(dir[1])}</b> · ${st[typ[0]]}% ${T(typ[1])} · ${st.out}% ${T('scOut')}`;
  }
  function teamCol(team,oppName){
    const ps=team.ids.map(id=>S.players[id]).filter(Boolean), A=ps.map(p=>({p,a:analyze(p)}));
    const ok=A.filter(x=>x.a.s), few=A.filter(x=>!x.a.s), all=analyzeB(ps.flatMap(balls));
    let h=`<div class="scx-col" style="--tc:${team.color}"><div class="scx-h"><i></i><div><b>${esc(team.name)}</b> <span>${T('scBat')}</span><em>🛡 ${esc(T('scDefFor')(oppName))}</em></div></div>`;
    if(all.s) h+=`<div class="scx-all">${fan(all.s,true)}<div><span class="scx-k">${T('scWhole')} · ${T('scBalls')(all.n)}</span><div class="scx-m">${mainLine(all.s)}</div>${tbar(all.s)}<div class="scx-lg"><span class="g">${T('scG')}</span><span class="l">${T('scLn')}</span><span class="f">${T('scF')}</span></div></div></div>`;
    h+=ok.map(({p,a})=>`<a class="scx-p" href="#player-${p.id}">${fan(a.s,false)}<div class="scx-b"><div class="scx-n">${av(p)}<b>${esc(pname(p))}</b><span class="scx-c">${T('scBalls')(a.n)}</span></div>
      <div class="scx-m">${mainLine(a.s)}</div>${tbar(a.s)}${a.tips[0]?`<div class="scx-tip">${esc(a.tips[0])}</div>`:''}</div></a>`).join('');
    if(few.length) h+=`<div class="scx-few"><span>${T('scFewList')}:</span> ${few.map(x=>`<span class="scx-fp">${av(x.p)}${esc(first?first(x.p):pname(x.p))}</span>`).join('')}</div>`;
    return h+'</div>';
  }
  // teams: [{name,color,ids},{…}] → <details> со скаутингом обеих команд
  function scoutHtml(teams,open){
    if(!teams.some(t=>t.ids.some(id=>{ const p=S.players[id]; return p&&(p.logAll||[]).some(l=>l.game.plays); }))) return '';
    return `<details class="scx"${open?' open':''}><summary><span class="scx-ic">🔎</span><span><b>${T('scTeam')}</b><small>${T('scOpen')}</small></span><span class="scx-ch">▾</span></summary>
      <div class="scx-cols">${teamCol(teams[0],teams[1].name)}${teamCol(teams[1],teams[0].name)}</div></details>`;
  }
  // «Составы» (админ): под результатом деления
  function teamBox(){
    const res=document.querySelector('#tmOut .tm-res'); if(!res||typeof tmTeams!=='function') return;
    const was=res.querySelector('.sc-team details'), open=was?was.open:false; res.querySelectorAll('.sc-team').forEach(e=>e.remove());
    const t=tmTeams(), D=typeof TEAM_DEF!=='undefined'?TEAM_DEF:[{name:'A',color:'#D85A30'},{name:'B',color:'#1f6fc0'}];
    const html=scoutHtml(t.map((team,i)=>({name:(typeof tmTeamName==='function'&&tmTeamName(i))||D[i].name,color:D[i].color,ids:team.map(x=>x.p.id)})),open);
    if(!html) return; const w=document.createElement('div'); w.className='card sc-team'; w.innerHTML=html;
    const anchor=res.querySelector('.tr-check')||res.querySelector('.tm-bal'); anchor?anchor.after(w):res.appendChild(w);
  }
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  if(typeof tmRender==='function'){ const _tr=tmRender; tmRender=function(){ _tr.apply(this,arguments); try{ teamBox(); }catch(e){ console.warn('[scout]',e); } }; }
  window.SCOUT={analyze,html:scoutHtml};
})();
;
/* ==== gate.js ==== */
/* Ограничения для незарегистрированных посетителей (16.11.2026, решение пользователя).
   Без входа в аккаунт НЕ видно: страница игрока (рейтинг в таблице на главной виден, а внутрь профиля — нельзя),
   протокол игры, «Моменты игры», карта ударов, онлайн-счёт (страница #live, значок в шапке и карточка на главной).
   Разбор рейтинга по эпизодам закрыт в rbreak.js. Всем по-прежнему видно: главная с таблицей рейтинга, лидеры,
   список игр, счёт по иннингам, таблицы команд, кнопка YouTube, рекорды, правила, галерея.
   Если онлайн-функции не загрузились (старый браузер — войти нельзя), ничего не закрываем. */
(function(){
  if(!window.CL||!CL.ctx) return;
  Object.assign(I18N.ru,{gtTitle:'Только для зарегистрированных пользователей',gtPlayer:'Профиль игрока — рейтинг по играм, разбор каждой игры, моменты на видео и карта ударов — доступен после регистрации.',
    gtGame:'Протокол игры, моменты на видео и карта ударов доступны зарегистрированным пользователям.',gtLive:'Онлайн-счёт игры доступен зарегистрированным пользователям.',gtLogin:'Войти',gtSignup:'Регистрация',gtFree:'Это бесплатно и занимает минуту — можно через Google.'});
  Object.assign(I18N.az,{gtTitle:'Yalnız qeydiyyatdan keçmiş istifadəçilər üçün',gtPlayer:'Oyunçu profili — oyunlar üzrə reytinq, hər oyunun təhlili, videodakı anlar və zərbə xəritəsi — qeydiyyatdan sonra açılır.',
    gtGame:'Oyunun protokolu, videodakı anlar və zərbə xəritəsi qeydiyyatdan keçmiş istifadəçilər üçündür.',gtLive:'Oyunun canlı hesabı qeydiyyatdan keçmiş istifadəçilər üçündür.',gtLogin:'Daxil ol',gtSignup:'Qeydiyyat',gtFree:'Pulsuzdur və bir dəqiqə çəkir — Google ilə də olar.'});
  Object.assign(I18N.en,{gtTitle:'For registered users only',gtPlayer:'The player profile — rating by game, every game’s breakdown, video moments and the spray chart — opens after you sign up.',
    gtGame:'The play-by-play, video moments and spray chart are available to registered users.',gtLive:'The live score is available to registered users.',gtLogin:'Log in',gtSignup:'Sign up',gtFree:'It’s free and takes a minute — you can use Google.'});
  // 'open' — показываем всё; 'locked' — гость; 'wait' — ещё не знаем (онлайн-функции грузятся)
  const st=()=>{ const c=CL.ctx().C; if(c.failed) return 'open'; if(!c.ok||!c.ready) return 'wait'; return c.user?'open':'locked'; };
  window.SB_GATE=st;
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const card=txt=>`<div class="card gate-card"><div class="gate-ic">🔒</div><b>${T('gtTitle')}</b><p>${txt}</p>
    <div class="btns"><button class="btn pri" onclick="CL.auth('signup')">${T('gtSignup')}</button><button class="btn" onclick="CL.auth('login')">${T('gtLogin')}</button></div><span class="muted">${T('gtFree')}</span></div>`;
  const parse=()=>{ const h=(location.hash||'').slice(1), i=h.indexOf('-'); return {page:i<0?h:h.slice(0,i), id:i<0?'':decodeURIComponent(h.slice(i+1))}; };
  const dropSec=sel=>document.querySelectorAll('#app '+sel).forEach(el=>{ const t=el.previousElementSibling; if(t&&t.classList.contains('section-title')) t.remove(); el.remove(); });
  let waitN=0, waitT=0;
  function apply(){
    const s=st(), {page,id}=parse(), A=document.getElementById('app'); if(!A) return;
    document.body.classList.toggle('gate-locked',s!=='open');
    if(s==='wait'){ clearTimeout(waitT); if(waitN++<40) waitT=setTimeout(()=>{ if(st()!=='wait'){ waitN=0; route(); } else apply(); },250); }
    else waitN=0;
    if(s==='open') return;
    if(page==='player'){
      const p=S.players[id]; if(!p) return;
      const back=A.querySelector('.back-btn'); const bk=back?back.outerHTML:'';
      A.innerHTML=s==='wait'?`${bk}<div class="loading">…</div>`:`${bk}<div class="gate-head">${av(p,'m')}<div><h1>${esc(pname(p))}</h1><div class="muted">#${p.number}${p.pos&&p.pos[0]?` · ${p.pos[0][0]}`:''}</div></div>${p.t&&p.t.RAT!=null?rt(p.t.RAT,'lg'):''}</div>${card(T('gtPlayer'))}`;
      return;
    }
    if(page==='live'){ const back=A.querySelector('.back-btn'); A.innerHTML=(back?back.outerHTML:'')+(s==='wait'?'<div class="loading">…</div>':card(T('gtLive'))); return; }
    if(page==='game'){
      dropSec('.card.pbp'); dropSec('.card.hls'); dropSec('.card.spray');
      if(s==='locked'&&!A.querySelector('.gate-card')){ const tabs=A.querySelectorAll('[id^="gbox-"]'); const last=tabs[tabs.length-1]; const d=document.createElement('div'); d.innerHTML=card(T('gtGame')); (last||A.lastElementChild).after(d.firstElementChild); }
    }
  }
  const _route=route; route=function(){ _route(); apply(); };
  // онлайн-карточка на главной и значок в шапке обновляются сами (club.js) — прячем стилями (gate.css)
})();
;
/* ==== rbreak.js ==== */
/* Разбор рейтинга игрока за игру по эпизодам (16.11.2026).
   Нажатие на рейтинг в «Все игры» на странице игрока или в таблице команды на странице игры →
   окно: старт BASE, каждый эпизод с участием игрока (бита, ран, защита, ошибки, подача) с изменением рейтинга
   и нарастающим итогом, кнопка ▶ — встроенный плеер (тот же, что у протокола: a.hl[data-yt] внутри .hls).
   Очки считаются по тем же весам W, что и ratingParts() в app.js; сумма сходится с итогом box
   (в plays для этого есть поля po, a, fpo, rbi, pk, pbb, ofb — см. tools/enrich_plays.py). */
(function(){
  Object.assign(I18N.ru,{rbTitle:'Разбор рейтинга',rbStart:'Старт',rbPos:'Бонус за позицию',rbTotal:'Итог за игру',rbHint:'нажмите ▶, чтобы посмотреть эпизод',
    rbBat:'на бите',rbRun:'ран',rbRBI:'RBI',rbFPO:'сам сделал аут',rbFPO2:'ловля при бегуне на 2-й',rbFPO3:'ловля при бегуне на 3-й',rbA:'передача на аут',rbRA:'передача на аут (мяч от партнёра)',rbHA:'помог в розыгрыше',rbHPO:'аут на доме',rbPO:'принял бросок',rbE:'ошибка',rbE2:'ошибка (2 базы)',rbE3:'ошибка (3+ базы)',rbPK:'страйк-аут на подаче',rbPFO:'флай-аут после подачи',rbPGO:'граунд-аут после подачи',rbTempo:n=>`темп иннинга: ${n} отбивающих`,rbTempoE:n=>` (+${n} не в счёт — ошибки защиты)`,rbPBB:'уок на подаче',rbBRE:'ошибка бегуна',rbOut:'аут на бите',rbNoPlays:'Для этой игры нет подробного протокола.',rbClamp:'рейтинг ограничен шкалой 3–10',rbOpen:'Разбор по эпизодам',rbGo:'Разбор',rbLock:'Разбор доступен зарегистрированным пользователям',rbLockTxt:'Зарегистрируйтесь или войдите в аккаунт, чтобы увидеть каждый эпизод с видео и изменение рейтинга.',rbLockBtn:'Войти / Регистрация',rbTapHint:'нажмите на рейтинг игры — откроется разбор каждого момента'});
  Object.assign(I18N.az,{rbTitle:'Reytinqin təhlili',rbStart:'Başlanğıc',rbPos:'Mövqe bonusu',rbTotal:'Oyun üzrə yekun',rbHint:'epizoda baxmaq üçün ▶ basın',
    rbBat:'vuruşda',rbRun:'qaçış',rbRBI:'RBI',rbFPO:'özü aut etdi',rbFPO2:'2-ci bazada qaçışçı ilə tutma',rbFPO3:'3-cü bazada qaçışçı ilə tutma',rbA:'auta ötürmə',rbRA:'auta ötürmə (top yoldaşdan)',rbHA:'oyunda kömək etdi',rbHPO:'evdə aut',rbPO:'ötürməni qəbul etdi',rbE:'səhv',rbE2:'səhv (2 baza)',rbE3:'səhv (3+ baza)',rbPK:'atışda strayk-aut',rbPFO:'atışdan sonra flay-aut',rbPGO:'atışdan sonra qraund-aut',rbTempo:n=>`inninq tempi: ${n} vuruşçu`,rbTempoE:n=>` (+${n} sayılmır — müdafiə səhvləri)`,rbPBB:'atışda uok',rbBRE:'qaçışda səhv',rbOut:'vuruşda aut',rbNoPlays:'Bu oyun üçün ətraflı protokol yoxdur.',rbClamp:'reytinq 3–10 şkalası ilə məhdudlaşır',rbOpen:'Epizodlar üzrə təhlil',rbGo:'Təhlil',rbLock:'Təhlil qeydiyyatdan keçmiş istifadəçilər üçündür',rbLockTxt:'Hər epizodu videosu və reytinq dəyişikliyi ilə görmək üçün qeydiyyatdan keçin və ya hesabınıza daxil olun.',rbLockBtn:'Daxil ol / Qeydiyyat',rbTapHint:'oyunun reytinqinə basın — hər epizodun təhlili açılacaq'});
  Object.assign(I18N.en,{rbTitle:'Rating breakdown',rbStart:'Start',rbPos:'Position bonus',rbTotal:'Game total',rbHint:'tap ▶ to watch the play',
    rbBat:'at bat',rbRun:'run scored',rbRBI:'RBI',rbFPO:'unassisted out',rbFPO2:'catch, runner on 2nd',rbFPO3:'catch, runner on 3rd',rbA:'assist',rbRA:'assist (ball from a teammate)',rbHA:'helped on the play',rbHPO:'out at home',rbPO:'caught the throw',rbE:'error',rbE2:'error (2 bases)',rbE3:'error (3+ bases)',rbPK:'strikeout pitching',rbPFO:'flyout off his pitch',rbPGO:'groundout off his pitch',rbTempo:n=>`inning tempo: ${n} batters`,rbTempoE:n=>` (+${n} not counted — fielding errors)`,rbPBB:'walk allowed',rbBRE:'baserunning error',rbOut:'out at bat',rbNoPlays:'No detailed play-by-play for this game.',rbClamp:'rating is capped to the 3–10 scale',rbOpen:'Play-by-play breakdown',rbGo:'Breakdown',rbLock:'The breakdown is for registered users',rbLockTxt:'Sign up or log in to see every play with video and how the rating changed.',rbLockBtn:'Log in / Sign up',rbTapHint:'tap a game rating to see every play broken down'});
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const HIT=['1B','2B','3B','HR'];
  function items(g,pid,b){
    const pos=String(b.pos||'').split(/[\/,\s]/)[0], of=OF_POS.has(pos), R=T('pbR'), out=[];
    const TM={}; (g.box||[]).forEach(z=>TM[z.player]=z.team);
    for(const x of g.plays||[]){
      const L=[];
      if(x.b===pid){ const r=x.r;
        if(HIT.includes(r)||['BB','ROE','K'].includes(r)) L.push([R[r]||r,W[r]]);
        else if(r==='FC'&&!x.dp) L.push([R.FC,W.FC]);
        else if(r==='SAC') L.push([R.SAC||'SAC',W.SAC||0]);
        else L.push([`${T('rbOut')} · ${R[r]||r}`,W.OUT]);
        if(x.rbi) L.push([`${T('rbRBI')}${x.rbi>1?' ×'+x.rbi:''}`,W.RBI*x.rbi]); }
      if((x.sc||[]).includes(pid)) L.push([T('rbRun'),W.R]);
      if(x.bre===pid) L.push([T('rbBRE'),W.BRE]);
      if(x.fpo===pid){ const k=(x.ofb||{})[pid]; L.push(of?[k===3?T('rbFPO3'):k===2?T('rbFPO2'):T('rbFPO'),k===3?W.OFF3:k===2?W.OFF2:W.OFPO]:[T('rbFPO'),W.FPO]); }
      if(x.fpo===pid&&x.fpo2) L.push(of?[T('rbFPO'),W.OFPO]:[T('rbFPO'),W.FPO]); // второй самостоятельный аут в том же розыгрыше
      const npo=(x.po||[]).filter(q=>q===pid).length-(x.fpo===pid?(x.fpo2?2:1):0); for(let k=0;k<npo;k++) L.push(b.AV>=2&&pos==='C'&&new Set(x.f||[]).size>1?[T('rbHPO'),W.HPO]:[T('rbPO'),W.RPO]);
      { const ch=[...new Set(x.f||[])]; // цепочка из 3+: первый помог (HA), средние получили и бросили (RA)
        for(const q of x.a||[]) if(q===pid){ const i=ch.indexOf(pid), nw=b.AV>=2; L.push(nw&&ch.length>=3&&i===0?[T('rbHA'),W.HA]:nw&&ch.length>=3&&i>0?[T('rbRA'),W.RA]:[T('rbA'),of?W.OFA:W.A]); } }
      (x.e||[]).forEach((q,k)=>{ if(q!==pid) return; const eb=x.eb?x.eb[k]:1, u=errUnit((x.epos&&x.epos[pid])||b.pos); /* x.epos — позиция, на которой сделана ошибка (21.12.2026) */ L.push(eb>=3?[T('rbE3'),-u*1.5]:eb===2?[T('rbE2'),-u*1.25]:[T('rbE'),-u]); });
      if(W.PFO&&x.r==='FO'&&pos==='P'&&(b.PFO||0)>0&&TM[x.b]&&TM[x.b]!==b.team) L.push([T('rbPFO'),W.PFO]); // флай-аут после подачи
      if(W.PGO&&x.r==='GO'&&pos==='P'&&(b.PGO||0)>0&&TM[x.b]&&TM[x.b]!==b.team) L.push([T('rbPGO'),W.PGO]); // граунд-аут после подачи
      { const tk=g.tempo&&g.tempo[x.i+x.h]; if(tk&&tk.last===x.n&&tk.pit===pid&&tk.pts) L.push([T('rbTempo')(tk.n)+(tk.ue?T('rbTempoE')(tk.ue):''),tk.pts]); } // темп иннинга — в конце полуиннинга
      if(x.pk===pid) L.push([T('rbPK'),W.PK]);
      if(x.pbb===pid) L.push([T('rbPBB'),W.PBB]);
      if(L.length) out.push({x,L,d:L.reduce((s,[,v])=>s+v,0)});
    }
    const posB=(of?W.OFPOS:0)+(pos==='C'?W.CPOS:0);
    return {out,posB};
  }
  const sg=v=>{ const r=Math.round(v*100)/100; return `<span class="pts ${r>0?'pos':r<0?'neg':''}">${r>0?'+':r<0?'−':'±'}${Math.abs(r).toFixed(2)}</span>`; };
  function spark(vals){
    const w=560,h=70,p=6,mn=Math.min(...vals)-.25,mx=Math.max(...vals)+.25;
    const X=i=>p+i*(w-2*p)/Math.max(1,vals.length-1), Y=v=>h-p-(v-mn)/(mx-mn)*(h-2*p);
    const pts=vals.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
    return `<svg class="rb-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="${w}" y1="${Y(BASE)}" y2="${Y(BASE)}" class="rb-base"/><polyline points="${pts}" class="rb-line"/>${vals.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="2.6" class="rb-dot"/>`).join('')}</svg>`;
  }
  window.rbOpen=function(gid,pid){
    const g=S.games.find(x=>x.id===gid), p=S.players[pid]; if(!g||!p) return;
    const b=g.box.find(x=>x.player===pid); if(!b) return;
    const yt=g.video?ytId(g.video):null, R=T('pbR'), nm=id=>{const q=S.players[id]; return q?esc(pname(q)):esc(id);};
    let body='';
    if(!g.plays||!g.plays.length){ body=`<div class="empty">${T('rbNoPlays')}</div>`; }
    else{
      const {out,posB}=items(g,pid,b); let cur=BASE; const vals=[BASE];
      let rows=`<div class="rb-row rb-start"><span class="rb-ep">${T('rbStart')}</span><span class="rb-d"></span><span class="rb-cur">${BASE.toFixed(2)}</span></div>`;
      if(posB){ cur+=posB; vals.push(cur); rows+=`<div class="rb-row"><span class="rb-ep">${T('rbPos')} · ${esc(b.pos)}</span><span class="rb-d">${sg(posB)}</span><span class="rb-cur">${cur.toFixed(2)}</span></div>`; }
      let lastInn='';
      for(const {x,L,d} of out){
        cur+=d; vals.push(cur);
        const inn=`${x.i}${x.h==='T'?'▲':'▼'}`;
        if(inn!==lastInn){ rows+=`<div class="rb-inn">${x.i} ${T('pbInn')} · ${x.h==='T'?T('pbTop'):T('pbBot')}</div>`; lastInn=inn; }
        const who=x.b===pid?'':`<span class="muted">${nm(x.b)} — ${R[x.r]||x.r} · </span>`;
        const play=yt&&x.t!=null?`<a class="hl pb-play" href="${ytAt(g.video,x.t)}" target="_blank" rel="noopener" data-yt="${yt}" data-t="${x.t}" data-clip="${window.clipUrl?clipUrl(g,x.n):''}" data-lbl="${inn} · ${nm(x.b)} — ${R[x.r]||x.r}">▶ ${fmtT(x.t)}</a>`:'<span class="pb-play rb-noplay">—</span>';
        rows+=`<div class="rb-row">${play}<span class="rb-ep">${who}${L.map(([n,v])=>`${esc(n)} <i>${sg(v)}</i>`).join(' · ')}</span><span class="rb-d">${sg(d)}</span><span class="rb-cur">${cur.toFixed(2)}</span></div>`;
      }
      const fin=b.rating, clamp=Math.abs(Math.min(10,Math.max(3,cur))-cur)>0.001;
      rows+=`<div class="rb-row rb-end"><span class="rb-ep">${T('rbTotal')}${clamp?` <span class="muted">(${T('rbClamp')})</span>`:''}</span><span class="rb-d">${sg(cur-BASE)}</span><span class="rb-cur">${rt(fin)}</span></div>`;
      const cx=window.CL&&CL.ctx?CL.ctx().C:null, locked=cx&&cx.ok&&!cx.user;  // гостю — первые 3 эпизода, остальное под «замком» (16.11.2026)
      if(locked){
        const tmp=document.createElement('div'); tmp.innerHTML=rows; const all=[...tmp.children]; let shown=0, cut=all.length;
        for(let k=0;k<all.length;k++){ if(all[k].classList.contains('rb-inn')||(all[k].classList.contains('rb-row')&&all[k].querySelector('.pb-play'))){ cut=k; break; } }  // гостю эпизоды не показываем (16.11.2026)
        const vis=all.slice(0,cut).map(e=>e.outerHTML).join(''), rest=all.slice(cut,cut+4).map(e=>e.outerHTML).join('');
        body=`<div class="rb-list hls">${vis}</div>${cut<all.length?`<div class="rb-lock"><div class="rb-blur" aria-hidden="true">${rest}</div><div class="rb-lock-c"><b>🔒 ${T('rbLock')}</b><span>${T('rbLockTxt')}</span><button class="btn pri" onclick="document.querySelector('.rb-m').remove();CL.auth('login')">${T('rbLockBtn')}</button></div></div>`:''}`;
      } else
      body=`${spark(vals)}<div class="rb-list hls">${rows}</div><div class="rb-hint muted">${T('rbHint')}</div>`;
    }
    const tm=g.teams[b.team];
    const m=document.createElement('div'); m.className='rb-m';
    m.innerHTML=`<div class="rb-box" role="dialog" aria-label="${T('rbTitle')}"><div class="rb-top"><div class="rb-who">${av(p)}<div><b>${esc(pname(p))}</b><div class="muted">${T('rbTitle')} · ${fmtDate(g.date)} · <span style="color:${tm.color}">${esc(tm.name)}</span> ${g.score.A}:${g.score.B}</div></div></div><button class="hlp-x rb-x" aria-label="×">×</button></div>${body}</div>`;
    const close=()=>{ m.remove(); document.removeEventListener('keydown',key,true); };
    const key=e=>{ if(e.key==='Escape'&&!document.querySelector('.hlp')) close(); };
    m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('.rb-x')) close(); });
    document.addEventListener('keydown',key,true); document.body.appendChild(m);
  };
})();
;
/* ==== trend.js ==== */
/* Стрелки тренда в таблице рейтинга (04.12.2026).
   Над аватаром игрока: ▲ / ▲▲ зелёные — средний рейтинг вырос после последней игры (немного / заметно),
   ▼ / ▼▼ красные — упал, = серый — почти не изменился (|Δ| < 0.05). Нажатие — отчёт: было → стало, рейтинг в этой игре против его прежнего среднего,
   нападение и защита, строка статистики и кнопка «Подробный разбор игры» (rbOpen).
   Считается по последней игре периода, если игрок в ней играл и у него была хотя бы одна игра до неё. */
(function(){
  const SMALL=0.05, BIG=0.25;   // |Δ| < 0.05 — без стрелки; 0.05–0.25 — одна; ≥ 0.25 — две
  const L={
    ru:{trUp:'Рейтинг вырос',trDown:'Рейтинг снизился',trWas:'было',trNow:'стало',trGame:d=>`Игра ${d}`,trThis:'рейтинг в игре',trAvgBefore:'среднее до игры',
      trWhyUp:(r,a)=>`В прошлой игре рейтинг <b>${r}</b> — выше вашего прежнего среднего <b>${a}</b>, поэтому средний рейтинг вырос.`,
      trWhyDown:(r,a)=>`В прошлой игре рейтинг <b>${r}</b> — ниже вашего прежнего среднего <b>${a}</b>, поэтому средний рейтинг снизился.`,
      trOff:'Нападение',trDef:'Защита',trVs:a=>`обычно ${a}`,trBetter:'лучше обычного',trWorse:'хуже обычного',trSame:'как обычно',trWin:'Победа',trLoss:'Поражение',trDraw:'Ничья',
      trMore:'Подробный разбор игры',trSame0:'Рейтинг почти не изменился',trWhySame:(r,a)=>`В прошлой игре рейтинг <b>${r}</b> — почти как ваше прежнее среднее <b>${a}</b>, поэтому средний рейтинг остался прежним.`,trTip:'Изменение рейтинга после последней игры — нажмите, чтобы увидеть причины'},
    az:{trUp:'Reytinq artdı',trDown:'Reytinq düşdü',trWas:'idi',trNow:'oldu',trGame:d=>`Oyun ${d}`,trThis:'oyunda reytinq',trAvgBefore:'oyundan əvvəl orta',
      trWhyUp:(r,a)=>`Son oyunda reytinq <b>${r}</b> — əvvəlki ortanızdan <b>${a}</b> yüksəkdir, ona görə orta reytinq artdı.`,
      trWhyDown:(r,a)=>`Son oyunda reytinq <b>${r}</b> — əvvəlki ortanızdan <b>${a}</b> aşağıdır, ona görə orta reytinq düşdü.`,
      trOff:'Hücum',trDef:'Müdafiə',trVs:a=>`adətən ${a}`,trBetter:'adətdən yaxşı',trWorse:'adətdən zəif',trSame:'adət üzrə',trWin:'Qələbə',trLoss:'Məğlubiyyət',trDraw:'Heç-heçə',
      trMore:'Oyunun ətraflı təhlili',trSame0:'Reytinq demək olar ki, dəyişmədi',trWhySame:(r,a)=>`Son oyunda reytinq <b>${r}</b> — əvvəlki ortanıza <b>${a}</b> yaxındır, ona görə orta reytinq dəyişmədi.`,trTip:'Son oyundan sonra reytinqin dəyişməsi — səbəbləri görmək üçün basın'},
    en:{trUp:'Rating went up',trDown:'Rating went down',trWas:'was',trNow:'now',trGame:d=>`Game ${d}`,trThis:'game rating',trAvgBefore:'average before',
      trWhyUp:(r,a)=>`In the last game the rating was <b>${r}</b> — above the previous average <b>${a}</b>, so the average went up.`,
      trWhyDown:(r,a)=>`In the last game the rating was <b>${r}</b> — below the previous average <b>${a}</b>, so the average went down.`,
      trOff:'Offense',trDef:'Defense',trVs:a=>`usually ${a}`,trBetter:'better than usual',trWorse:'worse than usual',trSame:'as usual',trWin:'Win',trLoss:'Loss',trDraw:'Draw',
      trMore:'Full game breakdown',trSame0:'Rating barely changed',trWhySame:(r,a)=>`In the last game the rating was <b>${r}</b> — close to the previous average <b>${a}</b>, so the average stayed the same.`,trTip:'Rating change after the last game — tap to see why'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const f2=v=>(Math.round(v*100)/100).toFixed(2), sg=v=>(v>0?'+':v<0?'−':'±')+f2(Math.abs(v));
  function info(p){
    if(!p||!p.log||p.log.length<2||!p.t||p.t.RAT==null) return null;
    const games=S.games.filter(g=>g.box&&inPer(g)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0), last=games[games.length-1];
    const cur=p.log.find(x=>x.game===last); if(!cur) return null;
    const prev=p.log.filter(x=>x.game!==last); if(!prev.length) return null;
    const avg=k=>prev.reduce((s,x)=>s+x.b[k],0)/prev.length;
    const before=Math.round(avg('rating')*100)/100, d=Math.round((p.t.RAT-before)*100)/100;
    return {g:last,b:cur.b,before,now:p.t.RAT,d,offAvg:avg('rOff'),defAvg:avg('rDef'),lvl:Math.abs(d)<SMALL?0:Math.abs(d)<BIG?1:2};
  }
  window.trendBadge=function(p){
    const x=info(p); if(!x) return '';
    const k=!x.lvl?'eq':x.d>0?'up':'dn', ch=k==='eq'?'=':(k==='up'?'▲':'▼').repeat(x.lvl);
    return `<button type="button" class="tr-b ${k} l${x.lvl}" title="${T('trTip')}" aria-label="${T(k==='eq'?'trSame0':k==='up'?'trUp':'trDown')} ${sg(x.d)}" onclick="event.stopPropagation();trendOpen('${p.id}')">${ch}</button>`;
  };
  window.trendOpen=function(pid){
    const p=S.players[pid], x=info(p); if(!x) return;
    const up=x.d>0, k=!x.lvl?'eq':up?'up':'dn', g=x.g, b=x.b, res=g.winner?(g.winner===b.team?T('trWin'):T('trLoss')):T('trDraw');
    const part=(k,v,a)=>{ const dd=v-a, cls=dd>0.05?'up':dd<-0.05?'dn':'eq'; return `<div class="tr-part ${cls}"><span>${T(k)}</span><b>${v>=0?'+':''}${f2(v)}</b><small>${T('trVs')((a>=0?'+':'')+f2(a))} · ${T(cls==='up'?'trBetter':cls==='dn'?'trWorse':'trSame')}</small></div>`; };
    const date=fmtDate(g.date,{day:'numeric',month:'long'});
    const body=`<div class="tr-rep">
      <div class="tr-head ${k}"><span>${T(k==='eq'?'trSame0':up?'trUp':'trDown')}</span><b>${f2(x.before)} → ${f2(x.now)}</b><i>${sg(x.d)}</i></div>
      <p class="tr-why">${T(k==='eq'?'trWhySame':up?'trWhyUp':'trWhyDown')(f2(b.rating),f2(x.before))}</p>
      <div class="tr-game"><b>${T('trGame')(date)}</b> · ${res} · ${statLine(b)||'—'}</div>
      <div class="tr-parts">${part('trOff',b.rOff,x.offAvg)}${part('trDef',b.rDef,x.defAvg)}</div>
      ${window.rbOpen?`<button class="btn pri big" onclick="${window.CL&&CL.ctx?'CL.ctx().closeModal();':''}rbOpen('${g.id}','${pid}')">${T('trMore')}</button>`:''}</div>`;
    if(window.CL&&CL.ctx){ const c=CL.ctx(); c.openModal(c.sheetHead(pname(p))+body); }
  };
})();
;
/* ==== compare.js ==== */
/* Сравнение игроков и советы «Что улучшить» (03.12.2026).
   1) Страница #compare-<id>~<id>: выбор двух игроков вручную, разделы-переключатели
      (по умолчанию включён только «Итог»; выбор запоминается в браузере).
   2) Профиль игрока: кнопка «Сравнить» и блок «Что улучшить» — 2–3 самых слабых места
      против топ-5 рейтинга, с цифрами в очках за игру.
   Очки по категориям считаются теми же весами W, что и рейтинг: сумма категорий = нападение + защита. */
(function(){
  const L3={
    ru:{navCompare:'Сравнение',cmpAddMore:'Добавить игрока',cmpHint2:n=>`до ${n} игроков · лучшее значение выделено`,cmpLeader:'лучший рейтинг в сравнении',cmpBehind:'Отставание остальных и где больше всего теряют (очки за игру):',cmpTitle:'Сравнение игроков',cmpHint:'выберите двух игроков и что сравнить',cmpPick:'Выберите игрока',cmpSwap:'Поменять местами',
      cmpSecSum:'Итог',cmpSecCat:'Откуда очки',cmpSecStat:'Статистика',cmpSecChart:'По играм',cmpEmpty:'Выберите двух игроков, чтобы сравнить.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: разница ${d} за игру.`,cmpEq:'без заметной разницы',cmpWhy:'Больше всего разница здесь:',cmpPerGame:'очков за игру',
      cmpCat:'Категория',cmpStat:'Показатель',cmpBtn:'Сравнить',cmpGames:'игр',cmpNoGames:'нет игр за период',
      cHits:'Хиты',cOnb:'На базе без хита (BB, ROE, SAC)',cRuns:'Раны и RBI',cOuts:'Ауты на бите, FC, страйк-ауты, ошибки бегуна',cPlays:'Розыгрыши в защите',cErr:'Ошибки в защите',cBonus:'Бонус за позицию',cPitch:'Подача',
      sPlaysG:'Розыгрышей за игру',sErrG:'Ошибок за игру',sRel:'Надёжность в защите',sRat:'Рейтинг',
      impTitle:'Что улучшить',impHint:'сравнение с топ-5 рейтинга, очки за игру',impNone:'Ни в одной категории не отстаёт от лучших заметно — так держать.',impTop:'Игрок в топ-5 — сравнение с остальными из топ-5.',
      impYou:'у него',impBest:'у лучших',impStrong:'Сильная сторона',impCmp:'Сравнить с лидером',
      tip:{hits:'Больше чистых хитов и экстра-баз: дабл стоит как два сингла, HR — как четыре.',onb:'Терпение на бите: не бить по неудобной подаче, чаще выходить на базу.',
        runs:'Активнее бегать с базы на базу и бить в поле, когда на базах есть бегуны.',outs:'Меньше лёгких флаев и слабых ударов: бить по линии и в промежутки между защитниками.',
        err:'Чище в защите: одна ошибка отнимает около полутора удачных розыгрышей своей позиции.'}},
    az:{navCompare:'Müqayisə',cmpAddMore:'Oyunçu əlavə et',cmpHint2:n=>`${n} oyunçuya qədər · ən yaxşı dəyər seçilib`,cmpLeader:'müqayisədə ən yüksək reytinq',cmpBehind:'Digərlərinin geriliyi və ən çox harada itirirlər (oyun başına xal):',cmpTitle:'Oyunçuların müqayisəsi',cmpHint:'iki oyunçu və nəyi müqayisə edəcəyinizi seçin',cmpPick:'Oyunçu seçin',cmpSwap:'Yerlərini dəyiş',
      cmpSecSum:'Nəticə',cmpSecCat:'Xallar haradan',cmpSecStat:'Statistika',cmpSecChart:'Oyunlar üzrə',cmpEmpty:'Müqayisə üçün iki oyunçu seçin.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: fərq oyun başına ${d}.`,cmpEq:'nəzərəçarpan fərq yoxdur',cmpWhy:'Ən böyük fərq buradadır:',cmpPerGame:'xal oyun başına',
      cmpCat:'Kateqoriya',cmpStat:'Göstərici',cmpBtn:'Müqayisə et',cmpGames:'oyun',cmpNoGames:'dövr üzrə oyun yoxdur',
      cHits:'Hitlər',cOnb:'Hitsiz bazaya (BB, ROE, SAC)',cRuns:'Ranlar və RBI',cOuts:'Vuruşda autlar, FC, strayk-autlar, qaçış səhvləri',cPlays:'Müdafiədə oyunlar',cErr:'Müdafiə səhvləri',cBonus:'Mövqe bonusu',cPitch:'Atış',
      sPlaysG:'Oyun başına oyunlar',sErrG:'Oyun başına səhv',sRel:'Müdafiədə etibarlılıq',sRat:'Reytinq',
      impTitle:'Nəyi yaxşılaşdırmalı',impHint:'top-5 reytinqlə müqayisə, oyun başına xal',impNone:'Heç bir kateqoriyada liderlərdən nəzərəçarpacaq geri qalmır — belə davam.',impTop:'Oyunçu top-5-dədir — top-5-in qalanları ilə müqayisə.',
      impYou:'onda',impBest:'liderlərdə',impStrong:'Güclü tərəf',impCmp:'Liderlə müqayisə et',
      tip:{hits:'Daha çox təmiz hit və əlavə baza: dabl iki sinql, HR dörd sinql dəyərindədir.',onb:'Vuruşda səbir: narahat atışa vurmamaq, bazaya daha tez-tez çıxmaq.',
        runs:'Bazadan bazaya daha fəal qaçmaq, bazalarda qaçışçı olanda sahəyə vurmaq.',outs:'Daha az asan flay və zəif vuruş: xətt üzrə və müdafiəçilər arasına vurmaq.',
        err:'Müdafiədə təmiz oyun: bir səhv öz mövqeyinin təxminən bir yarım uğurlu oyununu aparır.'}},
    en:{navCompare:'Compare',cmpAddMore:'Add a player',cmpHint2:n=>`up to ${n} players · best value highlighted`,cmpLeader:'top rating in this comparison',cmpBehind:'How far the others trail and where they lose most (points per game):',cmpTitle:'Compare players',cmpHint:'pick two players and what to compare',cmpPick:'Pick a player',cmpSwap:'Swap',
      cmpSecSum:'Summary',cmpSecCat:'Where points come from',cmpSecStat:'Stats',cmpSecChart:'By game',cmpEmpty:'Pick two players to compare.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: a gap of ${d} per game.`,cmpEq:'no notable gap',cmpWhy:'The biggest gaps are here:',cmpPerGame:'points per game',
      cmpCat:'Category',cmpStat:'Stat',cmpBtn:'Compare',cmpGames:'games',cmpNoGames:'no games this period',
      cHits:'Hits',cOnb:'On base without a hit (BB, ROE, SAC)',cRuns:'Runs and RBI',cOuts:'Outs at bat, FC, strikeouts, baserunning errors',cPlays:'Defensive plays',cErr:'Fielding errors',cBonus:'Position bonus',cPitch:'Pitching',
      sPlaysG:'Plays per game',sErrG:'Errors per game',sRel:'Fielding reliability',sRat:'Rating',
      impTitle:'What to improve',impHint:'compared with the top 5, points per game',impNone:'Not noticeably behind the best in any category — keep it up.',impTop:'Player is in the top 5 — compared with the rest of the top 5.',
      impYou:'his',impBest:'top 5',impStrong:'Strength',impCmp:'Compare with the leader',
      tip:{hits:'More clean hits and extra bases: a double is worth two singles, a HR four.',onb:'Patience at the plate: skip awkward pitches, get on base more often.',
        runs:'Run the bases more aggressively and put the ball in play with runners on.',outs:'Fewer easy flies and weak contact: hit line drives and into the gaps.',
        err:'Cleaner defense: one error costs about one and a half good plays at your position.'}}
  };
  for(const l in L3) Object.assign(I18N[l],L3[l]);
  const TT=k=>T(k), tip=k=>(I18N[LANG].tip||I18N.ru.tip)[k];
  const P0=b=>String(b.pos||'').split(/[\/,\s]/)[0];

  // очки по категориям для одной игры — те же формулы, что в ratingParts()
  function cats(b){
    const roe=b.ROE||0, fc=b.FC||0, outs=Math.max(0,b.AB-b.H-b.K-roe-fc), pos=P0(b), of=OF_POS.has(pos);
    const fpo=b.FPO||0,kpo=b.KPO||0,rpo=Math.max(0,(b.PO||0)-fpo-kpo);
    return {
      hits:W['1B']*b['1B']+W['2B']*b['2B']+W['3B']*b['3B']+W.HR*b.HR,
      onb:W.BB*b.BB+W.ROE*roe+W.SAC*(b.SAC||0),
      runs:W.R*b.R+W.RBI*b.RBI,
      outs:W.OUT*outs+W.FC*fc+W.K*b.K+W.BRE*(b.BRE||0),
      plays:(of?W.OFPO*(fpo-(b.OFF2||0)-(b.OFF3||0))+W.OFF2*(b.OFF2||0)+W.OFF3*(b.OFF3||0):W.FPO*fpo)+W.RPO*Math.max(0,rpo-(b.HPO||0))+W.HPO*(b.HPO||0)
        +(of?W.OFA:W.A)*Math.max(0,(b.A||0)-(b.RA||0)-(b.HA||0))+W.RA*(b.RA||0)+W.HA*(b.HA||0),
      err:-errUnit(b.pos)*(((b.E||0)-(b.E2||0)-(b.E3||0))+1.25*(b.E2||0)+1.5*(b.E3||0)),
      bonus:(of?W.OFPOS:0)+(pos==='C'?W.CPOS:0),
      pitch:W.PFO*(b.PFO||0)+W.PGO*(b.PGO||0)+(b.PTE||0)+W.PK*(b.PK||0)+W.PBB*(b.PBB||0)
    };
  }
  const CATS=[['hits','cHits'],['onb','cOnb'],['runs','cRuns'],['outs','cOuts'],['plays','cPlays'],['err','cErr'],['bonus','cBonus'],['pitch','cPitch']];
  // средние за игру по периоду (p.log)
  function prof(p){
    const L=p.log||[], n=L.length, s={}; CATS.forEach(([k])=>s[k]=0);
    let pl=0,E=0; for(const {b} of L){ const c=cats(b); for(const k in c) s[k]+=c[k]; pl+=(b.FPO||0)+(b.A||0)+Math.max(0,(b.PO||0)-(b.FPO||0)-(b.KPO||0)); E+=b.E||0; }
    const a={}; for(const k in s) a[k]=n?s[k]/n:0;
    return {n,avg:a,plays:n?pl/n:0,errs:n?E/n:0,rel:pl+E?pl/(pl+E):null};
  }
  const sg=v=>(v>0.004?'+':v<-0.004?'−':'')+Math.abs(v).toFixed(2);
  const nm=p=>pname(p);
  const players=()=>Object.values(S.players).filter(p=>(p.log||[]).length).sort((a,b)=>nm(a).localeCompare(nm(b)));

  // ---------- страница сравнения (2–5 игроков, все разделы сразу) ----------
  const MAXP=5, PAL=['#2f80ed','#e8912d','#2fae66','#8b5cf6','#d9534f'];
  const cur=()=>{ const h=(location.hash||'').slice(1); return h.startsWith('compare-')?h.slice(8):''; };
  const ids=()=>[...new Set(cur().split('~').filter(id=>id&&S.players[id]))].slice(0,MAXP);
  const go=v=>{ location.hash='#compare-'+v.join('~'); };
  window.cmpAdd=id=>{ if(!id) return; const v=ids(); if(!v.includes(id)&&v.length<MAXP) v.push(id); go(v); };
  window.cmpDel=id=>go(ids().filter(x=>x!==id));
  const best=(vals,hi=true)=>{ const f=vals.filter(v=>v!=null&&isFinite(v)); if(f.length<2) return null; const m=hi?Math.max(...f):Math.min(...f); return f.filter(v=>v===m).length===f.length?null:m; };
  const dot=i=>`<i class="cm-dot" style="background:${PAL[i]}"></i>`;

  function comparePage(){
    const v=ids(), Ps=v.map(id=>S.players[id]), ps=players().filter(p=>!v.includes(p.id));
    const rk=Ps.map(p=>p.t.RAT??-1), top=Math.max(...rk);
    const tile=(p,i)=>`<div class="cm-tile${Ps.length>1&&p.t.RAT===top?' lead':''}" style="--pc:${PAL[i]}"><a href="#player-${p.id}" class="cm-who">${av(p)}<span><b>${nm(p)}</b><small>#${p.number} · ${(p.log||[]).length} ${TT('cmpGames')}</small></span></a>
      ${rt(p.t.RAT==null?null:Math.round(p.t.RAT*100)/100,'lg')}<button type="button" class="cm-x" onclick="cmpDel('${p.id}')" aria-label="✕">✕</button></div>`;
    const add=v.length<MAXP?`<label class="cm-tile cm-add"><span class="cm-plus">+</span><select onchange="cmpAdd(this.value)"><option value="">${v.length?TT('cmpAddMore'):TT('cmpPick')}</option>${ps.map(p=>`<option value="${p.id}">${nm(p)} · #${p.number}</option>`).join('')}</select></label>`:'';
    let h=periodTabs()+`<div class="cm"><div class="cm-head"><h2>${TT('cmpTitle')}</h2><span>${TT('cmpHint2')(MAXP)}</span></div>
      <div class="cm-tiles">${Ps.map(tile).join('')}${add}</div>`;
    const P=Ps.map(prof);
    if(Ps.length<2||P.some(x=>!x.n)){ app().innerHTML=h+`<div class="cm-card cm-empty">${Ps.length<2?TT('cmpEmpty'):TT('cmpNoGames')}</div></div>`; return; }
    const th=`<tr><th class="l"></th>${Ps.map((p,i)=>`<th><span class="cm-nm">${dot(i)}${nm(p)}</span></th>`).join('')}</tr>`;
    const row=(label,vals,fmt,hi=true,cls='',nob=false)=>{ const b=nob?null:best(vals,hi); return `<tr class="${cls}"><td class="l">${label}</td>${vals.map(x=>`<td class="${b!=null&&x===b?'win':''}">${fmt(x)}</td>`).join('')}</tr>`; };
    const card=(t,hint,body)=>`<section class="cm-card"><div class="cm-ct"><h3>${t}</h3>${hint?`<span>${hint}</span>`:''}</div>${body}</section>`;
    // 1. статистика
    const f3=x=>avg3(x), pct=x=>x==null?'–':Math.round(x*100)+'%', T_=Ps.map(p=>p.t);
    const stat=`<div class="cm-tw"><table class="cm-t"><thead>${th}</thead><tbody>
      ${row('AVG',T_.map(t=>t.AVG),f3)}${row('OBP',T_.map(t=>t.OBP),f3)}${row('SLG',T_.map(t=>t.SLG),f3)}${row('OPS',T_.map(t=>t.OPS),f3)}
      ${row('HR',T_.map(t=>t.HR),x=>x)}${row('RBI',T_.map(t=>t.RBI),x=>x)}${row(T('R'),T_.map(t=>t.R),x=>x)}
      ${row(TT('sPlaysG'),P.map(x=>x.plays),x=>x.toFixed(1),true,'sep')}${row(TT('sErrG'),P.map(x=>x.errs),x=>x.toFixed(2),false)}${row(TT('sRel'),P.map(x=>x.rel),pct)}</tbody></table></div>`;
    h+=card(TT('cmpSecStat'),'',stat);
    // 2. откуда очки
    const used=CATS.filter(([k])=>P.some(x=>Math.abs(x.avg[k])>0.004));
    const cat=`<div class="cm-tw"><table class="cm-t"><thead>${th}</thead><tbody>
      ${used.map(([k,t])=>row(TT(t),P.map(x=>x.avg[k]),sg,true,'',k==='bonus'||k==='pitch')).join('')}
      ${row(`<b>${TT('sRat')}</b>`,Ps.map(p=>p.t.RAT),x=>x==null?'–':`<b>${x.toFixed(2)}</b>`,true,'tot')}</tbody></table></div>`;
    h+=card(TT('cmpSecCat'),TT('cmpPerGame'),cat);
    // 3. по играм
    const gid=[...new Set(Ps.flatMap(p=>p.log.map(x=>x.game.id)))].sort(), n=gid.length, mob=innerWidth<700, W0=mob?420:760,H0=mob?280:240,pl=30,pr=34, x=i=>n<2?W0/2:pl+i*(W0-pl-pr)/(n-1), y=r=>H0-30-((r-3)/7)*(H0-48);
    let sv=`<svg viewBox="0 0 ${W0} ${H0}" class="cm-svg" role="img" aria-label="${TT('cmpSecChart')}">`;
    for(const g of [4,6,8,10]) sv+=`<line x1="${pl}" x2="${W0-pr}" y1="${y(g)}" y2="${y(g)}" class="cm-grid"/><text x="${pl-8}" y="${y(g)+4}" class="cm-ax" text-anchor="end">${g}</text>`;
    gid.forEach((g,i)=>{ const gm=S.games.find(z=>z.id===g); sv+=`<text x="${x(i)}" y="${H0-8}" class="cm-ax" text-anchor="middle">${fmtDate(gm.date,{day:'numeric',month:'short'})}</text>`; });
    Ps.forEach((p,k)=>{ const pts=gid.map((g,i)=>{const e=p.log.find(z=>z.game.id===g);return e?[x(i),y(e.b.rating),e.b.rating]:null}).filter(Boolean);
      sv+=`<polyline fill="none" stroke="${PAL[k]}" stroke-width="2.5" stroke-linejoin="round" points="${pts.map(q=>q[0]+','+q[1]).join(' ')}"/>`+pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="${PAL[k]}"><title>${nm(p)}: ${q[2].toFixed(2)}</title></circle>`).join('')+(Ps.length<=2?pts.map(q=>`<text x="${q[0]}" y="${q[1]-9}" class="cm-lb" text-anchor="middle" fill="${PAL[k]}">${q[2].toFixed(2)}</text>`).join(''):''); });
    sv+='</svg>';
    h+=card(TT('cmpSecChart'),'',`<div class="cm-leg">${Ps.map((p,i)=>`<span>${dot(i)}${nm(p)}</span>`).join('')}</div>`+sv);
    // 4. итог: каждый против лидера сравнения
    const L0=Ps.reduce((a,p,i)=>(p.t.RAT??-1)>(Ps[a].t.RAT??-1)?i:a,0), LP=P[L0];
    const lines=Ps.map((p,i)=>{ if(i===L0) return ''; const d=(Ps[L0].t.RAT??0)-(p.t.RAT??0);
      const gaps=CATS.filter(([k])=>k!=='bonus'&&k!=='pitch').map(([k,t])=>({t,d:P[i].avg[k]-LP.avg[k]})).filter(g=>g.d<=-0.05).sort((a,b)=>a.d-b.d).slice(0,3);
      return `<li>${dot(i)}<div><b>${nm(p)}</b> <span class="neg">−${d.toFixed(2)}</span><div class="cm-gaps">${gaps.map(g=>`${TT(g.t)} <span class="neg">${sg(g.d)}</span>`).join(' · ')||TT('cmpEq')}</div></div></li>`; }).join('');
    h+=card(TT('cmpSecSum'),'',`<p class="cm-lead">${dot(L0)}<b>${nm(Ps[L0])}</b> — ${TT('cmpLeader')} (${(Ps[L0].t.RAT??0).toFixed(2)}). ${TT('cmpBehind')}</p><ul class="cm-sum">${lines}</ul>`);
    app().innerHTML=h+'</div>';
  }
  window.comparePage=comparePage;
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).compare=comparePage;

  // ---------- «Что улучшить» в профиле ----------
  function improve(p){
    if(!(p.log||[]).length) return '';
    const me=prof(p);
    let pool=Object.values(S.players).filter(q=>q.t&&q.t.qual&&q.t.RAT!=null).sort((a,b)=>b.t.RAT-a.t.RAT);
    const inTop=pool.slice(0,5).some(q=>q.id===p.id);
    pool=pool.filter(q=>q.id!==p.id).slice(0,5); if(!pool.length) return '';
    const best={}; for(const k of ['hits','onb','runs','outs','err']) best[k]=pool.reduce((s,q)=>s+prof(q).avg[k],0)/pool.length;
    const names={hits:'cHits',onb:'cOnb',runs:'cRuns',outs:'cOuts',err:'cErr'};
    const gaps=Object.keys(best).map(k=>({k,me:me.avg[k],best:best[k],d:best[k]-me.avg[k]}));
    const weak=gaps.filter(g=>g.d>=0.1).sort((a,b)=>b.d-a.d).slice(0,3);
    const strong=gaps.filter(g=>g.d<=-0.1).sort((a,b)=>a.d-b.d)[0];
    const leader=Object.values(S.players).filter(q=>q.t&&q.t.qual&&q.t.RAT!=null&&q.id!==p.id).sort((a,b)=>b.t.RAT-a.t.RAT)[0];
    let h=`<div class="section-title"><h2 data-ic="target">${TT('impTitle')}</h2><span class="hint">${TT('impHint')}</span></div><div class="card imp">`;
    if(inTop) h+=`<p class="muted small">${TT('impTop')}</p>`;
    h+=weak.length?`<ol class="imp-l">${weak.map(g=>`<li><b>${TT(names[g.k])}</b> <span class="neg">${sg(-g.d)}</span><div class="muted small">${TT('impYou')} ${sg(g.me)} · ${TT('impBest')} ${sg(g.best)}</div><div>${tip(g.k)}</div></li>`).join('')}</ol>`:`<p class="imp-ok">${TT('impNone')}</p>`;
    if(strong) h+=`<p class="imp-s"><span class="ic" aria-hidden="true">💪</span><span><b>${TT('impStrong')}:</b> ${TT(names[strong.k])} — ${TT('impYou')} ${sg(strong.me)}, ${TT('impBest')} ${sg(strong.best)}</span></p>`;
    if(leader) h+=`<div class="btns"><a class="btn" href="#compare-${p.id}~${leader.id}">⇄ ${TT('impCmp')}</a></div>`;
    return h+'</div>';
  }
  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''};
    const btn=`<div class="btns pextra"><a class="btn" href="#compare-${p.id}">⇄ ${TT('cmpBtn')}</a></div>`;
    let imp=''; try{ imp=improve(p); }catch(e){ console.warn('[compare]',e); }
    const top=/<\/div>\s*$/.test(r.top)?r.top.replace(/<\/div>\s*$/,`<a class="btn" href="#compare-${p.id}">⇄ ${TT('cmpBtn')}</a></div>`):r.top+btn;
    return {top, bottom:imp+r.bottom}; };

  const st=document.createElement('style'); st.textContent=`
  .cm{--pad:16px}.cm-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:4px 0 12px}.cm-head h2{font-size:22px;font-weight:800;font-style:italic;letter-spacing:.5px;margin:0}.cm-head span{color:var(--muted);font-size:13px}
  .cm-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-bottom:14px}
  .cm-tile{position:relative;min-width:0;display:flex;align-items:center;gap:10px;padding:10px 34px 10px 12px;background:var(--panel);border:1px solid var(--line);border-left:4px solid var(--pc,var(--line));border-radius:var(--radius);min-height:68px}
  .cm-tile.lead{box-shadow:0 0 0 2px var(--pc) inset}.cm-who{display:flex;align-items:center;gap:10px;flex:1;min-width:0;color:inherit;text-decoration:none}.cm-who>span:not(.av){display:flex;flex-direction:column;min-width:0}.cm-who b{line-height:1.2;overflow-wrap:anywhere}.cm-who small{color:var(--muted);font-size:12px}
  .cm-who .av{flex:0 0 auto}.cm-tile .rt.lg{flex:0 0 auto;min-width:58px;height:38px;font-size:19px}.cm-x{position:absolute;top:6px;right:6px;width:24px;height:24px;border:0;border-radius:50%;background:transparent;color:var(--muted);cursor:pointer;font-size:12px}.cm-x:hover{background:var(--panel2)}
  .cm-add{border-style:dashed;border-left-width:1px;cursor:pointer;color:var(--muted);padding-right:12px}.cm-plus{font-size:24px;font-weight:300;width:40px;text-align:center}.cm-add select{flex:1;min-width:0;border:0;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:8px 0}
  .cm-card{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:var(--pad);margin-bottom:12px}.cm-ct{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}
  .cm-ct h3{margin:0;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.8px;color:var(--muted)}.cm-ct>span{color:var(--muted);font-size:12px}.cm-empty{text-align:center;color:var(--muted);padding:28px}
  .cm-tw{overflow-x:auto;margin:0 calc(-1*var(--pad))}.cm-t{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;font-size:14px}
  .cm-t th,.cm-t td{padding:8px 10px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}.cm-t th:first-child,.cm-t td:first-child{padding-left:var(--pad)}.cm-t th:last-child,.cm-t td:last-child{padding-right:var(--pad)}
  .cm-t th{font-size:12px;font-weight:700;color:var(--muted);vertical-align:bottom}.cm-t .l{text-align:left;white-space:normal;color:var(--text,inherit)}.cm-t tbody tr:last-child td{border-bottom:0}
  .cm-t td.win{color:var(--r-good);font-weight:800}.cm-t tr.sep td{border-top:2px solid var(--line)}.cm-t tr.tot td{border-top:2px solid var(--line);font-size:15px}
  .cm-nm{display:inline-block;max-width:130px;white-space:normal;word-break:normal;overflow-wrap:normal;hyphens:none;text-align:right;line-height:1.25}.cm-t td:first-child,.cm-t th:first-child{position:sticky;left:0;background:var(--panel);z-index:1}
  .cm-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:middle;flex:0 0 auto}.cm-nm .cm-dot{display:block;margin:0 0 4px auto}
  .cm-svg{width:100%;height:auto;display:block;max-height:320px}.cm-grid{stroke:var(--line)}.cm-ax{fill:var(--muted);font-size:11px}.cm-lb{font-size:11px;font-weight:800}.cm-leg{display:flex;gap:6px 16px;flex-wrap:wrap;font-size:13px;margin-bottom:6px}.cm-leg span{display:inline-flex;align-items:center}
  .cm-lead{margin:0 0 8px;font-size:15px;line-height:1.5}.cm-sum{list-style:none;margin:0;padding:0}.cm-sum li{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line)}.cm-sum li .cm-dot{margin-top:6px}
  .cm-gaps{color:var(--muted);font-size:13px;margin-top:2px;line-height:1.5}.pos{color:var(--r-good)}.neg{color:var(--r-low)}
  @media(max-width:700px){.cm{--pad:12px}.cm-head h2{font-size:20px}.cm-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cm-tile{padding:8px 24px 8px 8px;gap:6px;min-height:58px}.cm-who{gap:0}.cm-who .av{display:none}.cm-who b{font-size:14px}.cm-tile .rt.lg{min-width:48px;height:32px;font-size:16px}.cm-add{padding:8px}.cm-plus{width:24px;font-size:20px}.cm-add select{font-size:13px}.cm-t{font-size:13px}.cm-t th,.cm-t td{padding:7px 6px}.cm-t .l{min-width:118px}.cm-nm{max-width:96px}.cm-add{grid-column:1/-1;min-height:46px}.cm-ax,.cm-lb{font-size:13px}}
  .card.imp{padding:var(--pad,18px 20px);display:flex;flex-direction:column;gap:12px}.card.imp>*{margin:0}
  .card.imp>.muted.small{font-size:12px;letter-spacing:.01em}
  .imp-l{margin:0;padding:0 0 0 20px;display:flex;flex-direction:column;gap:12px}.imp-l li{margin:0;line-height:1.45}.imp-l li::marker{font-weight:800;color:var(--muted)}.imp-l .neg{font-weight:800;margin-left:6px}.imp-l .muted.small{margin:2px 0 4px}
  .imp-ok{font-size:15px;line-height:1.5}
  .imp-s{display:flex;align-items:flex-start;gap:10px;padding:10px 14px;border-radius:12px;background:color-mix(in srgb,var(--r-good,#1E7F4C) 9%,transparent);border:1px solid color-mix(in srgb,var(--r-good,#1E7F4C) 22%,transparent);line-height:1.45}
  .imp-s .ic{font-size:18px;line-height:1.2}
  .card.imp .btns{margin:2px 0 0;display:flex;flex-wrap:wrap;gap:8px}
  @media(max-width:600px){.card.imp{padding:14px 14px}}`;
  document.head.appendChild(st);
})();
;
/* ==== gallery.js ==== */
/* Галерея команды вверху главной (16.11.2026) — вместо ленты новостей MLB.
   Данные — data/gallery.json: items [{type:'photo'|'video', src, thumb, title:{ru,az,en}, date}], файлы в gallery/.
   Карусель как у новостей: стрелки + медленная автопрокрутка (CSS transform). Видео в карточке — без звука,
   крутятся, только пока карточка на экране. Нажатие — просмотр на весь экран (видео со звуком). */
(function(){
  Object.assign(I18N.ru,{bdTitle:n=>`С днём рождения, ${n}!`,bdWish:'Команда Softball Baku поздравляет! Здоровья, удачи и побольше хоум-ранов ⚾',bdToday:'Сегодня день рождения',glTitle:'Галерея',glHint:'фото и видео команды',glClose:'Закрыть',hrKick:'Любительский софтбол · Баку',hrTitle:'Наша команда',hrSub:'Две команды — Bina Warriors и Gilavar Baku — и одна большая семья. Играем в Амирджане, Баку.',hrPl:'игроков',hrGm:'игр',hrRt:'Рейтинг игроков',hrPh:'Фото целиком'});
  Object.assign(I18N.az,{bdTitle:n=>`Ad günün mübarək, ${n}!`,bdWish:'Softball Baku komandası təbrik edir! Cansağlığı, uğurlar və daha çox hom-ran ⚾',bdToday:'Bu gün ad günüdür',glTitle:'Qalereya',glHint:'komandanın foto və videoları',glClose:'Bağla',hrKick:'Həvəskar softbol · Bakı',hrTitle:'Komandamız',hrSub:'İki komanda — Bina Warriors və Gilavar Baku — və bir böyük ailə. Əmircanda, Bakıda oynayırıq.',hrPl:'oyunçu',hrGm:'oyun',hrRt:'Oyunçu reytinqi',hrPh:'Tam foto'});
  Object.assign(I18N.en,{bdTitle:n=>`Happy birthday, ${n}!`,bdWish:'Softball Baku wishes you health, luck and lots of home runs ⚾',bdToday:'Birthday today',glTitle:'Gallery',glHint:'team photos and videos',glClose:'Close',hrKick:'Amateur softball · Baku',hrTitle:'Our team',hrSub:'Two teams — Bina Warriors and Gilavar Baku — and one big family. We play in Əmircan, Baku.',hrPl:'players',hrGm:'games',hrRt:'Player rating',hrPh:'Full photo'});
  const G={items:null};
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ttl=x=>esc((x.title&&(x.title[LANG]||x.title.ru))||'');
  const dt=x=>{ try{ return x.date?fmtDate(x.date):''; }catch(e){ return x.date||''; } };
  function load(){
    if(G.items||G.loading) return; G.loading=true;
    fetch('data/gallery.json?t='+Math.floor(Date.now()/600e3),{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{
      G.items=(d&&Array.isArray(d.items))?d.items.filter(x=>x&&x.src):[]; G.loading=false; draw();
    }).catch(()=>{G.items=[];G.loading=false;});
  }
  const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  // Поздравление с днём рождения (19.11.2026): в players.json поле birthday "ММ-ДД" (без года).
  // В этот день по времени Баку карточка встаёт в галерею сразу после фото «Наша команда».
  function bdays(){
    const today=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Baku'}).slice(5);  // ММ-ДД
    const out=Object.values(S.players||{}).filter(p=>p.birthday===today), have=new Set(out.map(p=>p.id));
    // из аккаунтов (birthdays_on): игроки — с фото из состава; остальные — по имени
    if(G.bd&&G.bd.md===today) for(const r of G.bd.list){ if(r.player_id&&S.players[r.player_id]){ if(!have.has(r.player_id)){ out.push(S.players[r.player_id]); have.add(r.player_id); } }
      else if(r.display_name&&!out.some(x=>x.fan&&x.name===r.display_name)) out.push({fan:true,name:r.display_name,id:''}); }
    return out;
  }
  const CONF='🎉🎂🎈⚾🎊';
  function bdCard(p){
    const nmx=p.fan?esc(p.name):esc(pname(p));
    const ph=p.photo?`<img class="bd-ph" src="${esc(p.photo)}" alt="">`:`<span class="bd-ph bd-num">${p.fan?esc((p.name||'?').trim()[0]||'?').toUpperCase():esc(p.number)}</span>`;
    return `<a class="nw-card gl-card gl-bday" ${p.fan?'':`href="#player-${esc(p.id)}"`}><span class="nw-img gl-img bd-img">
      ${[...Array(14)].map((_,k)=>`<i class="bd-c" style="--x:${(k*37)%100}%;--d:${(k%7)*0.45}s;--r:${(k*53)%360}deg;--h:${(k*47)%360}"></i>`).join('')}
      <span class="bd-ring">${ph}</span><span class="bd-emo">🎂</span></span>
      <span class="nw-body"><span class="bd-kicker">${T('bdToday')}</span><span class="nw-t">${T('bdTitle')(nmx)} 🎉</span><span class="nw-when">${T('bdWish')}</span></span></a>`;
  }
  function fetchBd(){
    const c=window.CL&&CL.ctx?CL.ctx().C:null; if(!c||!c.ok||!c.sb) return false;
    const md=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Baku'}).slice(5);
    if(G.bd&&G.bd.md===md) return true; G.bd={md,list:[]};
    c.sb.rpc('birthdays_on',{p_md:md}).then(r=>{ if(!r.error&&Array.isArray(r.data)&&r.data.length){ G.bd.list=r.data; draw(); } });
    return true;
  }
  window.glBdayRefresh=()=>{ G.bd=null; fetchBd(); };
  // Большое фото команды в самом верху главной (20.11.2026): элемент gallery.json с "hero":true
  const pl=(n,k)=>{ if(LANG==='az') return k==='pl'?'oyunçu':'oyun'; if(LANG==='en') return (k==='pl'?'player':'game')+(n===1?'':'s');
    const f=k==='pl'?['игрок','игрока','игроков']:['игра','игры','игр'], a=n%100, b=n%10;
    return f[a>10&&a<20?2:b===1?0:b>=2&&b<=4?1:2]; };
  window.glToRating=()=>{ const tw=document.querySelector('#app .tablewrap'); if(!tw) return false;
    const t=(tw.previousElementSibling&&tw.previousElementSibling.classList.contains('section-title'))?tw.previousElementSibling:tw;
    let off=8; document.querySelectorAll('.top, header').forEach(h=>{ const cs=getComputedStyle(h); if(cs.position==='sticky'||cs.position==='fixed') off=Math.max(off,h.getBoundingClientRect().bottom+8); });
    scrollTo({top:t.getBoundingClientRect().top+scrollY-off,behavior:'smooth'}); return false; };
  // фото команды — встроено, чтобы рисовать сразу, не дожидаясь gallery.json (страница не «прыгает» при загрузке)
  const HERO={hero:true,type:'photo',src:'gallery/team-2.jpg',webp:['gallery/team-2-800.webp','gallery/team-2-1200.webp'],title:{ru:'Наша команда',az:'Komandamız',en:'Our team'}};
  // ссылки на YouTube и TikTok в углу фото команды (24.11.2026)
  function socPills(){
    const L=S.links||{}, I=window.SOC_ICON||{};
    const a=[['youtube','YouTube'],['tiktok','TikTok']].filter(([k])=>L[k]&&I[k]);
    return a.length?`<div class="hr-soc">${a.map(([k,n])=>`<a class="hr-soc-a hr-${k}" href="${esc(L[k])}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${I[k]}</a>`).join('')}</div>`:''; // только значки, крупно (25.11.2026)
  }
  function hero(){
    let i=(G.items||[]).findIndex(x=>x.hero); if(i<0&&G.items) return '';
    const x=i<0?HERO:G.items[i], np=Object.keys(S.players||{}).length, ng=(S.games||[]).length;
    return `<section class="gl-hero"><img src="${esc(x.webp?x.webp[0]:x.src)}" srcset="${x.webp?`${esc(x.webp[0])} 800w, ${esc(x.webp[1])} 1200w`:`${esc(x.thumb||x.src)} 800w, ${esc(x.src)} 1600w`}" sizes="(max-width:700px) 100vw, 1200px" width="1200" height="900" alt="${ttl(x)}" fetchpriority="high" onclick="glOpen(${Math.max(0,i)})">
      <div class="hr-shade"></div>${socPills()}
      <div class="hr-txt"><span class="hr-kick">${T('hrKick')}</span><h1>${T('hrTitle')}</h1><p>${T('hrSub')}</p>
        <div class="hr-stats"><span><b>${np}</b> ${pl(np,'pl')}</span><span><b>${ng}</b> ${pl(ng,'gm')}</span><span><b>2</b> ${LANG==='ru'?'команды':LANG==='az'?'komanda':'teams'}</span></div>
        <div class="hr-btns"><a class="hr-btn pri" href="#rating" onclick="return glToRating()">${T('hrRt')} ↓</a>${window.GUIDE?`<a class="hr-btn gd" href="#guide">🧭 ${T('guBtn')}</a>`:''}</div></div><button type="button" class="hr-full" onclick="glOpen(${Math.max(0,i)})" aria-label="${T('hrPh')}" title="${T('hrPh')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></section>`;
  }
  function block(){
    if(!G.items||!G.items.length) return '';
    const card=(x,i)=>`<button type="button" class="nw-card gl-card${x.special?' gl-'+esc(x.special):''}" onclick="glOpen(${i})">
      <span class="nw-img gl-img">${x.type==='video'
        ?`<video src="${esc(x.small||x.src)}" poster="${esc(x.poster||x.thumb||'')}" muted playsinline preload="none"></video><b class="gl-play">${PLAY}</b>`
        :`<img src="${esc(x.thumb||x.src)}" alt="${ttl(x)}" loading="lazy">`}</span>
      <span class="nw-body">${x.special==='az40'?'<i class="gl-flag"><b></b><b></b><b></b></i>':''}<span class="nw-t">${ttl(x)}</span><span class="nw-when">${x.sub?esc(x.sub[LANG]||x.sub.ru)+' · ':''}${dt(x)}</span></span></button>`;
    return `<div class="section-title nw-head"><h2>${T('glTitle')}</h2><span class="hint">${T('glHint')}</span></div>
      <div class="nw-wrap gl-wrap"><button type="button" class="nw-arr nw-prev" aria-label="‹" onclick="glScroll(this,-1)" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <div class="nw-row" onscroll="glArrows(this)"><div class="nw-track">${bdays().map(bdCard).join('')}${G.items.map((x,i)=>x.hero?'':card(x,i)).join('')}</div></div>
      <button type="button" class="nw-arr nw-next" aria-label="›" onclick="glScroll(this,1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
  }
  window.glScroll=(btn,dir)=>{ const row=btn.parentNode.querySelector('.nw-row'); if(row._freeze) row._freeze(); row.scrollBy({left:dir*Math.max(260,row.clientWidth*0.85),behavior:'smooth'}); };
  window.glArrows=row=>{ const w=row.parentNode, max=row.scrollWidth-row.clientWidth-4;
    if(w.classList.contains('nw-anim')){ w.querySelector('.nw-prev').hidden=false; w.querySelector('.nw-next').hidden=false; w.classList.remove('at-start','at-end'); return; }
    w.querySelector('.nw-prev').hidden=row.scrollLeft<=4; w.querySelector('.nw-next').hidden=row.scrollLeft>=max;
    w.classList.toggle('at-start',row.scrollLeft<=4); w.classList.toggle('at-end',row.scrollLeft>=max); };
  // Движение карусели вместе с видео (16.11.2026): пока играет видео i, лента плавно едет от карточки i к карточке i+1
  // и приходит к ней ровно к концу ролика; после последнего — плавный возврат к первому видео.
  // Двигаем transform у .nw-track (видеокарта, без «дрожания» на iPhone). Касание / колёсико / стрелки — лента
  // переходит на обычную прокрутку рукой, через 8 с без касаний плавно возвращается к играющему видео.
  function follow(box,row){
    const tr=row.querySelector('.nw-track'); if(!tr||!box._glState) return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards=[...tr.children], st=box._glState;
    let manual=false, idle=0, raf=0, x=0, lastCur=-1;
    const maxX=()=>Math.max(0,tr.scrollWidth-row.clientWidth);
    const pos=el=>Math.min(maxX(),Math.max(0,el.offsetLeft+el.offsetWidth/2-row.clientWidth/2));
    const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
    const glide=(ms)=>{ tr.style.transition=`transform ${ms}ms cubic-bezier(.45,0,.25,1)`; clearTimeout(glide.t); glide.t=setTimeout(()=>tr.style.transition='',ms+30); };
    const target=()=>{ const v=st.vids[st.cur], card=v.closest('.gl-card'), nx=st.vids[st.cur+1];
      const a=pos(card), b=nx?pos(nx.closest('.gl-card')):a, p=(v.duration>0)?Math.min(1,v.currentTime/v.duration):0;
      return a+(b-a)*ease(p); };
    // кадр анимации только пока галерея на экране и идёт видео — иначе цикл останавливается (не грузит телефон)
    const live=()=>box.isConnected&&!manual&&st.on&&!document.hidden;
    const frame=()=>{ if(!live()){ raf=0; return; } raf=requestAnimationFrame(frame);
      if(st.cur!==lastCur){ if(lastCur>=0&&st.cur<lastCur) glide(1400); lastCur=st.cur; }
      if(maxX()<20){ tr.style.transform=''; return; }
      x=target(); tr.style.transform=`translate3d(${-x.toFixed(2)}px,0,0)`; };
    const auto=()=>{ manual=false; row.parentNode.classList.add('nw-anim'); setTimeout(()=>st.kick&&st.kick(),0);
      const s=row.scrollLeft; tr.style.transition=''; tr.style.transform=`translate3d(${-s}px,0,0)`; row.scrollLeft=0; void tr.offsetWidth;
      glide(1100); lastCur=st.cur; glArrows(row); };
    const freeze=()=>{ clearTimeout(idle); idle=setTimeout(auto,8000); if(manual) return; manual=true;
      const m=new DOMMatrixReadOnly(getComputedStyle(tr).transform), cx=-m.m41;
      tr.style.transition=''; tr.style.transform=''; row.parentNode.classList.remove('nw-anim'); row.scrollLeft=cx; glArrows(row); };
    row._freeze=freeze; st.kick=()=>{ if(!raf&&live()) raf=requestAnimationFrame(frame); };
    ['touchstart','wheel','pointerdown'].forEach(ev=>row.addEventListener(ev,freeze,{passive:true}));
    window.addEventListener('resize',()=>{ if(!manual){ tr.style.transition=''; } });
    row.parentNode.classList.add('nw-anim'); glArrows(row); frame();
  }
  // видео в карточках — по очереди, без звука: одно закончилось — начинается следующее, после последнего снова первое.
  // Пока галерея не видна на экране (или открыт просмотр на весь экран) — пауза.
  function watchVideos(box){
    const vids=[...box.querySelectorAll('.gl-card video')]; if(!vids.length) return;
    let cur=0, seen=true; const st={vids,cur:0}; box._glState=st;
    const cn=navigator.connection||{}, lite=cn.saveData||/(^|-)2g$/.test(cn.effectiveType||'');
    const busy=()=>!G.ready||lite||!seen||document.hidden||document.querySelector('.gl-box');
    const play=i=>{ cur=(i+vids.length)%vids.length; st.cur=cur;
      vids.forEach((v,k)=>{ const on=k===cur; v.closest('.gl-card').classList.toggle('gl-on',on); if(!on&&!v.paused) v.pause(); });
      const v=vids[cur]; st.on=!busy(); if(!st.on) return; if(v.preload==='none') v.preload='auto'; v.play().catch(()=>{}); st.kick&&st.kick(); };
    vids.forEach((v,k)=>v.addEventListener('ended',()=>{ v.currentTime=0; play(k+1); }));
    box._glResume=()=>play(cur); box._glPause=()=>{ st.on=false; vids.forEach(v=>v.pause()); };
    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>es.forEach(e=>{ seen=e.isIntersecting; seen?play(cur):box._glPause(); }),{threshold:.2}).observe(box);
    }
    if(!G.vis){ G.vis=1; document.addEventListener('visibilitychange',()=>{ const b=document.querySelector('.gallery-sec'); if(!b||!b._glPause) return; document.hidden?b._glPause():b._glResume(); }); }
    if(!G.ready&&!G.wait){ G.wait=1; const go=()=>setTimeout(()=>{ G.ready=1; const b=document.querySelector('.gallery-sec'); b&&b._glResume&&b._glResume(); },2500);
      document.readyState==='complete'?go():addEventListener('load',go,{once:true}); }
    play(0);
  }
  // просмотр на весь экран
  window.glOpen=i=>{
    const x=G.items&&G.items[i]; if(!x) return;
    const row=document.querySelector('.gl-wrap .nw-row'); if(row&&row._freeze) row._freeze();
    const sec=document.querySelector('.gallery-sec'); if(sec&&sec._glPause) sec._glPause();
    const n=G.items.length, d=document.createElement('div'); d.className='gl-box';
    d.innerHTML=`<div class="gl-stage">${x.type==='video'?`<video src="${esc(x.src)}" poster="${esc(x.thumb||'')}" controls autoplay playsinline></video>`:`<img src="${esc(x.src)}" alt="${ttl(x)}">`}
      <div class="gl-cap"><b>${ttl(x)}</b>${x.sub?' · '+esc(x.sub[LANG]||x.sub.ru):''}${dt(x)?' · '+dt(x):''} <span>${i+1} / ${n}</span></div></div>
      <button type="button" class="gl-x" aria-label="${T('glClose')}">×</button>
      ${n>1?`<button type="button" class="gl-nav gl-l" aria-label="‹"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="gl-nav gl-r" aria-label="›"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>`:''}`;
    const close=()=>{ d.remove(); document.removeEventListener('keydown',key); document.body.style.overflow=''; const sec=document.querySelector('.gallery-sec'); if(sec&&sec._glResume&&!document.querySelector('.gl-box')) setTimeout(()=>sec._glResume(),0); };
    const go=k=>{ close(); glOpen((i+k+n)%n); };
    const key=e=>{ if(e.key==='Escape') close(); else if(e.key==='ArrowRight') go(1); else if(e.key==='ArrowLeft') go(-1); };
    d.addEventListener('click',e=>{ if(e.target===d||e.target.classList.contains('gl-stage')) close(); });
    d.querySelector('.gl-x').onclick=close;
    if(n>1){ d.querySelector('.gl-l').onclick=()=>go(-1); d.querySelector('.gl-r').onclick=()=>go(1); }
    // свайп влево / вправо на телефоне
    let sx=null; d.addEventListener('touchstart',e=>{ sx=e.touches[0].clientX; },{passive:true});
    d.addEventListener('touchend',e=>{ if(sx==null) return; const dx=e.changedTouches[0].clientX-sx; sx=null; if(Math.abs(dx)>60&&n>1&&!(e.target.tagName==='VIDEO'&&Math.abs(dx)<120)) go(dx<0?1:-1); },{passive:true});
    document.addEventListener('keydown',key); document.body.style.overflow='hidden'; document.body.appendChild(d);
  };
  const np=()=>Object.keys(S.players||{}).length+'/'+(S.games||[]).length;
  function isHome(){ const h=(location.hash||'').slice(1), page=h.split('-')[0], FR=window.FEATURE_ROUTES||{}; return !page||page==='rating'||(!['player','game','games'].includes(page)&&!FR[page]); }
  function draw(){
    if(!fetchBd()) setTimeout(()=>{ if(fetchBd()) draw(); },1500);
    const a=document.getElementById('app'); if(!a||!isHome()||!S.league) return;
    const ld=a.querySelector(':scope > .loading'); if(ld) ld.remove(); // 25.11.2026: иначе «…» уезжает вниз под фото команды — большой сдвиг страницы на телефоне
    let box=a.querySelector('.gallery-sec'); const h=G.items?block():`<div class="gl-skel"></div>`; if(!h){ if(box) box.remove(); return; }
    if(!box){ box=document.createElement('div'); box.className='gallery-sec'; a.prepend(box); }
    box.innerHTML=h;
    let hb=a.querySelector('.gl-hero-box'); const hh=hero();
    if(hh){ if(!hb){ hb=document.createElement('div'); hb.className='gl-hero-box'; a.prepend(hb); } if(hb.dataset.l!==LANG+np()){ hb.innerHTML=hh; hb.dataset.l=LANG+np(); } } else if(hb) hb.remove();
    const row=box.querySelector('.nw-row'); if(!row) return;
    watchVideos(box);
    if(row){ requestAnimationFrame(()=>glArrows(row)); follow(box,row); }
  }
  load();
  const _route=route; route=function(){ _route(); if(isHome()){ load(); draw(); } };
})();
;
/* ==== media.js ==== */
/* «Прошлая игра» на главной — под фото команды, над галереей (14.12.2026).
   Переключатель: «🔴 Лайв-стрим» (запись эфира) и «⚡ Хайлайты» (нарезка / condensed game).
   Ссылки: таблица game_media в Supabase (schema.sql 6t) — админ вставляет их на сайте сразу после игры;
   для старых игр хайлайты берутся и из data/games/<дата>.json (поле video).
   Плеер не грузится сразу: сначала обложка YouTube и кнопка ▶ (страница не тормозит), по нажатию — видео. */
(function(){
  'use strict';
  const L={
    ru:{mdKick:'Прошлая игра',mdStream:'Лайв-стрим',mdHl:'Хайлайты',mdSoon:'скоро',mdSoonT:'Хайлайты этой игры скоро появятся',mdFull:'Полная запись эфира',mdHlD:'Лучшие моменты',mdYT:'Открыть на YouTube',mdBox:'Протокол',
      mdAdm:'🎬 Видео игр',mdAdmHow:'После игры вставьте ссылку на запись эфира (YouTube Studio → Контент → Трансляции → ссылка), а позже — на хайлайты. Видео появится на главной под фото команды.',mdDay:'День игры',mdStreamU:'Запись эфира (ссылка YouTube)',mdHlU:'Хайлайты (ссылка YouTube)',mdSave:'Сохранить',mdSaved:'Сохранено',mdBad:'Не похоже на ссылку YouTube',mdOff:'Сначала выполните SQL «6t. Видео игр» в Supabase',mdDel:'Удалить',mdWait:'Запись эфира скоро появится здесь',mdWaitS:'А пока её можно посмотреть на нашем YouTube-канале →'},
    az:{mdKick:'Keçən oyun',mdStream:'Canlı yayım',mdHl:'Ən yaxşı anlar',mdSoon:'tezliklə',mdSoonT:'Bu oyunun ən yaxşı anları tezliklə',mdFull:'Yayımın tam yazısı',mdHlD:'Ən yaxşı anlar',mdYT:'YouTube-da aç',mdBox:'Protokol',
      mdAdm:'🎬 Oyun videoları',mdAdmHow:'Oyundan sonra yayımın yazısının linkini, sonra isə ən yaxşı anların linkini yapışdırın. Video ana səhifədə komanda şəklinin altında görünəcək.',mdDay:'Oyun günü',mdStreamU:'Yayımın yazısı (YouTube linki)',mdHlU:'Ən yaxşı anlar (YouTube linki)',mdSave:'Yadda saxla',mdSaved:'Saxlanıldı',mdBad:'Bu YouTube linkinə oxşamır',mdOff:'Əvvəlcə Supabase-də «6t» SQL-ni icra edin',mdDel:'Sil',mdWait:'Yayımın yazısı tezliklə burada olacaq',mdWaitS:'Hələlik onu YouTube kanalımızda izləyə bilərsiniz →'},
    en:{mdKick:'Last game',mdStream:'Live stream',mdHl:'Highlights',mdSoon:'soon',mdSoonT:'Highlights of this game are coming soon',mdFull:'Full stream recording',mdHlD:'Best moments',mdYT:'Open on YouTube',mdBox:'Box score',
      mdAdm:'🎬 Game videos',mdAdmHow:'After the game paste the stream recording link (YouTube Studio → Content → Live → link), and later the highlights link. The video appears on the home page under the team photo.',mdDay:'Game day',mdStreamU:'Stream recording (YouTube link)',mdHlU:'Highlights (YouTube link)',mdSave:'Save',mdSaved:'Saved',mdBad:'This doesn’t look like a YouTube link',mdOff:'Run the SQL “6t. Game videos” in Supabase first',mdDel:'Delete',mdWait:'The stream recording will appear here soon',mdWaitS:'Meanwhile, watch it on our YouTube channel →'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const M={rows:null,off:false,tab:null,play:false,busy:false,file:{}};
  // ссылки из файла data/media.json — работают и без таблицы в Supabase
  fetch('data/media.json?t='+Math.floor(Date.now()/600e3),{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(d=>{ M.file=d||{}; draw(); }).catch(()=>{});
  const ytId=u=>{ u=String(u||'').trim(); const m=u.match(/(?:youtu\.be\/|[?&]v=|\/(?:live|embed|shorts)\/)([\w-]{11})/); return m?m[1]:(/^[\w-]{11}$/.test(u)?u:''); };
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } };
  const AZ_W=['bazar','bazar ertəsi','çərşənbə axşamı','çərşənbə','cümə axşamı','cümə','şənbə'];
  const fmtD=d=>LANG==='az'?`${fmtDate(d,{day:'numeric',month:'long'})}, ${AZ_W[new Date(d+'T12:00').getDay()]}`:new Date(d+'T12:00').toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'numeric',month:'long',weekday:'long'});

  async function load(){
    const c=ctx(); if(!c||!c.C.sb||M.busy) return false; M.busy=true;
    const {data,error}=await c.C.sb.from('game_media').select('day,stream_url,highlights_url,updated_at').order('day',{ascending:false}).limit(12);
    M.busy=false;
    if(error){ M.off=/game_media|relation|schema cache/i.test(error.message||''); M.rows=[]; }
    else { M.off=false; M.rows=data||[]; }
    draw(); if(document.getElementById('adm-media')) adm(); return true;
  }
  // самая свежая игра, у которой есть хоть одно видео (из Supabase или из JSON игры)
  function latest(){
    const by={};
    for(const g of S.games||[]) if(g.video) by[g.date]={day:g.date,hl:g.video};
    for(const [d,f] of Object.entries(M.file||{})){ if(!/^\d{4}-\d\d-\d\d$/.test(d)||!f) continue; const x=by[d]=by[d]||{day:d}; if(f.stream) x.st=f.stream; if(f.highlights) x.hl=f.highlights; }
    for(const r of M.rows||[]){ const x=by[r.day]=by[r.day]||{day:r.day}; if(r.stream_url) x.st=r.stream_url; if(r.highlights_url) x.hl=r.highlights_url; }
    let k=Object.keys(by).filter(d=>by[d].st||by[d].hl).sort().pop();
    // последний эфир (из «Видеоэфира») новее — показываем его день, даже если ссылки ещё не вставлены
    const v=ctx()&&ctx().C.video, vd=v&&v.updated_at?new Date(v.updated_at).toLocaleDateString('en-CA',{timeZone:'Asia/Baku'}):null;
    if(vd&&new Date(vd+'T12:00').getDay()===0&&(!k||vd>k)){ /* только воскресенье — день игры */ by[vd]=by[vd]||{day:vd}; by[vd].pending=true; k=vd; }
    return k?by[k]:null;
  }
  function html(){
    const x=latest(); if(!x) return '';
    const g=(S.games||[]).find(z=>z.date===x.day);
    const tab=M.tab&&x[M.tab]?M.tab:(x.st||x.pending?'st':'hl'), url=tab==='st'?x.st:x.hl, id=ytId(url);
    const score=g&&g.teams&&g.score?`<span class="md-sc"><i style="--c:${g.teams.A.color}"></i>${esc(g.teams.A.name)} <b>${g.score.A}:${g.score.B}</b> ${esc(g.teams.B.name)}<i style="--c:${g.teams.B.color}"></i></span>`:'';
    const has=k=>k==='st'?!!(x.st||x.pending):!!x.hl;
    const tb=(k,ic,label,ok)=>`<button type="button" class="md-tab${tab===k?' on':''}${ok?'':' dis'}" ${ok?`onclick="mdTab('${k}')"`:`disabled title="${T('mdSoonT')}"`}>${ic} ${label}${ok?'':` <small>${T('mdSoon')}</small>`}</button>`;
    const player=!id?`<a class="md-wait" href="https://www.youtube.com/channel/UCFOyaVkJQDyZHFOzL22C1GA/streams" target="_blank" rel="noopener"><span class="md-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><b>${T('mdWait')}</b><small>${T('mdWaitS')}</small></a>`:M.play===id
      ?`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
      :`<button type="button" class="md-poster" onclick="mdPlay('${id}')" aria-label="▶"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onload="if(this.naturalWidth<200)this.style.display='none'" onerror="this.style.display='none'"><span class="md-shade"></span><span class="md-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="md-cap">${tab==='st'?`<i class="md-live"></i>${T('mdFull')}`:`⚡ ${T('mdHlD')}`}</span></button>`;
    return `<section class="card md-sec"><div class="md-head"><div><span class="md-kick">${T('mdKick')}</span><h2>${esc(fmtD(x.day))}</h2>${score}</div>
        <div class="md-tabs">${x.st||x.pending?tb('st','<i class="md-dot"></i>',T('mdStream'),true):''}${tb('hl','⚡',T('mdHl'),!!x.hl)}</div></div>
      <div class="md-frame">${player}</div>
      <div class="md-foot">${g?`<a href="#game-${esc(g.id)}">📋 ${T('mdBox')} →</a>`:'<span></span>'}${id?`<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">▶ ${T('mdYT')}</a>`:''}</div></section>`;
  }
  window.mdTab=k=>{ M.tab=k; M.play=false; draw(); };
  window.mdPlay=id=>{ M.play=id; draw(); };
  function isHome(){ const h=(location.hash||'').slice(1), page=h.split('-')[0], FR=window.FEATURE_ROUTES||{}; return !page||page==='rating'||(!['player','game','games'].includes(page)&&!FR[page]); }
  function draw(){
    const a=document.getElementById('app'); if(!a||!isHome()||!S.league) return;
    let box=a.querySelector('.md-box'); const h=html();
    if(!h){ if(box) box.remove(); return; }
    if(!box){ box=document.createElement('div'); box.className='md-box'; }
    const hb=a.querySelector('.cd-box')||a.querySelector('.gl-hero-box'), gs=a.querySelector('.gallery-sec'); // под отсчётом до сезона, если он есть
    if(hb) hb.after(box); else if(gs) gs.before(box); else a.prepend(box);
    if(box.dataset.h!==h){ box.innerHTML=h; box.dataset.h=h; }
  }

  /* ---------- админка ---------- */
  function adm(){
    const host=document.getElementById('adm-live'); if(!host) return;
    let el=document.getElementById('adm-media'); if(!el){ el=document.createElement('div'); el.id='adm-media'; host.after(el); }
    const t=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Baku'})); t.setDate(t.getDate()-t.getDay()); // последнее воскресенье (день игры)
    const today=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
    const day=el.dataset.day||today, r=(M.rows||[]).find(x=>x.day===day)||{};
    el.innerHTML=`<div class="card adm-live md-adm"><b>${T('mdAdm')}</b><p class="cl-p">${T('mdAdmHow')}</p>
      <label class="adm-vlab">${T('mdDay')}<input id="md-day" type="date" value="${day}" onchange="mdAdmDay(this.value)"></label>
      <label class="adm-vlab">${T('mdStreamU')}<input id="md-st" type="url" inputmode="url" placeholder="https://youtube.com/live/…" value="${esc(r.stream_url||'')}"></label>
      <label class="adm-vlab">${T('mdHlU')}<input id="md-hl" type="url" inputmode="url" placeholder="https://youtu.be/…" value="${esc(r.highlights_url||'')}"></label>
      <div class="adm-live-row"><button class="btn sm pri" onclick="mdSave()">${T('mdSave')}</button>${r.day?`<button class="btn sm" onclick="mdDel()">🗑 ${T('mdDel')}</button>`:''}</div>
      ${M.off?`<p class="muted">${T('mdOff')}</p>`:''}</div>`;
  }
  window.mdAdmDay=d=>{ const el=document.getElementById('adm-media'); if(el){ el.dataset.day=d; adm(); } };
  window.mdSave=async()=>{
    const c=ctx(); if(!c||M.rows===null) return; const day=document.getElementById('md-day').value, st=document.getElementById('md-st').value.trim(), hl=document.getElementById('md-hl').value.trim();
    if((st&&!ytId(st))||(hl&&!ytId(hl))){ c.toast(T('mdBad')); return; }
    const {error}=await c.C.sb.from('game_media').upsert({day,stream_url:st||null,highlights_url:hl||null,updated_at:new Date().toISOString()});
    if(error){ c.toast(/game_media|relation|schema cache/i.test(error.message||'')?T('mdOff'):error.message); return; }
    c.toast('✓ '+T('mdSaved')); M.tab=null; M.play=false; load();
  };
  window.mdDel=async()=>{ const c=ctx(); if(!c) return; const day=document.getElementById('md-day').value; if(!confirm(T('mdDel')+'?')) return;
    const {error}=await c.C.sb.from('game_media').delete().eq('day',day); if(error){ c.toast(error.message); return; } load(); };
  window.MEDIA={adm,load,draw};

  // загрузка, как только готов вход в Supabase; перерисовка при переходах
  (function wait(n){ const c=ctx(); if(c&&c.C.sb) load(); else if(n<60) setTimeout(()=>wait(n+1),500); })(0);
  const _route=route; route=function(){ _route(); if(isHome()) draw(); else M.play=false;
    if((location.hash||'').slice(1)==='admin') setTimeout(adm,300); };
  window.addEventListener('langchange',draw);
})();
;
/* ==== countdown.js ==== */
/* Отсчёт до старта сезона — наверху главной, под фото команды (15.12.2026).
   Берёт S.start (data/index.json → season_start), время Баку 00:00. Цифры тикают каждую секунду с «перелистыванием».
   После старта 3 дня показывает «Сезон начался!», потом блок исчезает. */
(function(){
  'use strict';
  Object.assign(I18N.ru,{cdKick:s=>`🎄 ${s} · новый сезон`,cdTitle:'До Нового года',cdD:'дней',cdH:'часов',cdM:'минут',cdS:'секунд',cdFirst:d=>`Первая игра сезона — ${d}`,cdNY:'Новый год — новый сезон! 🎄 1 января все рейтинги начнутся с нуля',cdGo:'С Новым годом! Сезон начался ⚾',cdGoS:'Все рейтинги — с нуля. Удачи всем!',cdJoin:'Записаться на игру'});
  Object.assign(I18N.az,{cdKick:s=>`🎄 ${s} · yeni mövsüm`,cdTitle:'Yeni ilə qədər',cdD:'gün',cdH:'saat',cdM:'dəqiqə',cdS:'saniyə',cdFirst:d=>`Mövsümün ilk oyunu — ${d}`,cdNY:'Yeni il — yeni mövsüm! 🎄 1 yanvarda bütün reytinqlər sıfırdan başlayacaq',cdGo:'Yeni iliniz mübarək! Mövsüm başladı ⚾',cdGoS:'Bütün reytinqlər sıfırdan. Hamıya uğurlar!',cdJoin:'Oyuna yazıl'});
  Object.assign(I18N.en,{cdKick:s=>`🎄 ${s} · new season`,cdTitle:'Until New Year',cdD:'days',cdH:'hours',cdM:'minutes',cdS:'seconds',cdFirst:d=>`First game of the season — ${d}`,cdNY:'New year — new season! 🎄 On January 1 all ratings start from zero',cdGo:'Happy New Year! The season has started ⚾',cdGoS:'All ratings start from zero. Good luck everyone!',cdJoin:'Sign up for a game'});

  const startTs=()=>S.start?Date.parse(S.start+'T00:00:00+04:00'):NaN;   // полночь по Баку
  function firstSunday(){ const d=new Date(S.start+'T12:00:00'); while(d.getDay()!==0) d.setDate(d.getDate()+1); return d.toISOString().slice(0,10); }
  function isHome(){ const h=(location.hash||'').slice(1), page=h.split('-')[0], FR=window.FEATURE_ROUTES||{}; return !page||page==='rating'||(!['player','game','games'].includes(page)&&!FR[page]); }
  const pad=n=>String(n).padStart(2,'0');
  let timer=0;

  function parts(ms){ const s=Math.max(0,Math.floor(ms/1000)); return [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60]; } // без секунд (15.12.2026)
  function html(){
    const t=startTs(); if(!isFinite(t)) return '';
    const left=t-Date.now();
    if(left<=-3*86400e3) return '';
    const kick=`<span class="cd-kick">${T('cdKick')(S.season||'')}</span>`;
    if(left<=0) return `<section class="cd-sec cd-go">${kick}<h2>${T('cdGo')}</h2><p>${T('cdGoS')}</p><a class="cd-btn" href="#rating" onclick="const n=document.getElementById('cl-next');if(n){n.scrollIntoView({behavior:'smooth',block:'center'});return false}">${T('cdJoin')} →</a></section>`;
    const p=parts(left), lab=['cdD','cdH','cdM'];
    return `<section class="cd-sec cd-ny"><i class="cd-snow" aria-hidden="true">${'<b>❄</b>'.repeat(14)}</i><div class="cd-l">${kick}<h2>${T('cdTitle')}</h2><p>${T('cdNY')}</p></div>
      <div class="cd-tiles">${p.map((v,i)=>`<div class="cd-t"><b data-k="${i}">${i?pad(v):v}</b><span>${T(lab[i])}</span></div>`).join('<i class="cd-colon">:</i>')}</div></section>`;
  }
  function tick(){
    const sec=document.querySelector('.cd-sec'); if(!sec||!sec.isConnected){ clearInterval(timer); timer=0; return; }
    const left=startTs()-Date.now(); if(left<=0){ draw(true); return; }
    const p=parts(left);
    sec.querySelectorAll('.cd-t b').forEach(b=>{ const k=+b.dataset.k, v=k?pad(p[k]):String(p[k]);
      if(b.textContent!==v){ b.textContent=v; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); } });
  }
  function draw(force){
    const a=document.getElementById('app'); if(!a||!isHome()||!S.league) return;
    let box=a.querySelector('.cd-box'); const h=html();
    if(!h){ if(box) box.remove(); return; }
    if(!box){ box=document.createElement('div'); box.className='cd-box'; }
    const hb=a.querySelector('.gl-hero-box'); if(hb) hb.after(box); else a.prepend(box);
    if(force||!box.firstChild){ box.innerHTML=h; }
    if(!timer&&startTs()>Date.now()) timer=setInterval(tick,5000);
  }
  const _route=route; route=function(){ _route(); if(isHome()) draw(true); };
  setTimeout(()=>draw(true),0);
})();
;
/* ==== scoresheet.js ==== */
/* «Бланк → Excel» (01.12.2026) — для Сергея Молчанова и админа.
   1) фото бумажного бланка → Edge Function scoresheet (Claude) → клетки «игрок × иннинг» (1B, F7, K, e6, пробежка, RBI);
   2) сетка для проверки: любая клетка правится нажатием, статистика пересчитывается сама (считает сайт, не ИИ);
   3) Excel в его формате: берём его текущий Stat.xlsx, добавляем лист игры (например 22-Nov-26) сразу после Total
      и прибавляем цифры в Total; новые игроки — новой строкой. Оформление и формулы (AVG/OBP/SLG/OPS) — как у него.
   Черновик, имена «бланк → Excel» и последний файл хранятся в браузере (localStorage). */
(function(){
  const ALLOWED=['sergey-molchanov'];
  const COLS=['G','AB','R','H','2B','3B','HR','RBI','BB','SAC','E','SO'];   // B..M; H — только синглы, как у Сергея
  const RES=['1B','2B','3B','HR','BB','SAC','E','FC','K','OUT'];
  const L={
    ru:{ssNav:'Бланк → Excel',ssEyebrow:'Статистика',ssTitle:'Бланк → Excel',ssLead:'Сфотографируйте бланк после игры — сайт перепишет клетки, посчитает статистику и соберёт Excel в вашем формате. Проверьте сетку и поправьте, если что-то распознано неверно.',
      ssStep1:'1. Фото бланка',ssPhoto:'📷 Сфотографировать или выбрать фото',ssDate:'Дата игры',ssBusy:'Распознаю бланк… это занимает около 30–60 секунд',ssDone:'Готово! Проверьте клетки ниже — жёлтые ИИ прочитал неуверенно.',
      ssStep2:'2. Проверьте клетки',ssHint:'Нажмите на клетку, чтобы исправить. ● — пробежка, | — RBI.',ssPlayer:'Игрок на бланке',ssXl:'Имя в Excel',ssAddP:'+ игрок',ssAddI:'+ иннинг',ssClear:'Очистить',ssClearQ:'Очистить сетку?',ssDelP:'Удалить игрока?',
      ssStep3:'3. Статистика игры',ssStep4:'4. Excel',ssBase:'Ваш файл Stat.xlsx',ssBaseNone:'Загрузите ваш текущий Stat.xlsx — сайт добавит в него лист этой игры и обновит Total. Дальше сайт запомнит новый файл сам.',ssBaseHas:(n,d)=>`Текущий файл: <b>${n}</b> (обновлён ${d})`,ssUpload:'Загрузить Stat.xlsx',ssReplace:'Заменить файл',
      ssMake:'⬇ Скачать Excel',ssMade:'Файл готов. Он же сохранён здесь как текущий — в следующий раз загружать не нужно.',ssExists:n=>`Лист «${n}» уже есть в файле — эта игра уже добавлена. Поменяйте дату или удалите лист в Excel.`,ssNoRows:'Сначала заполните сетку.',
      ssEdit:'Клетка',ssInn:'иннинг',ssRun:'Добежал до дома (пробежка)',ssRbi:'RBI',ssNone:'Пусто',ssSave:'Сохранить',ssSeen:'ИИ увидел:',
      ssErr:{forbidden:'Эта функция доступна только Сергею и админу.',limit:'Лимит на сегодня исчерпан (20 фото). Попробуйте завтра.',no_key:'Распознавание ещё не настроено: админ должен добавить ключ ANTHROPIC_API_KEY в Supabase.',nofn:'Распознавание ещё не подключено (Edge Function scoresheet). Напишите админу.',bad_image:'Не получилось прочитать фото. Попробуйте другое.',ai:'ИИ сейчас недоступен. Попробуйте через минуту.',parse:'ИИ ответил непонятно. Попробуйте ещё раз или сделайте фото ровнее.',def:'Не получилось распознать. Попробуйте ещё раз.'},
      ssOnly:'Эта страница — для ведущего статистику.',ssLogin:'Войдите, чтобы открыть страницу.',ssXlErr:'Не получилось прочитать Excel. Это точно файл .xlsx?',ssTip:'Совет: снимайте прямо на сайте камерой телефона, сверху и при хорошем свете, чтобы бланк был целиком и ровно. Фото, пересланные через WhatsApp, сжаты — мелкие кружки 1B/2B/3B на них не видны.'},
    az:{ssNav:'Blank → Excel',ssEyebrow:'Statistika',ssTitle:'Blank → Excel',ssLead:'Oyundan sonra blankın şəklini çəkin — sayt xanaları köçürəcək, statistikanı hesablayacaq və Excel-i sizin formatda hazırlayacaq. Şəbəkəni yoxlayın və səhv varsa düzəldin.',
      ssStep1:'1. Blankın şəkli',ssPhoto:'📷 Şəkil çək və ya seç',ssDate:'Oyunun tarixi',ssBusy:'Blank oxunur… təxminən 30–60 saniyə',ssDone:'Hazırdır! Aşağıdakı xanaları yoxlayın — sarılar şübhəlidir.',
      ssStep2:'2. Xanaları yoxlayın',ssHint:'Düzəltmək üçün xanaya basın. ● — ran, | — RBI.',ssPlayer:'Blankda oyunçu',ssXl:'Excel-də ad',ssAddP:'+ oyunçu',ssAddI:'+ inninq',ssClear:'Təmizlə',ssClearQ:'Şəbəkə təmizlənsin?',ssDelP:'Oyunçu silinsin?',
      ssStep3:'3. Oyunun statistikası',ssStep4:'4. Excel',ssBase:'Sizin Stat.xlsx faylınız',ssBaseNone:'Cari Stat.xlsx faylınızı yükləyin — sayt ona bu oyunun vərəqini əlavə edəcək və Total-ı yeniləyəcək. Sonra yeni faylı özü yadda saxlayacaq.',ssBaseHas:(n,d)=>`Cari fayl: <b>${n}</b> (${d} yenilənib)`,ssUpload:'Stat.xlsx yüklə',ssReplace:'Faylı dəyiş',
      ssMake:'⬇ Excel-i yüklə',ssMade:'Fayl hazırdır. O, burada cari fayl kimi saxlanıldı — növbəti dəfə yükləmək lazım deyil.',ssExists:n=>`«${n}» vərəqi faylda artıq var — bu oyun artıq əlavə olunub. Tarixi dəyişin və ya vərəqi Excel-də silin.`,ssNoRows:'Əvvəlcə şəbəkəni doldurun.',
      ssEdit:'Xana',ssInn:'inninq',ssRun:'Evə çatdı (ran)',ssRbi:'RBI',ssNone:'Boş',ssSave:'Yadda saxla',ssSeen:'Süni intellekt gördü:',
      ssErr:{forbidden:'Bu funksiya yalnız Sergey və admin üçündür.',limit:'Bugünkü limit bitib (20 şəkil). Sabah yoxlayın.',no_key:'Tanıma hələ qurulmayıb: admin Supabase-ə ANTHROPIC_API_KEY əlavə etməlidir.',nofn:'Tanıma hələ qoşulmayıb (Edge Function scoresheet). Adminə yazın.',bad_image:'Şəkli oxumaq alınmadı. Başqasını yoxlayın.',ai:'Süni intellekt hazırda əlçatan deyil. Bir dəqiqədən sonra yoxlayın.',parse:'Cavab aydın deyil. Yenidən cəhd edin və ya şəkli düz çəkin.',def:'Tanımaq alınmadı. Yenidən cəhd edin.'},
      ssOnly:'Bu səhifə statistikanı aparan üçündür.',ssLogin:'Səhifəni açmaq üçün daxil olun.',ssXlErr:'Excel-i oxumaq alınmadı. Bu .xlsx faylıdır?',ssTip:'Məsləhət: birbaşa saytda telefon kamerası ilə, yuxarıdan və yaxşı işıqda çəkin. WhatsApp ilə göndərilən şəkillər sıxılır — kiçik 1B/2B/3B dairələri görünmür.'},
    en:{ssNav:'Scoresheet → Excel',ssEyebrow:'Stats',ssTitle:'Scoresheet → Excel',ssLead:'Take a photo of the scoresheet after the game — the site transcribes the cells, computes the stats and builds the Excel in your format. Check the grid and fix anything misread.',
      ssStep1:'1. Scoresheet photo',ssPhoto:'📷 Take or choose a photo',ssDate:'Game date',ssBusy:'Reading the scoresheet… about 30–60 seconds',ssDone:'Done! Check the cells below — yellow ones are uncertain.',
      ssStep2:'2. Check the cells',ssHint:'Tap a cell to fix it. ● — run, | — RBI.',ssPlayer:'Player on sheet',ssXl:'Name in Excel',ssAddP:'+ player',ssAddI:'+ inning',ssClear:'Clear',ssClearQ:'Clear the grid?',ssDelP:'Remove player?',
      ssStep3:'3. Game stats',ssStep4:'4. Excel',ssBase:'Your Stat.xlsx',ssBaseNone:'Upload your current Stat.xlsx — the site adds this game\'s sheet and updates Total. Afterwards it remembers the new file.',ssBaseHas:(n,d)=>`Current file: <b>${n}</b> (updated ${d})`,ssUpload:'Upload Stat.xlsx',ssReplace:'Replace file',
      ssMake:'⬇ Download Excel',ssMade:'The file is ready and saved here as the current one — no need to upload it next time.',ssExists:n=>`Sheet “${n}” already exists — this game was already added. Change the date or delete the sheet in Excel.`,ssNoRows:'Fill in the grid first.',
      ssEdit:'Cell',ssInn:'inning',ssRun:'Scored a run',ssRbi:'RBI',ssNone:'Empty',ssSave:'Save',ssSeen:'AI saw:',
      ssErr:{forbidden:'This tool is only for Sergey and the admin.',limit:'Daily limit reached (20 photos). Try tomorrow.',no_key:'Recognition is not set up: the admin must add ANTHROPIC_API_KEY in Supabase.',nofn:'Recognition is not connected yet (Edge Function scoresheet). Message the admin.',bad_image:'Could not read the photo. Try another one.',ai:'The AI is unavailable right now. Try again in a minute.',parse:'The AI answer was unclear. Try again or take a straighter photo.',def:'Recognition failed. Try again.'},
      ssOnly:'This page is for the stats keeper.',ssLogin:'Sign in to open this page.',ssXlErr:'Could not read the Excel. Is it an .xlsx file?',ssTip:'Tip: shoot right here with the phone camera, from above in good light. Photos forwarded via WhatsApp are compressed and the small 1B/2B/3B circles get lost.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const ctx=()=>CL.ctx(), esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}};
  function can(){ try{ const c=ctx(); return !!c.C.user&&(c.isAdmin()||ALLOWED.includes((c.C.profile||{}).player_id)); }catch(e){ return false; } }
  window.SHEET_OK=can;

  const lastSunday=()=>{ const d=new Date(); d.setDate(d.getDate()-((d.getDay()+7)%7)); return d.toISOString().slice(0,10); };
  let D=ls.get('sb.sheet.draft',null)||{date:lastSunday(),innings:9,players:[]};
  const NAMES=ls.get('sb.sheet.names',{});
  const save=()=>ls.set('sb.sheet.draft',D);

  /* ---------- статистика из клеток ---------- */
  function stat(p){
    const s={G:1,AB:0,R:0,H:0,'2B':0,'3B':0,HR:0,RBI:0,BB:0,SAC:0,E:0,SO:0};
    for(const c of Object.values(p.cells||{})){ if(!c||!c.res) continue;
      if(['1B','2B','3B','HR','E','FC','K','OUT'].includes(c.res)) s.AB++;
      if(c.res==='1B') s.H++; else if(c.res==='2B'||c.res==='3B'||c.res==='HR') s[c.res]++;
      else if(c.res==='BB') s.BB++; else if(c.res==='SAC') s.SAC++; else if(c.res==='E') s.E++; else if(c.res==='K') s.SO++;
      if(c.run) s.R++; s.RBI+=(+c.rbi||0); }
    return s;
  }
  const rate=(a,b)=>b?Math.round(a/b*1000)/1000:0;
  function rates(s){ const h=s.H+s['2B']+s['3B']+s.HR, avg=rate(h,s.AB), obp=rate(h+s.BB+s.E,s.AB+s.BB+s.SAC+s.E), slg=rate(s.H+2*s['2B']+3*s['3B']+4*s.HR,s.AB);
    return {AVG:avg,OBP:obp,SLG:slg,OPS:Math.round((obp+slg)*1000)/1000}; }
  const f3=v=>v.toFixed(3).replace('.',',');

  /* ---------- страница ---------- */
  function page(){
    const c=ctx(); c.C.page='sheet';
    if(!c.C.ready&&!c.C.failed){ app().innerHTML='<div class="loading">…</div>'; return; }
    if(!c.C.user){ app().innerHTML=`<div class="card empty"><h2>${T('ssTitle')}</h2><p>${T('ssLogin')}</p><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button></div>`; return; }
    if(!can()){ app().innerHTML=`<div class="card empty"><h2>${T('ssTitle')}</h2><p>${T('ssOnly')}</p></div>`; return; }
    const base=ls.get('sb.sheet.xlsx',null);
    app().innerHTML=`<div class="pagehead"><span class="eyebrow">${T('ssEyebrow')}</span><h1>${T('ssTitle')}</h1><p class="muted">${T('ssLead')}</p></div>
      <div class="card ss-card"><h3>${T('ssStep1')}</h3>
        <div class="ss-row"><label class="btn pri ss-photo"><input type="file" accept="image/*" hidden onchange="SHEET.photo(this)">${T('ssPhoto')}</label>
          <label class="ss-date">${T('ssDate')} <input type="date" value="${esc(D.date)}" onchange="SHEET.date(this.value)"></label></div>
        <div class="ss-st" id="ss-st"><span class="muted">${T('ssTip')}</span></div></div>
      <div class="card ss-card"><div class="ss-h"><h3>${T('ssStep2')}</h3><div class="ss-tools"><button class="btn sm" onclick="SHEET.addP()">${T('ssAddP')}</button><button class="btn sm" onclick="SHEET.addI()">${T('ssAddI')}</button>${D.players.length?`<button class="btn sm" onclick="SHEET.clear()">${T('ssClear')}</button>`:''}</div></div>
        <p class="muted ss-hint">${T('ssHint')}</p><div class="ss-scroll" id="ss-grid">${grid()}</div></div>
      <div class="card ss-card"><h3>${T('ssStep3')}</h3><div class="ss-scroll" id="ss-sum">${summary()}</div></div>
      <div class="card ss-card"><h3>${T('ssStep4')}</h3>
        <p class="ss-base">${base?T('ssBaseHas')(esc(base.name),new Date(base.at).toLocaleDateString()):T('ssBaseNone')}</p>
        <div class="ss-row"><label class="btn sm"><input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden onchange="SHEET.base(this)">${T(base?'ssReplace':'ssUpload')}</label>
          <button class="btn pri" onclick="SHEET.make()" ${base?'':'disabled'}>${T('ssMake')}</button></div>
        <div class="ss-st" id="ss-xl"></div></div>`;
    names();
  }
  function cellHTML(p,pi,i){
    const c=(p.cells||{})[i]; const k=c&&c.res;
    const cls=!k?'':['1B','2B','3B','HR'].includes(k)?'hit':k==='BB'||k==='SAC'?'bb':k==='E'||k==='FC'?'fc':'out';
    return `<button class="ss-c ${cls}${c&&c.unsure?' uns':''}" onclick="SHEET.edit(${pi},${i})" title="${esc(c&&c.txt||'')}">${k?`<b>${esc(k)}</b>${c.run?'<i class="ss-run">●</i>':''}${c.rbi?`<i class="ss-rbi">${'|'.repeat(Math.min(4,c.rbi))}</i>`:''}`:''}</button>`;
  }
  function grid(){
    // одна колонка: имя как в Excel (подсказки из вкладки Total), можно исправить; имя с бланка — во всплывающей подсказке (17.12.2026)
    let h=`<table class="ss-g"><thead><tr><th class="ss-n">${T('ssXl')}</th>${Array.from({length:D.innings},(_,i)=>`<th>${i+1}</th>`).join('')}</tr></thead><tbody>`;
    D.players.forEach((p,pi)=>{ h+=`<tr><td class="ss-n" title="${esc(T('ssPlayer')+': '+p.name)}"><input list="ss-names" value="${esc(p.xl||p.name)}" onchange="SHEET.px(${pi},this.value)"><button class="ss-del" onclick="SHEET.delP(${pi})" aria-label="×">×</button></td>
      ${Array.from({length:D.innings},(_,i)=>`<td>${cellHTML(p,pi,i+1)}</td>`).join('')}</tr>`; });
    return h+'</tbody></table><datalist id="ss-names"></datalist>';
  }
  function summary(){
    if(!D.players.length) return `<p class="muted">—</p>`;
    let h=`<table class="ss-s"><thead><tr><th>Player</th>${COLS.map(k=>`<th>${k}</th>`).join('')}<th>AVG</th><th>OBP</th><th>SLG</th><th>OPS</th></tr></thead><tbody>`;
    for(const p of D.players){ const s=stat(p), r=rates(s); h+=`<tr><td>${esc(p.xl||p.name)}</td>${COLS.map(k=>`<td>${s[k]||''}</td>`).join('')}<td>${f3(r.AVG)}</td><td>${f3(r.OBP)}</td><td>${f3(r.SLG)}</td><td>${f3(r.OPS)}</td></tr>`; }
    return h+'</tbody></table>';
  }
  function redraw(){ const g=document.getElementById('ss-grid'), s=document.getElementById('ss-sum'); if(g) g.innerHTML=grid(); if(s) s.innerHTML=summary(); names(); save(); }
  async function names(){ const dl=document.getElementById('ss-names'); if(!dl) return; const list=await totalNames(); dl.innerHTML=list.map(n=>`<option value="${esc(n)}">`).join(''); }
  const st=(id,html,cls)=>{ const e=document.getElementById(id); if(e){ e.className='ss-st'+(cls?' '+cls:''); e.innerHTML=html; } };

  /* ---------- редактор клетки ---------- */
  function edit(pi,inn){
    const p=D.players[pi]; if(!p) return; const c=Object.assign({res:'',run:false,rbi:0},(p.cells||{})[inn]||{});
    const {openModal,sheetHead}=ctx();
    openModal(sheetHead(`${esc(p.xl||p.name)} · ${inn} ${T('ssInn')}`)+`<form class="cl-form ss-ed" onsubmit="return SHEET.put(event,${pi},${inn})">
      ${c.txt?`<p class="muted">${T('ssSeen')} <b>${esc(c.txt)}</b></p>`:''}
      <div class="ss-chips">${['',...RES].map(r=>`<label><input type="radio" name="res" value="${r}" ${c.res===r?'checked':''}><span>${r||T('ssNone')}</span></label>`).join('')}</div>
      <label class="ss-chk"><input type="checkbox" name="run" ${c.run?'checked':''}> ${T('ssRun')}</label>
      <label class="ss-rbiin">${T('ssRbi')} <input type="number" name="rbi" min="0" max="4" value="${+c.rbi||0}"></label>
      <button class="btn pri big" type="submit">${T('ssSave')}</button></form>`);
  }
  function put(ev,pi,inn){
    ev.preventDefault(); const f=ev.target, p=D.players[pi]; p.cells=p.cells||{};
    const res=(f.querySelector('input[name=res]:checked')||{}).value||'';
    if(!res) delete p.cells[inn]; else p.cells[inn]={...(p.cells[inn]||{}),res,run:f.run.checked,rbi:Math.max(0,Math.min(4,+f.rbi.value||0)),unsure:false};
    ctx().closeModal(); redraw(); return false;
  }

  /* ---------- распознавание ---------- */
  // обзор всего бланка + 4 увеличенные четверти (с перекрытием) — ИИ уменьшает каждую картинку примерно до 1568 px,
  // и на целом бланке мелкие подписи «1B 2B 3B HR SAC BB» с кружками не читаются (01.12.2026)
  async function shrink(file){
    let img; try{ img=await createImageBitmap(file,{imageOrientation:'from-image'}); }
    catch(e){ img=await new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=URL.createObjectURL(file); }); }
    const W=img.width||img.naturalWidth, H=img.height||img.naturalHeight, MAX=1568;
    const cut=(x,y,w,h,up)=>{ const k=up?MAX/Math.max(w,h):Math.min(1,MAX/Math.max(w,h)), cv=document.createElement('canvas'); cv.width=Math.round(w*k); cv.height=Math.round(h*k);
      const c=cv.getContext('2d'); c.imageSmoothingQuality='high'; c.drawImage(img,x,y,w,h,0,0,cv.width,cv.height); return {data:cv.toDataURL('image/jpeg',.9).split(',')[1],mime:'image/jpeg'}; };
    const out=[cut(0,0,W,H)];
    // четверти отправляем всегда; маленькие фото (например из WhatsApp) увеличиваем — ИИ видит кружки крупнее
    const cw=Math.round(W*.56), ch=Math.round(H*.56);
    for(const [x,y] of [[0,0],[W-cw,0],[0,H-ch],[W-cw,H-ch]]) out.push(cut(x,y,cw,ch,true));
    return out;
  }
  async function photo(inp){
    const f=inp.files&&inp.files[0]; inp.value=''; if(!f) return;
    st('ss-st',`<span class="ss-spin"></span> ${T('ssBusy')}`);
    try{
      const images=await shrink(f), {C}=ctx();
      const {data,error}=await C.sb.functions.invoke('scoresheet',{body:{images}});
      if(error){ let code='def'; try{ const r=error.context; if(r&&r.status===404) code='nofn'; else { const j=await r.json(); code=j.error||'def'; console.warn('[sheet] server',j); if(j.detail||j.stop) window.__ssDetail=(j.stop||'')+' '+(j.detail||''); } }catch(e){ if(/Failed to send|fetch/i.test(error.message||'')) code='nofn'; } throw Object.assign(new Error(code),{code}); }
      if(!data||!data.ok||!data.sheet) throw Object.assign(new Error('parse'),{code:'parse'});
      fill(data.sheet); st('ss-st',T('ssDone'),'ok');
    }catch(e){ console.warn('[sheet]',e); const E=T('ssErr'); st('ss-st',(E[e.code]||E.def)+(window.__ssDetail?`<br><small class="muted">${esc(window.__ssDetail)}</small>`:''),'err'); window.__ssDetail=''; }
  }
  const norm=n=>String(n||'').toLowerCase().replace(/[^a-zа-яёəğıöşüç]/g,'');
  function guessWith(tn){ const N=tn.map(norm);
    return n=>{ const k=norm(n); if(!k) return ''; const saved=NAMES[String(n).trim().toLowerCase()]; if(saved) return saved;
      let i=N.indexOf(k); if(i>=0) return tn[i];
      const pre=N.map((x,j)=>x.startsWith(k)?j:-1).filter(j=>j>=0); if(pre.length===1) return tn[pre[0]];
      return String(n).trim(); }; }
  async function regroup(){ const g=guessWith(await totalNames()); D.players.forEach(p=>{ if(!p.xl||p.xl===p.name.trim()) p.xl=g(p.name); }); save(); }
  async function fill(sh){
    const guess=guessWith(await totalNames());
    D.players=(sh.players||[]).filter(p=>p&&p.name).map(p=>{ const cells={};
      for(const c of p.cells||[]){ const i=+c.inn; if(!i||!RES.includes(c.res)) continue; cells[i]={res:c.res,run:!!c.run,rbi:Math.max(0,Math.min(4,+c.rbi||0)),txt:String(c.txt||'').slice(0,60),unsure:!!c.unsure}; }
      const name=String(p.name).trim(); return {name,xl:guess(name),cells}; });
    D.innings=Math.max(9,+sh.innings||0,...D.players.flatMap(p=>Object.keys(p.cells).map(Number)));
    page();
  }

  /* ---------- Excel (JSZip, правка XML его файла) ---------- */
  const NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main', RNS='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const b64ToBuf=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)), bufToB64=u=>{ let s=''; for(let i=0;i<u.length;i+=32768) s+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); return btoa(s); };
  let jszipP=null; const loadZip=()=>jszipP||(jszipP=window.JSZip?Promise.resolve(window.JSZip):new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='vendor/jszip.min.js'; s.onload=()=>ok(window.JSZip); s.onerror=no; document.head.appendChild(s); }));
  const parse=x=>new DOMParser().parseFromString(x,'application/xml'), ser=d=>new XMLSerializer().serializeToString(d);
  const colIdx=a=>{ let n=0; for(const ch of a.replace(/\d+/g,'')) n=n*26+ch.charCodeAt(0)-64; return n; }, colName=n=>{ let s=''; while(n){ const m=(n-1)%26; s=String.fromCharCode(65+m)+s; n=(n-1-m)/26|0; } return s; };
  async function openBook(buf){
    const JSZip=await loadZip(), zip=await JSZip.loadAsync(buf);
    const wb=parse(await zip.file('xl/workbook.xml').async('string')), rels=parse(await zip.file('xl/_rels/workbook.xml.rels').async('string'));
    const relT={}; for(const r of rels.getElementsByTagName('Relationship')) relT[r.getAttribute('Id')]=r.getAttribute('Target');
    const sheets=[...wb.getElementsByTagNameNS(NS,'sheet')].map(s=>({name:s.getAttribute('name'),rid:s.getAttributeNS(RNS,'id')||s.getAttribute('r:id'),el:s})).map(s=>({...s,path:'xl/'+relT[s.rid].replace(/^\/?xl\//,'')}));
    let ss=[]; const sf=zip.file('xl/sharedStrings.xml');
    if(sf){ const d=parse(await sf.async('string')); ss=[...d.getElementsByTagNameNS(NS,'si')].map(si=>[...si.getElementsByTagNameNS(NS,'t')].map(t=>t.textContent).join('')); }
    return {zip,wb,rels,sheets,ss};
  }
  function cellText(c,ss){ if(!c) return ''; const t=c.getAttribute('t'), v=c.getElementsByTagNameNS(NS,'v')[0];
    if(t==='s') return ss[+(v&&v.textContent)]||''; if(t==='inlineStr') return [...c.getElementsByTagNameNS(NS,'t')].map(x=>x.textContent).join(''); return v?v.textContent:''; }
  const rowsOf=d=>[...d.getElementsByTagNameNS(NS,'row')];
  const cellOf=(row,ref)=>[...row.getElementsByTagNameNS(NS,'c')].find(c=>c.getAttribute('r')===ref);
  async function totalNames(){
    const base=ls.get('sb.sheet.xlsx',null); if(!base) return [];
    if(totalNames.cache&&totalNames.cache.at===base.at) return totalNames.cache.list;
    try{ const B=await openBook(b64ToBuf(base.b64)), T0=B.sheets.find(s=>s.name.toLowerCase()==='total')||B.sheets[0];
      const d=parse(await B.zip.file(T0.path).async('string'));
      const list=rowsOf(d).slice(1).map(r=>cellText(cellOf(r,'A'+r.getAttribute('r')),B.ss).trim()).filter(Boolean);
      totalNames.cache={at:base.at,list}; return list; }catch(e){ return []; }
  }
  const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const sheetName=iso=>{ const [y,m,d]=iso.split('-').map(Number); return `${d}-${MON[m-1]}-${String(y).slice(2)}`; };
  const xesc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const FORM=r=>[`ROUND((E${r}+F${r}+G${r}+H${r})/C${r},3)`,`ROUND((SUM(E${r}:H${r})+J${r}+L${r})/(C${r}+J${r}+K${r}+L${r}),3)`,`ROUND(SUM(E${r},F${r}*2,G${r}*3,H${r}*4)/C${r},3)`,`SUM(O${r}:P${r})`];

  async function build(base,rows,name){
    const B=await openBook(base), {zip,wb,rels,sheets}=B;
    if(sheets.some(s=>s.name===name)) throw Object.assign(new Error('exists'),{code:'exists'});
    const tot=sheets.find(s=>s.name.toLowerCase()==='total')||sheets[0], tpl=sheets.find(s=>s!==tot)||tot;
    // стили берём с листа-образца: заголовок (A1), имя (A2), число (B2), формула (N2)
    const tplX=await zip.file(tpl.path).async('string'), tplD=parse(tplX), tr=rowsOf(tplD);
    const sOf=(ref,def)=>{ const r=tr.find(x=>x.getAttribute('r')===ref.replace(/\D/g,'')); const c=r&&cellOf(r,ref); return c&&c.getAttribute('s')||def; };
    const S={hd:sOf('A1','0'),nm:sOf('A2','0'),num:sOf('B2','0'),fm:sOf('N2','0')};
    const cols=(tplX.match(/<cols>[\s\S]*?<\/cols>/)||[''])[0], hr=(tplX.match(/<row r="1"[^>]*\sht="([\d.]+)"/)||[])[1]||'18';
    const HEAD=['Player',...COLS,'AVG','OBP','SLG','OPS'];
    let sd=`<row r="1" spans="1:17" ht="${hr}" customHeight="1">`+HEAD.map((h,i)=>`<c r="${colName(i+1)}1" s="${S.hd}" t="inlineStr"><is><t>${h}</t></is></c>`).join('')+'</row>';
    rows.forEach((p,i)=>{ const r=i+2, s=p.s; sd+=`<row r="${r}" spans="1:17"><c r="A${r}" s="${S.nm}" t="inlineStr"><is><t>${xesc(p.xl)}</t></is></c>`+
      COLS.map((k,j)=>`<c r="${colName(j+2)}${r}" s="${S.num}"${s[k]?`><v>${s[k]}</v></c>`:'/>'}`).join('')+FORM(r).map((f,j)=>`<c r="${colName(j+14)}${r}" s="${S.fm}"><f>${f}</f></c>`).join('')+'</row>'; });
    const newX=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="${NS}" xmlns:r="${RNS}"><sheetPr><tabColor rgb="FFFF0000"/></sheetPr><dimension ref="A1:Q${rows.length+1}"/><sheetViews><sheetView tabSelected="1" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/>${cols}<sheetData>${sd}</sheetData><pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>`;
    // Total: прибавить цифры; новые игроки — новые строки со стилем строки 2
    const tX=await zip.file(tot.path).async('string'), tD=parse(tX), sdEl=tD.getElementsByTagNameNS(NS,'sheetData')[0];
    let trs=rowsOf(tD); const r2=trs.find(x=>x.getAttribute('r')==='2'), st2={};
    if(r2) for(const c of r2.getElementsByTagNameNS(NS,'c')) st2[colIdx(c.getAttribute('r'))]=c.getAttribute('s');
    const byName={}; let last=1;
    for(const r of trs){ const n=+r.getAttribute('r'), nm=cellText(cellOf(r,'A'+n),B.ss).trim(); if(nm&&n>1){ byName[nm.toLowerCase()]=r; last=Math.max(last,n); } }
    const mk=(tag)=>tD.createElementNS(NS,tag);
    const setNum=(row,ref,val,s)=>{ let c=cellOf(row,ref); if(!c){ c=mk('c'); c.setAttribute('r',ref); if(s) c.setAttribute('s',s); insertCell(row,c); }
      c.removeAttribute('t'); while(c.firstChild) c.removeChild(c.firstChild); if(val){ const v=mk('v'); v.textContent=String(val); c.appendChild(v); } };
    const insertCell=(row,c)=>{ const n=colIdx(c.getAttribute('r')); const after=[...row.getElementsByTagNameNS(NS,'c')].find(x=>colIdx(x.getAttribute('r'))>n); row.insertBefore(c,after||null); };
    const dropCache=row=>{ for(const c of row.getElementsByTagNameNS(NS,'c')){ if(c.getElementsByTagNameNS(NS,'f')[0]){ const v=c.getElementsByTagNameNS(NS,'v')[0]; if(v) c.removeChild(v); } } };
    for(const p of rows){
      let row=byName[p.xl.trim().toLowerCase()];
      if(row){ const n=row.getAttribute('r'); COLS.forEach((k,j)=>{ const ref=colName(j+2)+n, old=+cellText(cellOf(row,ref),B.ss)||0; setNum(row,ref,old+(p.s[k]||0),st2[j+2]); }); dropCache(row); continue; }
      last++; const n=String(last); row=trs.find(x=>x.getAttribute('r')===n);
      if(!row){ row=mk('row'); row.setAttribute('r',n); const after=trs.find(x=>+x.getAttribute('r')>last); sdEl.insertBefore(row,after||null); trs=rowsOf(tD); }
      while(row.firstChild) row.removeChild(row.firstChild); row.setAttribute('spans','1:17');
      const a=mk('c'); a.setAttribute('r','A'+n); a.setAttribute('s',st2[1]||S.nm); a.setAttribute('t','inlineStr'); const is=mk('is'), t=mk('t'); t.textContent=p.xl; is.appendChild(t); a.appendChild(is); row.appendChild(a);
      COLS.forEach((k,j)=>{ const c=mk('c'); c.setAttribute('r',colName(j+2)+n); c.setAttribute('s',st2[j+2]||S.num); if(p.s[k]){ const v=mk('v'); v.textContent=String(p.s[k]); c.appendChild(v); } row.appendChild(c); });
      FORM(n).forEach((f,j)=>{ const c=mk('c'); c.setAttribute('r',colName(j+14)+n); c.setAttribute('s',st2[j+14]||S.fm); const fe=mk('f'); fe.textContent=f; c.appendChild(fe); row.appendChild(c); });
      byName[p.xl.trim().toLowerCase()]=row;
    }
    const dim=tD.getElementsByTagNameNS(NS,'dimension')[0]; if(dim){ const m=/:([A-Z]+)(\d+)/.exec(dim.getAttribute('ref')||''); const lc=m?Math.max(colIdx(m[1]),17):17, lr=Math.max(m?+m[2]:1,last); dim.setAttribute('ref',`A1:${colName(lc)}${lr}`); }
    zip.file(tot.path,ser(tD).replace(/ tabSelected="1"/g,''));
    for(const s of sheets) if(s!==tot){ const x=await zip.file(s.path).async('string'); zip.file(s.path,x.replace(/ tabSelected="1"/g,'')); }
    // новый лист: файл, связь, тип, место сразу после Total, активная вкладка, пересчёт формул при открытии
    let k=1; while(zip.file(`xl/worksheets/sheet${k}.xml`)) k++; const path=`xl/worksheets/sheet${k}.xml`; zip.file(path,newX);
    const R=rels.documentElement, ids=[...rels.getElementsByTagName('Relationship')].map(r=>+(r.getAttribute('Id')||'').replace(/\D/g,'')||0);
    const rid='rId'+(Math.max(0,...ids)+1), rel=rels.createElementNS(R.namespaceURI,'Relationship');
    rel.setAttribute('Id',rid); rel.setAttribute('Type','http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet'); rel.setAttribute('Target',`worksheets/sheet${k}.xml`); R.appendChild(rel);
    for(const r of [...rels.getElementsByTagName('Relationship')]) if(/calcChain/.test(r.getAttribute('Type'))) R.removeChild(r);
    zip.remove('xl/calcChain.xml'); zip.file('xl/_rels/workbook.xml.rels',ser(rels));
    const ct=parse(await zip.file('[Content_Types].xml').async('string')), CT=ct.documentElement, ov=ct.createElementNS(CT.namespaceURI,'Override');
    ov.setAttribute('PartName','/'+path); ov.setAttribute('ContentType','application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml'); CT.appendChild(ov);
    for(const o of [...ct.getElementsByTagName('Override')]) if(/calcChain/.test(o.getAttribute('PartName'))) CT.removeChild(o);
    zip.file('[Content_Types].xml',ser(ct));
    const sh=wb.createElementNS(NS,'sheet'), maxId=Math.max(0,...sheets.map(s=>+s.el.getAttribute('sheetId')||0));
    sh.setAttribute('name',name); sh.setAttribute('sheetId',String(maxId+1)); sh.setAttributeNS(RNS,'r:id',rid);
    tot.el.parentNode.insertBefore(sh,tot.el.nextSibling);
    const pos=[...wb.getElementsByTagNameNS(NS,'sheet')].indexOf(sh), bv=wb.getElementsByTagNameNS(NS,'workbookView')[0]; if(bv){ bv.setAttribute('activeTab',String(pos)); bv.removeAttribute('firstSheet'); }
    let cp=wb.getElementsByTagNameNS(NS,'calcPr')[0]; if(!cp){ cp=wb.createElementNS(NS,'calcPr'); const ext=wb.getElementsByTagNameNS(NS,'extLst')[0]; wb.documentElement.insertBefore(cp,ext||null); } cp.setAttribute('fullCalcOnLoad','1');
    zip.file('xl/workbook.xml',ser(wb));
    return await zip.generateAsync({type:'uint8array',compression:'DEFLATE'});
  }
  async function base(inp){
    const f=inp.files&&inp.files[0]; inp.value=''; if(!f) return;
    try{ const buf=new Uint8Array(await f.arrayBuffer()); await openBook(buf);
      if(!ls.set('sb.sheet.xlsx',{name:f.name,at:Date.now(),b64:bufToB64(buf)})) throw new Error('storage');
      totalNames.cache=null; await regroup(); page(); }
    catch(e){ console.warn('[sheet]',e); st('ss-xl',T('ssXlErr'),'err'); }
  }
  async function make(){
    const b=ls.get('sb.sheet.xlsx',null); if(!b) return;
    const rows=D.players.filter(p=>Object.keys(p.cells||{}).length).map(p=>({xl:(p.xl||p.name).trim(),s:stat(p)}));
    if(!rows.length){ st('ss-xl',T('ssNoRows'),'err'); return; }
    const name=sheetName(D.date);
    try{
      const out=await build(b64ToBuf(b.b64),rows,name);
      D.players.forEach(p=>{ if(p.xl&&p.name.trim()) NAMES[p.name.trim().toLowerCase()]=p.xl.trim(); }); ls.set('sb.sheet.names',NAMES);
      ls.set('sb.sheet.xlsx.prev',b); ls.set('sb.sheet.xlsx',{name:b.name,at:Date.now(),b64:bufToB64(out)}); totalNames.cache=null;
      const url=URL.createObjectURL(new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
      const a=document.createElement('a'); a.href=url; a.download=b.name||'Stat.xlsx'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
      st('ss-xl',T('ssMade'),'ok');
    }catch(e){ console.warn('[sheet]',e); st('ss-xl',e.code==='exists'?T('ssExists')(name):T('ssXlErr'),'err'); }
  }

  window.SHEET={photo,edit,put,base,make,
    date:v=>{ D.date=v||lastSunday(); save(); },
    pn:(i,v)=>{ D.players[i].name=v; save(); }, px:(i,v)=>{ const q=D.players[i]; q.xl=v; if(!q.name.trim()) q.name=v; redraw(); },
    addP:()=>{ D.players.push({name:'',xl:'',cells:{}}); redraw(); }, addI:()=>{ D.innings=Math.min(15,D.innings+1); redraw(); },
    delP:i=>{ if(confirm(T('ssDelP'))){ D.players.splice(i,1); redraw(); } },
    clear:()=>{ if(confirm(T('ssClearQ'))){ D={date:lastSunday(),innings:9,players:[]}; save(); page(); } },
    _build:build,_stat:stat};
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).sheet=page;
})();
;
/* ==== dues.js ==== */
/* «Взносы» (04.12.2026) — учёт месячных взносов для Сергея Молчанова (казначей) и админа.
   Месяц ◀ ▶, список игроков, оплата одним нажатием (+20 / +30 / своя сумма), отмена ошибочной записи,
   итог за месяц, текст для WhatsApp в его привычном формате («Пярвиз +20 ➕») и таблица за год.
   Данные — таблица dues в Supabase (schema.sql 6n): видят и меняют только казначей и админ; игрок видит только свои взносы. */
(function(){
  const TREASURERS=['sergey-molchanov'];
  // никогда не сдают взносы (дети и др., просьба Сергея 13.12.2026) — в списках не показываем, если за ними нет записи
  const NO_DUES=['farhad-eyvazov','rasul-4','rasul-21','emilien','sabir-talibov','emil'];
  const L={
    ru:{duNav:'Взносы',duEyebrow:'Казна',duTitle:'Взносы',duLead:'Отмечайте, кто заплатил за месяц. Нажмите на сумму — запись сохранится сразу. Ошибочную запись можно удалить нажатием на неё.',
      duPaid:(n,t)=>`Оплатили <b>${n}</b> из ${t}`,duSum:s=>`Собрано <b>${s} ₼</b>`,duSearch:'Поиск игрока',duOnlyDebt:'Только кто не платил',duOther:'Другая сумма',duOtherQ:'Сумма взноса, ₼',duDelQ:(n,a)=>`Удалить запись: ${n} — ${a} ₼?`,
      duWa:'📋 Текст для WhatsApp',duCopied:'Скопировано — вставьте в WhatsApp',duWaHead:m=>`Взносы за ${m}:`,duWaTotal:(s,n)=>`Итого: ${s} ₼ (${n} чел.)`,duWaDebt:'Ещё не оплатили:',
      duYear:'Год',duMonth:'Месяц',duTotal:'Итого',duOnly:'Эта страница — для казначея.',duLogin:'Войдите, чтобы открыть страницу.',duOff:'Учёт взносов ещё не включён: админ должен выполнить SQL (раздел 6n).',duErr:'Не удалось сохранить. Проверьте интернет и попробуйте ещё раз.',
      duAmounts:'Кнопки сумм',duAmountsQ:'Суммы для быстрых кнопок через запятую, ₼',duBank:'В кассе сейчас',duBankEdit:'Изменить сумму',duBankQ:'Сколько сейчас денег в кассе, ₼?',duBankNoteQ:'Комментарий (необязательно), например: купили мячи',duBankNone:'Сумма ещё не указана',duBankUpd:(d,n)=>`обновлено ${d}${n?' · '+n:''}`,duBankHist:'История',duBankGroup:'Касса группы',duExp:'Расходы',duExpAdd:'− Расход',duExpAmtQ:'Сколько потратили, ₼?',duExpWhatQ:'На что? Например: мячи, аренда поля',duExpDelQ:(w,a)=>`Удалить расход: ${w} — ${a} ₼?`,duExpNone:'Расходов пока нет.',duExpLast:'Последние расходы',duCalc:(a,d,i,o,b)=>`${a} ₼ на ${d} + ${i} ₼ взносы − ${o} ₼ расходы = <b>${b} ₼</b>`,duSpentY:s=>`Потрачено за год: <b>${s} ₼</b>`,duMine:'Мои взносы',duMineNone:'Пока нет записей о взносах.',duDay:'День',duDayLead:'Взносы за игру: выберите день и отметьте, кто сдал. Здесь же видно всё, что отметили в этот день во вкладке «Месяц». Всё сразу попадает и в месяц, и в кассу.',duDayPaid:(n)=>`Сдали <b>${n}</b>`,duDayGames:'Игры',duDayOnlyPl:'Только кто играл в этот день',duWaHeadDay:d=>`Взносы за игру ${d}:`,duDayOff:'Чтобы отмечать взносы по дням, админ должен выполнить SQL (раздел 6s).',duDayTag:'за игру',duMonTag:m=>`за ${m}`},
    az:{duNav:'Üzvlük haqları',duEyebrow:'Xəzinə',duTitle:'Üzvlük haqları',duLead:'Ay üzrə kimin ödədiyini qeyd edin. Məbləğə basın — qeyd dərhal saxlanılır. Səhv qeydi üzərinə basaraq silmək olar.',
      duPaid:(n,t)=>`Ödəyib: <b>${n}</b> / ${t}`,duSum:s=>`Toplanıb <b>${s} ₼</b>`,duSearch:'Oyunçu axtar',duOnlyDebt:'Yalnız ödəməyənlər',duOther:'Başqa məbləğ',duOtherQ:'Məbləğ, ₼',duDelQ:(n,a)=>`Qeyd silinsin: ${n} — ${a} ₼?`,
      duWa:'📋 WhatsApp üçün mətn',duCopied:'Kopyalandı — WhatsApp-a yapışdırın',duWaHead:m=>`${m} üzvlük haqları:`,duWaTotal:(s,n)=>`Cəmi: ${s} ₼ (${n} nəfər)`,duWaDebt:'Hələ ödəməyənlər:',
      duYear:'İl',duMonth:'Ay',duTotal:'Cəmi',duOnly:'Bu səhifə xəzinədar üçündür.',duLogin:'Səhifəni açmaq üçün daxil olun.',duOff:'Hələ aktiv deyil: admin SQL-i (6n bölməsi) icra etməlidir.',duErr:'Saxlamaq alınmadı. İnterneti yoxlayıb yenidən cəhd edin.',
      duAmounts:'Məbləğ düymələri',duAmountsQ:'Sürətli düymələr üçün məbləğlər vergüllə, ₼',duBank:'Kassada indi',duBankEdit:'Məbləği dəyiş',duBankQ:'Kassada indi nə qədər pul var, ₼?',duBankNoteQ:'Şərh (istəyə görə), məsələn: top alındı',duBankNone:'Məbləğ hələ göstərilməyib',duBankUpd:(d,n)=>`yenilənib ${d}${n?' · '+n:''}`,duBankHist:'Tarixçə',duBankGroup:'Qrupun kassası',duExp:'Xərclər',duExpAdd:'− Xərc',duExpAmtQ:'Nə qədər xərcləndi, ₼?',duExpWhatQ:'Nəyə? Məsələn: top, meydan icarəsi',duExpDelQ:(w,a)=>`Xərc silinsin: ${w} — ${a} ₼?`,duExpNone:'Hələ xərc yoxdur.',duExpLast:'Son xərclər',duCalc:(a,d,i,o,b)=>`${d} tarixinə ${a} ₼ + ${i} ₼ ödəniş − ${o} ₼ xərc = <b>${b} ₼</b>`,duSpentY:s=>`İl üzrə xərc: <b>${s} ₼</b>`,duMine:'Mənim ödənişlərim',duMineNone:'Hələ ödəniş qeydi yoxdur.',duDay:'Gün',duDayLead:'Oyun üzrə ödənişlər: günü seçin və kimin verdiyini qeyd edin. Bu ödənişlər həm aya, həm kassaya düşür.',duDayPaid:(n)=>`Ödəyib: <b>${n}</b>`,duDayGames:'Oyunlar',duDayOnlyPl:'Yalnız həmin gün oynayanlar',duWaHeadDay:d=>`${d} oyunu üzrə ödənişlər:`,duDayOff:'Gün üzrə qeyd üçün admin SQL-i (6s bölməsi) icra etməlidir.',duDayTag:'oyun üçün',duMonTag:m=>`${m} üçün`},
    en:{duNav:'Dues',duEyebrow:'Treasury',duTitle:'Monthly dues',duLead:'Mark who paid for the month. Tap an amount — it is saved at once. Tap a record to delete a mistake.',
      duPaid:(n,t)=>`Paid: <b>${n}</b> of ${t}`,duSum:s=>`Collected <b>${s} ₼</b>`,duSearch:'Search player',duOnlyDebt:'Only unpaid',duOther:'Other amount',duOtherQ:'Amount, ₼',duDelQ:(n,a)=>`Delete record: ${n} — ${a} ₼?`,
      duWa:'📋 Text for WhatsApp',duCopied:'Copied — paste it into WhatsApp',duWaHead:m=>`Dues for ${m}:`,duWaTotal:(s,n)=>`Total: ${s} ₼ (${n} players)`,duWaDebt:'Not paid yet:',
      duYear:'Year',duMonth:'Month',duTotal:'Total',duOnly:'This page is for the treasurer.',duLogin:'Sign in to open this page.',duOff:'Dues are not enabled yet: the admin must run the SQL (section 6n).',duErr:'Could not save. Check the connection and try again.',
      duAmounts:'Amount buttons',duAmountsQ:'Quick button amounts, comma-separated, ₼',duBank:'In the kitty now',duBankEdit:'Change amount',duBankQ:'How much money is in the kitty now, ₼?',duBankNoteQ:'Comment (optional), e.g. bought balls',duBankNone:'Amount not set yet',duBankUpd:(d,n)=>`updated ${d}${n?' · '+n:''}`,duBankHist:'History',duBankGroup:'Group kitty',duExp:'Expenses',duExpAdd:'− Expense',duExpAmtQ:'How much was spent, ₼?',duExpWhatQ:'On what? E.g. balls, field rent',duExpDelQ:(w,a)=>`Delete expense: ${w} — ${a} ₼?`,duExpNone:'No expenses yet.',duExpLast:'Latest expenses',duCalc:(a,d,i,o,b)=>`${a} ₼ on ${d} + ${i} ₼ dues − ${o} ₼ spent = <b>${b} ₼</b>`,duSpentY:s=>`Spent this year: <b>${s} ₼</b>`,duMine:'My dues',duMineNone:'No dues records yet.',duDay:'Day',duDayLead:'Per-game dues: pick the day and mark who paid. These also count toward the month and the kitty.',duDayPaid:(n)=>`Paid: <b>${n}</b>`,duDayGames:'Games',duDayOnlyPl:'Only who played that day',duWaHeadDay:d=>`Dues for the game on ${d}:`,duDayOff:'To record dues by day, the admin must run the SQL (section 6s).',duDayTag:'per game',duMonTag:m=>`for ${m}`}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const ctx=()=>CL.ctx(), esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
  function can(){ try{ const c=ctx(); return !!c.C.user&&(c.isAdmin()||TREASURERS.includes((c.C.profile||{}).player_id)); }catch(e){ return false; } }
  window.DUES_OK=can;

  const now=new Date(); let M={y:now.getFullYear(),m:now.getMonth()}, view=ls.get('sb.dues.view','month'), q='', onlyDebt=false;
  let rows=[], loadedY=null, off=false, bank=[], K=null, exps=[], noDay=false, onlyPl=true;
  const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  let D=iso(now);
  const AM=()=>ls.get('sb.dues.amounts',[20,30]);
  const mKey=(y,m)=>`${y}-${String(m+1).padStart(2,'0')}-01`;
  const mName=(y,m)=>new Date(y,m,1).toLocaleDateString(LANG==='az'?'az-Latn-AZ':LANG==='en'?'en-GB':'ru-RU',{month:'long',year:'numeric'});
  const mShortY=k=>new Date(+k.slice(0,4),+k.slice(5,7)-1,1).toLocaleDateString(LANG==='az'?'az-Latn-AZ':LANG==='en'?'en-GB':'ru-RU',{month:'long'});
  const mShort=m=>new Date(2026,m,1).toLocaleDateString(LANG==='az'?'az-Latn-AZ':LANG==='en'?'en-GB':'ru-RU',{month:'short'}).replace('.','');
  const fmt=n=>(Math.round(n*100)/100).toString().replace('.',',');
  const plist=(keep)=>Object.values(S.players||{}).filter(p=>!p.hidden&&(!NO_DUES.includes(p.id)||(keep&&keep[p.id]))).sort((a,b)=>(first(a)+' '+last(a)).localeCompare(first(b)+' '+last(b),LANG));
  const pname=p=>(first(p)+' '+last(p)).trim();

  async function load(y,force){
    if(!force&&loadedY===y) return; const {C}=ctx();
    let {data,error}=await C.sb.from('dues').select('id,player_id,month,day,amount,created_at').gte('month',`${y}-01-01`).lte('month',`${y}-12-01`).order('created_at');
    if(error&&/day/.test(error.message||'')){ noDay=true; ({data,error}=await C.sb.from('dues').select('id,player_id,month,amount,created_at').gte('month',`${y}-01-01`).lte('month',`${y}-12-01`).order('created_at')); }
    if(error){ console.warn('[dues]',error); off=/relation|does not exist|schema cache/i.test(error.message||''); rows=[]; loadedY=null; return; }
    off=false; rows=data||[]; loadedY=y;
  }
  // касса: каждая правка суммы — новая строка treasury_log, текущая сумма = последняя строка (история видна)
  // касса = последняя сумма, вписанная казначеем, + взносы после неё − расходы после неё (функция kitty() в базе, 6p)
  async function loadBank(){ const {C}=ctx();
    const [h,k,e]=await Promise.all([
      C.sb.from('treasury_log').select('id,amount,note,created_at,created_by').order('created_at',{ascending:false}).limit(6),
      C.sb.rpc('kitty'),
      C.sb.from('expenses').select('id,amount,what,spent_on,created_at,created_by').order('spent_on',{ascending:false}).order('created_at',{ascending:false}).limit(200)]);
    bank=h.error?null:(h.data||[]); K=k.error?null:((k.data&&k.data[0])||k.data||null); exps=e.error?[]:(e.data||[]); return bank; }
  const dmy=d=>new Date(d).toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'2-digit',month:'2-digit',year:'numeric'});
  const dm=d=>new Date(d).toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'2-digit',month:'2-digit'});
  const who=id=>{ try{ const pr=ctx().C.profiles[id]; return pr?pr.display_name:''; }catch(e){ return ''; } };
  function bankHTML(edit){
    if(bank===null) return '';
    const cur=bank[0], bal=K&&K.balance!=null?+K.balance:(cur?+cur.amount:null);
    const calc=K&&cur&&(+K.dues_in||+K.spent)?`<span class="muted du-bank-u">${T('duCalc')(fmt(+cur.amount),dm(cur.created_at),fmt(+K.dues_in||0),fmt(+K.spent||0),fmt((+cur.amount)+(+K.dues_in||0)-(+K.spent||0)))}</span>`:'';
    const last=!edit&&exps.length?`<div class="du-bank-h du-exp-last"><b>${T('duExpLast')}</b>${exps.slice(0,3).map(x=>`<div>−${fmt(+x.amount)} ₼ · ${esc(x.what)} · ${dm(x.spent_on)}</div>`).join('')}</div>`:'';
    return `<div class="card du-bank"><div class="du-bank-t"><span class="du-bank-l">💰 ${T(edit?'duBank':'duBankGroup')}</span>
      <b class="du-bank-v">${bal!=null?fmt(bal)+' ₼':`<small class="muted">${T('duBankNone')}</small>`}</b>
      ${cur?`<span class="muted du-bank-u">${T('duBankUpd')(dmy(cur.created_at),esc(cur.note||''))}</span>`:''}${calc}</div>
      ${edit?`<div class="du-bank-b"><button class="btn sm" onclick="DUES.exp()">${T('duExpAdd')}</button><button class="btn sm pri" onclick="DUES.bank()">${T('duBankEdit')}</button></div>`:''}
      ${edit&&bank.length>1?`<details class="du-bank-h"><summary>${T('duBankHist')}</summary>${bank.slice(1).map(r=>`<div><b>${fmt(+r.amount)} ₼</b> · ${dmy(r.created_at)}${r.note?' · '+esc(r.note):''}${who(r.created_by)?' · '+esc(who(r.created_by)):''}</div>`).join('')}</details>`:''}${last}</div>`;
  }
  function expHTML(){
    const y=exps.filter(x=>x.spent_on.slice(0,4)===String(M.y)), tot=y.reduce((a,x)=>a+(+x.amount),0);
    return `<div class="card du-card"><div class="du-mon"><button class="btn sm" onclick="DUES.yr(-1)">‹</button><h2>${M.y}</h2><button class="btn sm" onclick="DUES.yr(1)">›</button></div>
      <div class="du-sum"><span>${T('duSpentY')(fmt(tot))}</span><button class="btn sm pri" onclick="DUES.exp()">${T('duExpAdd')}</button></div>
      ${y.length?`<div class="du-list du-exps">${y.map(x=>`<div class="du-erow"><span class="du-edate">${dm(x.spent_on)}</span><span class="du-ewhat">${esc(x.what)}${who(x.created_by)?` <small class="muted">· ${esc(who(x.created_by))}</small>`:''}</span><b class="du-eamt">−${fmt(+x.amount)} ₼</b><button class="du-edel" onclick="DUES.expDel(${x.id})" aria-label="✕">✕</button></div>`).join('')}</div>`:`<p class="muted">${T('duExpNone')}</p>`}</div>`;
  }
  const monthRows=()=>rows.filter(r=>r.month===mKey(M.y,M.m));
  const sumBy=(list)=>{ const o={}; for(const r of list) o[r.player_id]=(o[r.player_id]||0)+(+r.amount); return o; };

  async function page(){
    const c=ctx(); c.C.page='dues';
    if(!c.C.ready&&!c.C.failed){ app().innerHTML='<div class="loading">…</div>'; return; }
    if(!c.C.user){ app().innerHTML=`<div class="card empty"><h2>${T('duTitle')}</h2><p>${T('duLogin')}</p><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button></div>`; return; }
    if(!can()){ app().innerHTML=`<div class="card empty"><h2>${T('duTitle')}</h2><p>${T('duOnly')}</p></div>`; return; }
    await Promise.all([load(M.y),loadBank()]); draw();
  }
  function draw(){
    if(location.hash.slice(1)!=='dues') return;
    const head=`<div class="pagehead"><span class="eyebrow">${T('duEyebrow')}</span><h1>${T('duTitle')}</h1><p class="muted">${T('duLead')}</p></div>`;
    if(off){ app().innerHTML=head+`<div class="card empty"><p>${T('duOff')}</p></div>`; return; }
    const tabs=`<div class="du-tabs"><button class="${view==='day'?'on':''}" onclick="DUES.view('day')">${T('duDay')}</button><button class="${view==='month'?'on':''}" onclick="DUES.view('month')">${T('duMonth')}</button><button class="${view==='year'?'on':''}" onclick="DUES.view('year')">${T('duYear')}</button><button class="${view==='exp'?'on':''}" onclick="DUES.view('exp')">${T('duExp')}</button></div>`;
    app().innerHTML=head+bankHTML(true)+tabs+(view==='day'?dayHTML():view==='month'?monthHTML():view==='year'?yearHTML():expHTML());
  }
  function monthHTML(){
    const mr=monthRows(), by=sumBy(mr), P=plist(by), paid=P.filter(p=>by[p.id]).length, total=mr.reduce((a,r)=>a+(+r.amount),0);
    const k=q.trim().toLowerCase();
    const list=P.filter(p=>(!k||pname(p).toLowerCase().includes(k)||(p.first+' '+p.last).toLowerCase().includes(k))&&(!onlyDebt||!by[p.id]));
    const am=AM();
    return `<div class="card du-card">
      <div class="du-mon"><button class="btn sm" onclick="DUES.mon(-1)" aria-label="‹">‹</button><h2>${esc(mName(M.y,M.m))}</h2><button class="btn sm" onclick="DUES.mon(1)" aria-label="›">›</button></div>
      <div class="du-sum"><span>${T('duPaid')(paid,P.length)}</span><span>${T('duSum')(fmt(total))}</span></div>
      <div class="du-bar"><i style="width:${P.length?Math.round(paid/P.length*100):0}%"></i></div>
      <div class="du-tools"><input type="search" placeholder="${T('duSearch')}" value="${esc(q)}" oninput="DUES.q(this.value)">
        <label class="du-chk"><input type="checkbox" ${onlyDebt?'checked':''} onchange="DUES.debt(this.checked)"> ${T('duOnlyDebt')}</label>
        <button class="btn sm pri" onclick="DUES.wa()">${T('duWa')}</button><button class="btn sm" onclick="DUES.amounts()" title="${T('duAmounts')}">⚙︎</button></div>
      <div class="du-list">${list.map(p=>{ const mine=mr.filter(r=>r.player_id===p.id);
        return `<div class="du-row${by[p.id]?' paid':''}">${av(p,'s')}<div class="du-nm"><b>${esc(pname(p))}</b>${mine.length?`<div class="du-recs">${mine.map(r=>`<button class="du-rec${r.day?' d':''}" onclick="DUES.del(${r.id})" title="${r.day?T('duDayTag'):''}">+${fmt(+r.amount)} ₼ <small>${r.day?'⚾ '+dm(r.day+'T12:00'):new Date(r.created_at).toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'2-digit',month:'2-digit'})}</small> ✕</button>`).join('')}</div>`:''}</div>
          <div class="du-btns">${am.map(a=>`<button class="btn sm" onclick="DUES.pay('${p.id}',${a})">+${a}</button>`).join('')}<button class="btn sm" onclick="DUES.payQ('${p.id}')">…</button></div>
          <span class="du-mark">${by[p.id]?'✓':''}</span></div>`; }).join('')}</div></div>`;
  }
  // ---- День (взносы за игру) ----
  const gameDays=()=>[...new Set((S.games||[]).map(g=>g.date).filter(Boolean))].sort().reverse();
  // за день: взносы за игру этого дня + обычные (месячные) взносы, отмеченные в этот день
  const dayRows=()=>rows.filter(r=>r.day?r.day===D:iso(new Date(r.created_at))===D);
  function dayHTML(){
    if(noDay) return `<div class="card empty"><p>${T('duDayOff')}</p></div>`;
    const dr=dayRows(), by=sumBy(dr), total=dr.reduce((a,r)=>a+(+r.amount),0);
    const g=(S.games||[]).find(x=>x.date===D), played=new Set(g?(g.box||[]).map(b=>b.player):[]);
    let P=plist(by); if(g&&onlyPl) P=P.filter(p=>played.has(p.id)||by[p.id]);
    const k=q.trim().toLowerCase(); const list=P.filter(p=>!k||pname(p).toLowerCase().includes(k)||(p.first+' '+p.last).toLowerCase().includes(k));
    const chips=gameDays().slice(0,5).map(d=>`<button class="du-dchip${d===D?' on':''}" onclick="DUES.day('${d}')">${dm(d+'T12:00')}</button>`).join('');
    const am=AM();
    return `<div class="card du-card"><p class="muted du-dlead">${T('duDayLead')}</p>
      <div class="du-mon"><button class="btn sm" onclick="DUES.dstep(-1)" aria-label="‹">‹</button><input type="date" class="du-date" value="${D}" onchange="DUES.day(this.value)"><button class="btn sm" onclick="DUES.dstep(1)" aria-label="›">›</button></div>
      ${chips?`<div class="du-dchips"><span class="muted">${T('duDayGames')}:</span>${chips}</div>`:''}
      <div class="du-sum"><span>${T('duDayPaid')(Object.keys(by).length)}</span><span>${T('duSum')(fmt(total))}</span></div>
      <div class="du-tools"><input type="search" placeholder="${T('duSearch')}" value="${esc(q)}" oninput="DUES.q(this.value)">
        ${g?`<label class="du-chk"><input type="checkbox" ${onlyPl?'checked':''} onchange="DUES.onlyPl(this.checked)"> ${T('duDayOnlyPl')}</label>`:''}
        <button class="btn sm pri" onclick="DUES.wa(true)">${T('duWa')}</button><button class="btn sm" onclick="DUES.amounts()" title="${T('duAmounts')}">⚙︎</button></div>
      <div class="du-list">${list.map(p=>{ const mine=dr.filter(r=>r.player_id===p.id);
        return `<div class="du-row${by[p.id]?' paid':''}">${av(p,'s')}<div class="du-nm"><b>${esc(pname(p))}</b>${mine.length?`<div class="du-recs">${mine.map(r=>`<button class="du-rec${r.day?'':' m'}" onclick="DUES.del(${r.id})">+${fmt(+r.amount)} ₼${r.day?'':` <small>${T('duMonTag')(esc(mShortY(r.month)))}</small>`} ✕</button>`).join('')}</div>`:''}</div>
          <div class="du-btns">${am.map(a=>`<button class="btn sm" onclick="DUES.pay('${p.id}',${a},true)">+${a}</button>`).join('')}<button class="btn sm" onclick="DUES.payQ('${p.id}',true)">…</button></div>
          <span class="du-mark">${by[p.id]?'✓':''}</span></div>`; }).join('')}</div></div>`;
  }
  async function setDay(d){ if(!/^\d{4}-\d\d-\d\d$/.test(d||'')) return; D=d; const y=+d.slice(0,4); if(y!==M.y){ M.y=y; await load(y); } M.m=+d.slice(5,7)-1; draw(); }
  function yearHTML(){
    const P=plist(sumBy(rows)), cell={}; for(const r of rows){ const m=+r.month.slice(5,7)-1; cell[r.player_id+'|'+m]=(cell[r.player_id+'|'+m]||0)+(+r.amount); }
    const colT=Array(12).fill(0); let all=0;
    const body=P.map(p=>{ let t=0; const tds=Array.from({length:12},(_,m)=>{ const v=cell[p.id+'|'+m]||0; t+=v; colT[m]+=v; return `<td class="${v?'y':''}">${v?fmt(v):''}</td>`; }).join(''); all+=t;
      return `<tr><th>${esc(pname(p))}</th>${tds}<td class="t">${t?fmt(t):''}</td></tr>`; }).join('');
    return `<div class="card du-card"><div class="du-mon"><button class="btn sm" onclick="DUES.yr(-1)">‹</button><h2>${M.y}</h2><button class="btn sm" onclick="DUES.yr(1)">›</button></div>
      <div class="du-scroll"><table class="du-y"><thead><tr><th></th>${Array.from({length:12},(_,m)=>`<th>${esc(mShort(m))}</th>`).join('')}<th>${T('duTotal')}</th></tr></thead><tbody>${body}</tbody>
      <tfoot><tr><th>${T('duTotal')}</th>${colT.map(v=>`<td>${v?fmt(v):''}</td>`).join('')}<td class="t">${fmt(all)}</td></tr></tfoot></table></div></div>`;
  }

  async function pay(pid,amount,byDay){
    const {C,toast}=ctx(); amount=Math.round(+amount*100)/100; if(!(amount>0&&amount<=1000)) return;
    const rec=byDay?{player_id:pid,month:D.slice(0,8)+'01',day:D,amount}:{player_id:pid,month:mKey(M.y,M.m),amount};
    const {data,error}=await C.sb.from('dues').insert(rec).select(byDay?'id,player_id,month,day,amount,created_at':'id,player_id,month,amount,created_at').single();
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    rows.push(data); await loadBank(); draw();
  }
  async function del(id){
    const r=rows.find(x=>x.id===id); if(!r) return; const p=S.players[r.player_id];
    if(!confirm(T('duDelQ')(p?pname(p):r.player_id,fmt(+r.amount)))) return;
    const {C,toast}=ctx(); const {error}=await C.sb.from('dues').delete().eq('id',id);
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    rows=rows.filter(x=>x.id!==id); await loadBank(); draw();
  }
  async function wa(byDay){
    const mr=byDay?dayRows():monthRows(), by=sumBy(mr), P=plist(by), paidP=P.filter(p=>by[p.id]), total=mr.reduce((a,r)=>a+(+r.amount),0);
    const short=p=>first(p)+(P.filter(x=>first(x)===first(p)).length>1&&last(p)?' '+last(p)[0]+'.':'');
    const txt=[byDay?T('duWaHeadDay')(dmy(D+'T12:00')):T('duWaHead')(mName(M.y,M.m)),...paidP.map(p=>`${short(p)} +${fmt(by[p.id])} ➕`),'',T('duWaTotal')(fmt(total),paidP.length)].join('\n');
    try{ await navigator.clipboard.writeText(txt); ctx().toast(T('duCopied')); }catch(e){ prompt('',txt); }
  }
  async function setBank(){
    const cur=bank&&bank[0]; const v=prompt(T('duBankQ'),cur?String(+cur.amount):''); if(v==null||!v.trim()) return;
    const amount=Math.round(parseFloat(v.replace(',','.').replace(/[^\d.-]/g,''))*100)/100; if(!isFinite(amount)||amount<0||amount>1000000) return;
    const note=(prompt(T('duBankNoteQ'),'')||'').trim().slice(0,120);
    const {C,toast}=ctx(); const {error}=await C.sb.from('treasury_log').insert({amount,note:note||null});
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    await loadBank(); draw();
  }
  async function addExp(){
    const v=prompt(T('duExpAmtQ'),''); if(v==null||!v.trim()) return;
    const amount=Math.round(parseFloat(v.replace(',','.').replace(/[^\d.]/g,''))*100)/100; if(!(amount>0&&amount<=1000000)) return;
    const what=(prompt(T('duExpWhatQ'),'')||'').trim().slice(0,120); if(!what) return;
    const {C,toast}=ctx(); const {error}=await C.sb.from('expenses').insert({amount,what});
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    await loadBank(); draw();
  }
  async function delExp(id){
    const x=exps.find(e=>e.id===id); if(!x||!confirm(T('duExpDelQ')(x.what,fmt(+x.amount)))) return;
    const {C,toast}=ctx(); const {error}=await C.sb.from('expenses').delete().eq('id',id);
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    await loadBank(); draw();
  }
  async function mon(d){ let m=M.m+d, y=M.y; if(m<0){m=11;y--;} if(m>11){m=0;y++;} M={y,m}; await load(y); draw(); }
  async function yr(d){ M.y+=d; await load(M.y); draw(); }

  // «Мои взносы» в профиле игрока (видно только ему самому)
  async function mine(){
    const c=ctx(), pid=c.C.profile&&c.C.profile.player_id; if(!pid) return '';
    let kitty='';
    const {data,error}=await c.C.sb.from('dues').select('month,amount').eq('player_id',pid).order('month',{ascending:false}).limit(12);
    if(error) return '';
    // касса видна казначею/админу и игрокам, за которых уже отмечен хотя бы один взнос (так же ограничено в базе)
    if(can()||(data||[]).length){ await loadBank(); kitty=bankHTML(false); }
    const by={}; for(const r of data||[]) by[r.month]=(by[r.month]||0)+(+r.amount);
    const ks=Object.keys(by);
    return kitty+`<div class="card me-card du-mine"><h3>${T('duMine')}</h3>${ks.length?`<div class="du-mine-list">${ks.map(k=>`<span><b>${esc(mName(+k.slice(0,4),+k.slice(5,7)-1))}</b> ${fmt(by[k])} ₼ ✓</span>`).join('')}</div>`:`<p class="muted">${T('duMineNone')}</p>`}</div>`;
  }

  window.DUES={pay,del,wa,mon,yr,mine,bank:setBank,exp:addExp,expDel:delExp,
    payQ:(pid,byDay)=>{ const v=prompt(T('duOtherQ'),''); if(v!=null&&v.trim()) pay(pid,parseFloat(v.replace(',','.')),byDay); },
    day:setDay, dstep:d=>{ const x=new Date(D+'T12:00'); x.setDate(x.getDate()+d); setDay(iso(x)); }, onlyPl:v=>{ onlyPl=v; draw(); },
    view:v=>{ view=v; ls.set('sb.dues.view',v); draw(); }, q:v=>{ q=v; const pos=document.activeElement&&document.activeElement.selectionStart; draw(); const i=document.querySelector('.du-tools input[type=search]'); if(i){ i.focus(); try{ i.setSelectionRange(pos,pos); }catch(e){} } },
    debt:v=>{ onlyDebt=v; draw(); },
    amounts:()=>{ const v=prompt(T('duAmountsQ'),AM().join(', ')); if(v==null) return; const a=v.split(/[,; ]+/).map(x=>parseFloat(x.replace(',','.'))).filter(x=>x>0&&x<=1000).slice(0,4); if(a.length){ ls.set('sb.dues.amounts',a); draw(); } }};
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).dues=page;
})();
;
/* ==== tips.js ==== */
/* Подсказки к показателям: наведение (или касание на телефоне) на заголовок столбца — короткое пояснение.
   Тексты терминов берутся из GLOSS (rules.js), плюс свои для «Рейтинг», «Игры», «В-П», «Нап.», «Защ.». */
(function(){
const EXTRA={
 ru:{RAT:'Рейтинг за игру от 3 до 10: старт 6.0 + очки за биту и защиту. В таблице — среднее по играм.',G:'Сыгранные игры',WL:'Победы — поражения команд, за которые играл',
   OFF:'Очки за нападение (бита). В таблице рейтинга — в среднем за игру, в журнале — за эту игру',DEF:'Очки за защиту. В таблице рейтинга — в среднем за игру, в журнале — за эту игру',POS:'Позиция в защите'},
 az:{RAT:'Oyun üzrə reytinq 3-dən 10-a: başlanğıc 6.0 + vuruş və müdafiə balları. Cədvəldə — oyunlar üzrə orta.',G:'Oynanan oyunlar',WL:'Oynadığı komandaların qələbə — məğlubiyyətləri',
   OFF:'Hücum (vuruş) balları. Reytinq cədvəlində — oyun başına orta, jurnalda — bu oyun üçün',DEF:'Müdafiə balları. Reytinq cədvəlində — oyun başına orta, jurnalda — bu oyun üçün',POS:'Müdafiədə mövqe'},
 en:{RAT:'Game rating from 3 to 10: start 6.0 + points for batting and defense. In the table — the average per game.',G:'Games played',WL:'Wins — losses of the teams he played for',
   OFF:'Offense (batting) points. In the rating table — average per game, in the game log — for that game',DEF:'Defense points. In the rating table — average per game, in the game log — for that game',POS:'Fielding position'}
};
const L=()=>(typeof LANG!=='undefined'&&EXTRA[LANG])?LANG:'en';
function dict(){
  const d={}, g=(typeof GLOSS!=='undefined'&&(GLOSS[L()]||GLOSS.en))||{items:[]};
  for(const [k,v] of g.items){ if(k.includes('/')){ const ks=k.split('/').map(s=>s.trim()), vs=v.split('/').map(s=>s.trim()); ks.forEach((x,i)=>d[x]=vs[i]||v); } else d[k]=v; }
  const X=EXTRA[L()], t=k=>{try{return T(k)}catch(_){return null}};
  [[t('rating'),X.RAT],['RAT',X.RAT],[t('G'),X.G],[t('WL'),X.WL],[t('rOffS'),X.OFF],[t('rDefS'),X.DEF],[t('rOff'),X.OFF],[t('rDef'),X.DEF],[t('pos'),X.POS],[t('position'),X.POS]]
    .forEach(([k,v])=>{ if(k) d[k]=v; });
  return d;
}
const tip=document.createElement('div'); tip.className='stip'; tip.hidden=true;
const st=document.createElement('style');
st.textContent=`.stip{position:fixed;z-index:120;max-width:260px;padding:8px 11px;border-radius:9px;background:#f4f6fa;color:#0b1626;font-size:12.5px;line-height:1.4;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,.45);pointer-events:none;text-transform:none;letter-spacing:0}
.stip b{display:block;font-weight:800;margin-bottom:2px}
th.has-tip{text-decoration:underline dotted rgba(143,160,184,.6);text-underline-offset:4px;cursor:help}`;
document.head.appendChild(st);
function keyOf(th){ return th.textContent.replace(/[↑↓▲▼]/g,'').trim(); }
function textFor(th){ const k=keyOf(th); if(!k) return null; const v=dict()[k]; return v?{k,v}:null; }
function show(th){
  const x=textFor(th); if(!x){hide();return;}
  if(!tip.isConnected) document.body.appendChild(tip);
  tip.innerHTML=`<b>${x.k}</b>${x.v}`; tip.hidden=false;
  const r=th.getBoundingClientRect(), w=tip.offsetWidth, h=tip.offsetHeight;
  let left=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8), top=r.bottom+8;
  if(top+h>innerHeight-8) top=r.top-h-8;
  tip.style.left=left+'px'; tip.style.top=top+'px';
}
function hide(){ tip.hidden=true; }
// подчеркнуть заголовки, у которых есть пояснение
function mark(){ const d=dict(); document.querySelectorAll('table th').forEach(th=>th.classList.toggle('has-tip',!!d[keyOf(th)])); }
new MutationObserver(()=>{ clearTimeout(mark.t); mark.t=setTimeout(mark,50); }).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('mouseover',e=>{ const th=e.target.closest&&e.target.closest('th.has-tip'); if(th) show(th); else if(!tip.hidden&&!e.target.closest('.stip')) hide(); });
let tt=null;
document.addEventListener('touchstart',e=>{ const th=e.target.closest&&e.target.closest('th.has-tip'); if(!th){hide();return;} show(th); clearTimeout(tt); tt=setTimeout(hide,3500); },{passive:true});
addEventListener('scroll',hide,{passive:true,capture:true});
})();
;
/* ==== xmas.js ==== */
/* Новогоднее настроение (15.12.2026): работает с 15 декабря по 7 января (по Баку), потом само выключается.
   — шапочка Санты на мяче-логотипе;
   — гирлянда с мигающими лампочками под шапкой сайта;
   — лёгкий снегопад поверх страницы (canvas, мало снежинок, пауза в фоне, выключается при «уменьшить движение»);
   — ёлочные шары, качающиеся на фото команды.
   Всё убирается одной строкой: XMAS_ON=false. */
(function(){
  'use strict';
  const XMAS_ON=true;
  const md=+new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Baku'}).slice(5).replace('-','');   // ММДД
  if(!XMAS_ON||!(md>=1215||md<=107)) return;
  document.documentElement.classList.add('xmas');
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

  // шапочка Санты на мяче
  const HAT=`<svg class="xm-hat" viewBox="0 0 64 52" aria-hidden="true"><path d="M8 40 C14 18 30 6 46 8 C54 9 60 16 58 26 C55 22 50 20 46 22 C42 28 40 34 40 40 Z" fill="#D62F35"/><path d="M8 40 C14 18 30 6 46 8 C40 12 33 22 30 40 Z" fill="#B8202A" opacity=".55"/><rect x="4" y="36" width="42" height="11" rx="5.5" fill="#fff"/><circle cx="58" cy="29" r="6" fill="#fff"/></svg>`;
  function hat(){ const m=document.querySelector('.top .brand-mark'); if(m&&!m.querySelector('.xm-hat')) m.insertAdjacentHTML('beforeend',HAT); }

  // гирлянда: провод волной + лампочки
  function garland(){
    const top=document.querySelector('header.top'); if(!top||top.querySelector('.xm-gar')) return;
    const g=document.createElement('div'); g.className='xm-gar'; g.setAttribute('aria-hidden','true');
    const n=Math.max(12,Math.round(innerWidth/58)), cols=['#ff4d5a','#ffd23f','#3ddc84','#4dabf7','#cc5de8'];
    g.innerHTML=Array.from({length:n},(_,i)=>`<i style="--c:${cols[i%cols.length]};--d:${((i*0.37)%1.6).toFixed(2)}s"></i>`).join('');
    top.appendChild(g);
  }

  // ёлочные шары на фото команды
  const BALLS=[['#D62F35',18,46],['#F2B233',30,34],['#1F6FC0',42,58]];
  function baubles(){
    const h=document.querySelector('.gl-hero'); if(!h||h.querySelector('.xm-bb')) return;
    const w=document.createElement('div'); w.className='xm-bb'; w.setAttribute('aria-hidden','true');
    w.innerHTML=BALLS.map(([c,x,len],i)=>`<span style="left:${x}px;--len:${len}px;--c:${c};--d:${i*0.6}s"><i></i><b></b></span>`).join('');
    h.appendChild(w);
  }

  // снег
  function snow(){
    if(RM||document.querySelector('.xm-snow')) return;
    const cv=document.createElement('canvas'); cv.className='xm-snow'; cv.setAttribute('aria-hidden','true'); document.body.appendChild(cv);
    const ctx=cv.getContext('2d'); let W=0,H=0,dpr=1,flakes=[],raf=0;
    const N=()=>innerWidth<700?22:42;
    const size=()=>{ dpr=Math.min(2,devicePixelRatio||1); W=innerWidth; H=innerHeight; cv.width=W*dpr; cv.height=H*dpr; cv.style.width=W+'px'; cv.style.height=H+'px'; ctx.setTransform(dpr,0,0,dpr,0,0); };
    const mk=y=>({x:Math.random()*W,y:y??Math.random()*H,r:1+Math.random()*2.4,v:.25+Math.random()*.6,s:Math.random()*Math.PI*2,a:.35+Math.random()*.45});
    size(); flakes=Array.from({length:N()},()=>mk());
    addEventListener('resize',()=>{ size(); flakes=Array.from({length:N()},()=>mk()); });
    const col=()=>document.documentElement.classList.contains('theme-dark')?'255,255,255':'160,186,222';
    const frame=()=>{ raf=requestAnimationFrame(frame); ctx.clearRect(0,0,W,H); const c=col();
      for(const f of flakes){ f.y+=f.v; f.s+=.012; f.x+=Math.sin(f.s)*.35; if(f.y>H+6){ Object.assign(f,mk(-6)); }
        ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fillStyle=`rgba(${c},${f.a})`; ctx.fill(); } };
    const go=()=>{ if(!raf&&!document.hidden) frame(); }, stop=()=>{ cancelAnimationFrame(raf); raf=0; };
    document.addEventListener('visibilitychange',()=>document.hidden?stop():go()); go();
  }

  function all(){ hat(); garland(); baubles(); }
  const start=()=>{ all(); snow(); new MutationObserver(()=>{ if(!document.querySelector('.gl-hero .xm-bb')) baubles(); }).observe(document.getElementById('app'),{childList:true,subtree:true}); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  setTimeout(all,1500);
})();
;
/* ==== myplayer.js ==== */
/* Профиль игрока: «Мои хайлайты» и «Дуэли» (22.12.2026).
   Хайлайты — все моменты игрока из протоколов (g.plays), у которых есть секунда в видео (t): удары и игра в защите.
     Открываются встроенным плеером сайта (a.hl[data-yt] — features.js), листаются «Предыдущий / Следующий».
   Дуэли — как бьющий отбивает против каждого питчера и (если игрок подавал) как против него били.
     Питчер в розыгрыше: явный pk / pbb / pit, иначе последний известный питчер команды в защите, иначе игрок с позицией P в box. */
(function(){
  'use strict';
  const L={
    ru:{myHl:'Мои хайлайты',myHlHint:n=>`${n} моментов с видео · нажмите ▶`,myAll:'Все',myBat:'Удары',myDef:'Защита',myMore:n=>`Показать ещё ${n}`,myNone:'Пока нет моментов с видео.',
      duT:'Дуэли',duHint:'питчер против бьющего — по всем протоколам',duVsP:'Против питчеров',duVsB:'Против бьющих (на подаче)',duPA:'Выходы',duNone:'Пока мало данных для дуэлей.',
      dCatch:'поймал',dOut:'аут',dDP:'дабл-плей',inn:'ин.'},
    az:{myHl:'Mənim anlarım',myHlHint:n=>`videolu ${n} an · ▶ basın`,myAll:'Hamısı',myBat:'Vuruşlar',myDef:'Müdafiə',myMore:n=>`Daha ${n} göstər`,myNone:'Hələ videolu an yoxdur.',
      duT:'Duellər',duHint:'pitçer vuruşçuya qarşı — bütün protokollar üzrə',duVsP:'Pitçerlərə qarşı',duVsB:'Vuruşçulara qarşı (pitçer kimi)',duPA:'Çıxış',duNone:'Duellər üçün hələ məlumat azdır.',
      dCatch:'tutdu',dOut:'aut',dDP:'dabl-pley',inn:'inn.'},
    en:{myHl:'My highlights',myHlHint:n=>`${n} moments with video · tap ▶`,myAll:'All',myBat:'Batting',myDef:'Defense',myMore:n=>`Show ${n} more`,myNone:'No video moments yet.',
      duT:'Matchups',duHint:'pitcher vs batter — from all play-by-plays',duVsP:'Vs pitchers',duVsB:'Vs batters (pitching)',duPA:'PA',duNone:'Not enough data for matchups yet.',
      dCatch:'caught',dOut:'out',dDP:'double play',inn:'inn.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const HIT=['1B','2B','3B','HR'], NOTPA=['RUN','ADV'];
  const posOf=b=>String(b&&b.pos||'').split(/[\/,\s]/)[0];
  const ytIdOf=u=>{ const m=String(u||'').match(/(?:youtu\.be\/|[?&]v=|\/(?:live|embed|shorts)\/)([\w-]{11})/); return m?m[1]:''; };

  /* ---------- питчер каждого выхода на биту ---------- */
  function withPitchers(g){
    if(g._dp) return g._dp;
    const team={}, cur={}; for(const b of g.box||[]){ team[b.player]=b.team; if(posOf(b)==='P'&&!cur[b.team]) cur[b.team]=b.player; }
    const out=[];
    for(const x of g.plays||[]){
      const bt=team[x.b]; if(!bt) continue; const ft=bt==='A'?'B':'A';
      const exp=x.pk||x.pbb||x.pit; if(exp&&team[exp]===ft) cur[ft]=exp;
      out.push({x,bt,ft,p:cur[ft]||null});
    }
    return g._dp=out;
  }

  /* ---------- хайлайты ---------- */
  function moments(p){
    const out=[];
    for(const {game:g} of [...(p.logAll||p.log||[])].reverse()){
      const yt=ytIdOf(g.video); if(!yt||!g.plays) continue;
      for(const x of g.plays){ if(x.t==null) continue;
        const bat=x.b===p.id&&(HIT.includes(x.r)||(x.rbi||0)>=2||(x.sc||[]).length>=2&&x.r!=='BB');
        const f=x.f||[], def=x.b!==p.id&&(f[0]===p.id&&['FO','GO','FC'].includes(x.r)&&(x.r==='FO'||f.length===1||x.dp)||(x.dp&&f.includes(p.id)));
        if(!bat&&!def) continue;
        out.push({g,x,yt,kind:bat?'b':'d'});
      }
    }
    return out;
  }
  function label(m){
    const R=T('pbR')||{}, x=m.x, inn=`${x.i}${x.h==='T'?'▲':'▼'}`, d=fmtDate(m.g.date,{day:'numeric',month:'short'});
    if(m.kind==='b'){ const ow=x.r==='HR'&&x.ow; return {ic:x.r==='HR'||HIT.includes(x.r)?x.r:'RBI', t:ow?T('pbOW'):(R[x.r]||x.r), sub:`${d} · ${inn}${x.rbi?` · ${x.rbi} RBI`:''}`, cls:x.r==='HR'?'hr':''}; }
    return {ic:x.dp?'DP':'PO', t:x.dp?T('dDP'):x.r==='FO'?`${T('dCatch')}`:T('dOut'), sub:`${d} · ${inn} · ${esc(pname(S.players[x.b]||{first:x.b,last:''}))}`, cls:'def'};
  }
  let hlState={pid:null,f:'a',n:12};
  function hlHTML(p){
    const all=moments(p); if(!all.length) return '';
    if(hlState.pid!==p.id) hlState={pid:p.id,f:'a',n:12};
    const list=all.filter(m=>hlState.f==='a'||m.kind===hlState.f), shown=list.slice(0,hlState.n);
    const cnt=k=>all.filter(m=>m.kind===k).length;
    return `<div class="section-title" id="my-hl"><h2>${T('myHl')}</h2><span class="hint">${T('myHlHint')(all.length)}</span></div>
      <div class="card my-hl"><div class="my-tabs">${[['a',T('myAll'),all.length],['b',T('myBat'),cnt('b')],['d',T('myDef'),cnt('d')]].filter(t=>t[2]).map(([k,l,n])=>`<button type="button" class="${hlState.f===k?'on':''}" onclick="myHlF('${k}')">${l} <b>${n}</b></button>`).join('')}</div>
      <div class="hls my-list">${shown.map(m=>{ const l=label(m), x=m.x, nm=esc(pname(p));
        return `<a class="hl my-it ${l.cls}" href="https://youtu.be/${m.yt}?t=${Math.floor(x.t)}" target="_blank" rel="noopener" data-yt="${m.yt}" data-t="${Math.floor(x.t)}" data-clip="${window.clipUrl?clipUrl(m.g,x.n):''}" data-lbl="${l.ic} ${esc(l.t)} · ${nm} · ${esc(l.sub)}">
          <span class="my-ic">${l.ic}</span><span class="my-tx"><b>${esc(l.t)}</b><i>${l.sub}</i></span><span class="my-pl">▶</span></a>`; }).join('')}</div>
      ${list.length>shown.length?`<button type="button" class="btn my-more" onclick="myHlMore()">${T('myMore')(Math.min(12,list.length-shown.length))}</button>`:''}</div>`;
  }
  window.myHlF=k=>{ hlState.f=k; hlState.n=12; redraw(); };
  window.myHlMore=()=>{ hlState.n+=12; redraw(); };
  function redraw(){ const p=S.players[hlState.pid]; const el=document.getElementById('my-hl-box'); if(p&&el) el.innerHTML=hlHTML(p); }

  /* ---------- дуэли ---------- */
  function duels(p){
    const vsP={}, vsB={};
    const add=(M,k,x)=>{ const s=M[k]=M[k]||{PA:0,AB:0,H:0,HR:0,BB:0,K:0,RBI:0};
      s.PA++; if(!['BB','SAC'].includes(x.r)) s.AB++; if(HIT.includes(x.r)) s.H++; if(x.r==='HR') s.HR++; if(x.r==='BB') s.BB++; if(x.r==='K') s.K++; s.RBI+=x.rbi||0; };
    for(const {game:g} of p.logAll||p.log||[]){ if(!g.plays) continue;
      for(const {x,p:pit} of withPitchers(g)){ if(NOTPA.includes(x.r)||!pit) continue;
        if(x.b===p.id) add(vsP,pit,x); if(pit===p.id) add(vsB,x.b,x); } }
    return {vsP,vsB};
  }
  const avg=s=>s.AB?(s.H/s.AB).toFixed(3).replace(/^0/,''):'—';
  function duTable(M,title){
    const rows=Object.entries(M).filter(([id])=>S.players[id]).sort((a,b)=>b[1].PA-a[1].PA);
    if(!rows.length) return '';
    return `<div class="du-blk"><h3>${title}</h3><div class="tablewrap"><table class="lb du-tb"><thead><tr><th class="l"></th><th>${T('duPA')}</th><th>AVG</th><th>H</th><th>HR</th><th>BB</th><th>K</th><th>RBI</th></tr></thead><tbody>
      ${rows.map(([id,s])=>{ const q=S.players[id], a=s.AB?s.H/s.AB:0, hot=s.AB>=3&&a>=.5, cold=s.AB>=3&&a<.2;
        return `<tr onclick="location.hash='#player-${id}'"><td class="l"><div class="pl">${av(q)}<div><div class="nm">${esc(pname(q))}</div></div></div></td><td>${s.PA}</td><td class="${hot?'du-hot':cold?'du-cold':''}"><b>${avg(s)}</b></td><td>${s.H}</td><td>${s.HR}</td><td>${s.BB}</td><td>${s.K}</td><td>${s.RBI}</td></tr>`; }).join('')}</tbody></table></div></div>`;
  }
  function duHTML(p){
    const {vsP,vsB}=duels(p), a=duTable(vsP,T('duVsP')), b=duTable(vsB,T('duVsB'));
    if(!a&&!b) return '';
    return `<div class="section-title"><h2>${T('duT')}</h2><span class="hint">${T('duHint')}</span></div><div class="card du-card2">${a}${b}</div>`;
  }

  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''};
    let add=''; try{ add=`<div id="my-hl-box">${hlHTML(p)}</div>`+duHTML(p); }catch(e){ console.warn('[myplayer]',e); }
    return {top:r.top,bottom:add+r.bottom}; };
  window.MYP={moments,duels,withPitchers};
})();
;
/* ==== wrapped.js ==== */
/* «Мой 2026» — итоги года игрока в формате сторис (22.12.2026).
   Открывается: #wrapped-<id> (ссылкой можно делиться), кнопкой «🎁 Мой 2026» в профиле, баннером на главной (15.12 — 31.01).
   Управление: тап справа — дальше, слева — назад, удержание — пауза, ←/→/Esc, свайп вниз — закрыть.
   Последний экран — карточка 1080×1920 (canvas) для Instagram / WhatsApp-статуса: «Поделиться» (Web Share с файлом) или «Скачать». */
(function(){
  'use strict';
  const YEAR=2026, DUR=6500;
  const L={
    ru:{wrBtn:`Мой ${YEAR}`,wrIntro:`Твой ${YEAR} в софтболе`,wrIntroS:'Нажми, чтобы начать →',wrGames:'игр сыграно',wrGamesS:(g,t)=>`${g} из ${t} игр года`,wrWins:'побед',wrWinPct:'процент побед',wrTies:n=>`${n} ${n%10===1&&n%100!==11?'ничья':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'ничьи':'ничьих'} — не в счёт процента`,
      wrHits:'хитов',wrAvg:'средний % отбивания',wrRank:(k,n)=>`#${k} в клубе по хитам из ${n}`,wrPower:'Сила',wrHR:'хоум-ранов',wrOW:n=>`из них ${n} за забор 💥`,wrXBH:'экстра-бейс хитов',wrRBI:'RBI',wrNoHR:'Хоум-ран ещё впереди — в 2027 точно!',
      wrBest:'Лучшая игра года',wrRating:'рейтинг',wrDir:'Куда ты бьёшь',wrLeft:'Влево',wrCenter:'Центр',wrRight:'Вправо',wrDirS:k=>({l:'Тянешь мяч влево — классический пулл-хиттер',c:'Бьёшь по центру — прямо в сердце поля',r:'Посылаешь мяч вправо — неудобно для защиты'})[k],wrGround:'по земле',wrFly:'в воздух',
      wrAch:'Достижения года',wrAchN:n=>`${n} открыто`,wrFacts:'Факты',wrPct:(p,w)=>`Лучше <b>${p}%</b> игроков по ${w}`,wrByRt:'среднему рейтингу',wrByH:'хитам',wrByRBI:'RBI',wrFavP:(n,h,ab)=>`Любимый питчер — <b>${n}</b>: ${h} из ${ab}`,wrMaxRBI:n=>`Рекорд за игру — <b>${n} RBI</b>`,wrStreak:n=>`Серия <b>${n}</b> игр подряд с хитом`,wrDef:n=>`<b>${n}</b> аутов в защите (PO+A)`,
      wrShare:'Поделиться',wrSave:'Скачать картинку',wrAgain:'Смотреть заново',wrEnd:'Увидимся в 2027! ⚾',wrNone:`У игрока нет игр в ${YEAR}.`,wrBanner:`Твой ${YEAR} готов`,wrBannerS:'Итоги года: хиты, лучшая игра, достижения — и карточка для сторис',wrBannerG:`Итоги ${YEAR} для каждого игрока`,wrBannerGS:'Открой профиль игрока и нажми «Мой 2026»',wrOpen:'Смотреть',
      cG:'Игры',cH:'Хиты',cHR:'HR',cRBI:'RBI',cAVG:'AVG',cRT:'Рейтинг',cBest:'Лучшая игра',cMy:'МОЙ'},
    az:{wrBtn:`Mənim ${YEAR}`,wrIntro:`Sənin softbol ${YEAR}-in`,wrIntroS:'Başlamaq üçün toxun →',wrGames:'oyun oynadın',wrGamesS:(g,t)=>`ilin ${t} oyunundan ${g}`,wrWins:'qələbə',wrWinPct:'qələbə faizi',wrTies:n=>`${n} heç-heçə — faizə daxil deyil`,
      wrHits:'hit',wrAvg:'vuruş ortalaması',wrRank:(k,n)=>`hitlərə görə klubda #${k} (${n} oyunçu)`,wrPower:'Güc',wrHR:'homeran',wrOW:n=>`${n} hasardan o yana 💥`,wrXBH:'əlavə baza hiti',wrRBI:'RBI',wrNoHR:'Homeran hələ qabaqdadır — 2027-də mütləq!',
      wrBest:'İlin ən yaxşı oyunu',wrRating:'reytinq',wrDir:'Hara vurursan',wrLeft:'Sola',wrCenter:'Mərkəz',wrRight:'Sağa',wrDirS:k=>({l:'Topu sola çəkirsən — klassik pull-hitter',c:'Mərkəzə vurursan — düz meydanın ürəyinə',r:'Topu sağa göndərirsən — müdafiə üçün çətin'})[k],wrGround:'yerdən',wrFly:'havadan',
      wrAch:'İlin nailiyyətləri',wrAchN:n=>`${n} açıldı`,wrFacts:'Faktlar',wrPct:(p,w)=>`${w} oyunçuların <b>${p}%</b>-dən yaxşı`,wrByRt:'Orta reytinqə görə',wrByH:'Hitlərə görə',wrByRBI:'RBI-a görə',wrFavP:(n,h,ab)=>`Sevimli pitçer — <b>${n}</b>: ${ab}-dən ${h}`,wrMaxRBI:n=>`Bir oyunda rekord — <b>${n} RBI</b>`,wrStreak:n=>`Ardıcıl <b>${n}</b> oyunda hit`,wrDef:n=>`Müdafiədə <b>${n}</b> aut (PO+A)`,
      wrShare:'Paylaş',wrSave:'Şəkli yüklə',wrAgain:'Yenidən bax',wrEnd:'2027-də görüşərik! ⚾',wrNone:`Oyunçunun ${YEAR}-də oyunu yoxdur.`,wrBanner:`Sənin ${YEAR}-in hazırdır`,wrBannerS:'İlin yekunu: hitlər, ən yaxşı oyun, nailiyyətlər — və story üçün kart',wrBannerG:`Hər oyunçu üçün ${YEAR} yekunu`,wrBannerGS:'Oyunçu profilini aç və «Mənim 2026» bas',wrOpen:'Bax',
      cG:'Oyun',cH:'Hit',cHR:'HR',cRBI:'RBI',cAVG:'AVG',cRT:'Reytinq',cBest:'Ən yaxşı oyun',cMy:'MƏNİM'},
    en:{wrBtn:`My ${YEAR}`,wrIntro:`Your ${YEAR} in softball`,wrIntroS:'Tap to start →',wrGames:'games played',wrGamesS:(g,t)=>`${g} of ${t} games this year`,wrWins:'wins',wrWinPct:'win rate',wrTies:n=>`${n} ${n===1?'tie':'ties'} — not counted in win rate`,
      wrHits:'hits',wrAvg:'batting average',wrRank:(k,n)=>`#${k} in the club for hits (of ${n})`,wrPower:'Power',wrHR:'home runs',wrOW:n=>`${n} over the fence 💥`,wrXBH:'extra-base hits',wrRBI:'RBI',wrNoHR:'The first homer is coming — 2027 for sure!',
      wrBest:'Best game of the year',wrRating:'rating',wrDir:'Where you hit',wrLeft:'Left',wrCenter:'Center',wrRight:'Right',wrDirS:k=>({l:'You pull the ball — a classic pull hitter',c:'Right up the middle',r:'You go the other way — tough to defend'})[k],wrGround:'on the ground',wrFly:'in the air',
      wrAch:'Achievements of the year',wrAchN:n=>`${n} unlocked`,wrFacts:'Facts',wrPct:(p,w)=>`Better than <b>${p}%</b> of players by ${w}`,wrByRt:'average rating',wrByH:'hits',wrByRBI:'RBI',wrFavP:(n,h,ab)=>`Favourite pitcher — <b>${n}</b>: ${h} for ${ab}`,wrMaxRBI:n=>`Single-game best — <b>${n} RBI</b>`,wrStreak:n=>`<b>${n}</b>-game hitting streak`,wrDef:n=>`<b>${n}</b> defensive outs (PO+A)`,
      wrShare:'Share',wrSave:'Download image',wrAgain:'Watch again',wrEnd:'See you in 2027! ⚾',wrNone:`No ${YEAR} games for this player.`,wrBanner:`Your ${YEAR} is ready`,wrBannerS:'Year recap: hits, best game, achievements — and a story card',wrBannerG:`${YEAR} recap for every player`,wrBannerGS:'Open a player profile and tap “My 2026”',wrOpen:'Watch',
      cG:'Games',cH:'Hits',cHR:'HR',cRBI:'RBI',cAVG:'AVG',cRT:'Rating',cBest:'Best game',cMy:'MY'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const inYear=g=>String(g.date).slice(0,4)===String(YEAR);
  const LEFT=['LF','3B','SS','LCF'], RIGHT=['RF','1B','2B','RCF'];
  const avg=(h,ab)=>ab?(h/ab).toFixed(3).replace(/^0/,''):'.000';

  function base(p){
    const log=(p.logAll||p.log||[]).filter(x=>inYear(x.game));
    const s={G:log.length,W:0,L:0,AB:0,H:0,HR:0,OW:0,XBH:0,RBI:0,BB:0,DEF:0,rt:0,maxRBI:0,strk:0};
    let cur=0, best=null;
    for(const {game:g,b} of [...log].sort((a,c)=>a.game.date<c.game.date?-1:1)){
      if(g.winner===b.team) s.W++; else if(g.winner) s.L++;
      s.AB+=b.AB||0; s.H+=b.H||0; s.HR+=b.HR||0; s.OW+=b.OW||0; s.XBH+=(b['2B']||0)+(b['3B']||0)+(b.HR||0); s.RBI+=b.RBI||0; s.BB+=b.BB||0; s.DEF+=(b.PO||0)+(b.A||0); s.rt+=b.rating||0;
      s.maxRBI=Math.max(s.maxRBI,b.RBI||0); cur=(b.H||0)>0?cur+1:0; s.strk=Math.max(s.strk,cur);
      if(!best||(b.rating||0)>(best.b.rating||0)) best={g,b};
    }
    s.avgRt=s.G?s.rt/s.G:0; s.best=best; return s;
  }
  function stats(p){
    const s=base(p), total=S.games.filter(inYear).length;
    const others=Object.values(S.players).map(q=>({q,s:q===p?s:base(q)})).filter(o=>o.s.G>=3);
    const rankBy=k=>1+others.filter(o=>o.s[k]>s[k]).length;
    const pct=k=>others.length>1?Math.round(100*others.filter(o=>o.q!==p&&o.s[k]<s[k]).length/(others.length-1)):0;
    // направление хитов
    const dir={l:0,c:0,r:0}, bt={g:0,f:0};
    for(const {game:g} of (p.logAll||[]).filter(x=>inYear(x.game))) for(const x of g.plays||[]) if(x.b===p.id&&['1B','2B','3B','HR'].includes(x.r)){
      const d=x.d||''; if(d) dir[LEFT.includes(d)?'l':RIGHT.includes(d)?'r':'c']++;
      if(x.bt==='g') bt.g++; else if(x.bt) bt.f++; }
    // достижения, открытые в этом году
    let ach=[]; try{ const A=achOf(p); ach=ACH_DEFS.map(d=>({d,x:A.st[d.id],t:achTier(d,A.st[d.id])})).filter(o=>o.t&&(o.x.dates||[]).some(dt=>dt&&inYear({date:dt})))
      .sort((a,b)=>b.t-a.t||(b.d.id==='fence')-(a.d.id==='fence')); }catch(e){}
    // любимый питчер
    let fav=null; try{ for(const [id,v] of Object.entries(window.MYP?MYP.duels(p).vsP:{})) if(v.AB>=3&&S.players[id]&&(!fav||v.H/v.AB>fav.v.H/fav.v.AB||v.H/v.AB===fav.v.H/fav.v.AB&&v.AB>fav.v.AB)) fav={id,v}; }catch(e){}
    return {...s,total,n:others.length,rankH:rankBy('H'),pctRt:pct('avgRt'),pctH:pct('H'),pctRBI:pct('RBI'),dir,bt,ach,fav,qual:s.G>=3};
  }

  /* ---------- экраны ---------- */
  const big=(v,cls='')=>`<div class="wr-big ${cls}" data-n="${v}">${v}</div>`;
  function slides(p,s){
    const nm=esc(pname(p)), out=[];
    out.push({bg:'a',h:`<div class="wr-av">${av(p,'xl')}</div><div class="wr-k">SOFTBALL BAKU</div><h1 class="wr-h">${T('wrIntro')}</h1><div class="wr-nm">${nm}${p.number!=null&&p.number!==''?` · #${esc(String(p.number))}`:''}</div><div class="wr-hint">${T('wrIntroS')}</div>`});
    out.push({bg:'b',h:`<div class="wr-ic">📅</div>${big(s.G)}<div class="wr-l">${T('wrGames')}</div><div class="wr-sub">${T('wrGamesS')(s.G,s.total)}</div>
      <div class="wr-row"><div><b>${s.W}</b><i>${T('wrWins')}</i></div><div><b>${s.W+s.L?Math.round(100*s.W/(s.W+s.L))+'%':'—'}</b><i>${T('wrWinPct')}</i></div></div>${s.G-s.W-s.L>0?`<div class="wr-pill">🤝 ${T('wrTies')(s.G-s.W-s.L)}</div>`:''}`});
    out.push({bg:'c',h:`<div class="wr-ic">🏏</div>${big(s.H)}<div class="wr-l">${T('wrHits')}</div><div class="wr-avg">${avg(s.H,s.AB)}<i>${T('wrAvg')}</i></div>${s.qual?`<div class="wr-pill">${T('wrRank')(s.rankH,s.n)}</div>`:''}`});
    out.push({bg:'d',h:`<div class="wr-k">${T('wrPower')}</div>${s.HR?`<div class="wr-ic">🚀</div>${big(s.HR)}<div class="wr-l">${T('wrHR')}</div>${s.OW?`<div class="wr-pill ow">${T('wrOW')(s.OW)}</div>`:''}`:`<div class="wr-ic">💪</div><div class="wr-sub">${T('wrNoHR')}</div>`}
      <div class="wr-row"><div><b>${s.XBH}</b><i>${T('wrXBH')}</i></div><div><b>${s.RBI}</b><i>${T('wrRBI')}</i></div></div>`});
    if(s.best){ const {g,b}=s.best, me=g.teams[b.team], op=g.teams[b.team==='A'?'B':'A'], won=g.winner===b.team;
      out.push({bg:'e',h:`<div class="wr-k">${T('wrBest')}</div><div class="wr-ic">🔥</div>${big(b.rating.toFixed(2),'dec')}<div class="wr-l">${T('wrRating')}</div>
        <div class="wr-game"><div class="wr-gd">${fmtDate(g.date)}</div><div class="wr-gs"><span style="--c:${me.color}">${esc(me.name)}</span> <b>${g.score[b.team]}:${g.score[b.team==='A'?'B':'A']}</b> <span style="--c:${op.color}">${esc(op.name)}</span></div>
        <div class="wr-gl">${b.H}/${b.AB} H${b.HR?` · ${b.HR} HR`:''}${b.RBI?` · ${b.RBI} RBI`:''}${b.R?` · ${b.R} R`:''}${won?' · 🏆':''}</div></div>
        <a class="wr-btn ghost" href="#game-${g.id}" onclick="wrClose(true)">▶ ${T('wrOpen')}</a>`}); }
    const dn=s.dir.l+s.dir.c+s.dir.r;
    if(dn>=3){ const pc=k=>Math.round(100*s.dir[k]/dn), top=['l','c','r'].sort((a,b)=>s.dir[b]-s.dir[a])[0], btn=s.bt.g+s.bt.f;
      const op=k=>(.18+.82*s.dir[k]/Math.max(s.dir.l,s.dir.c,s.dir.r)).toFixed(2);
      out.push({bg:'f',h:`<div class="wr-k">${T('wrDir')}</div>
        <svg class="wr-field" viewBox="0 0 200 150"><path d="M100 140 L14 54 A122 122 0 0 1 58 24 Z" style="opacity:${op('l')}"/><path d="M100 140 L58 24 A122 122 0 0 1 142 24 Z" style="opacity:${op('c')}"/><path d="M100 140 L142 24 A122 122 0 0 1 186 54 Z" style="opacity:${op('r')}"/>
        <path class="wr-dia" d="M100 140 L78 118 L100 96 L122 118 Z"/><text x="56" y="76">${pc('l')}%</text><text x="100" y="48">${pc('c')}%</text><text x="144" y="76">${pc('r')}%</text></svg>
        <div class="wr-row three"><div class="${top==='l'?'on':''}"><b>${pc('l')}%</b><i>${T('wrLeft')}</i></div><div class="${top==='c'?'on':''}"><b>${pc('c')}%</b><i>${T('wrCenter')}</i></div><div class="${top==='r'?'on':''}"><b>${pc('r')}%</b><i>${T('wrRight')}</i></div></div>
        <div class="wr-sub">${T('wrDirS')(top)}</div>${btn>=3?`<div class="wr-pill">${Math.round(100*s.bt.g/btn)}% ${T('wrGround')} · ${Math.round(100*s.bt.f/btn)}% ${T('wrFly')}</div>`:''}`}); }
    if(s.ach.length) out.push({bg:'g',h:`<div class="wr-k">${T('wrAch')}</div>${big(s.ach.length)}<div class="wr-l">${T('wrAchN')(s.ach.length).replace(/^\d+\s*/,'')}</div>
      <div class="wr-ach">${s.ach.slice(0,6).map((o,i)=>`<div class="wr-a" style="--i:${i}">${achSvg(o.d.g,o.t,o.d.lv?o.x.level:0)}<span>${esc(achL(o.d.t))}</span></div>`).join('')}</div>`});
    const facts=[]; if(s.qual){ facts.push(T('wrPct')(s.pctRt,T('wrByRt'))); if(s.pctRBI>s.pctH) facts.push(T('wrPct')(s.pctRBI,T('wrByRBI'))); else facts.push(T('wrPct')(s.pctH,T('wrByH'))); }
    if(s.fav) facts.push(T('wrFavP')(esc(pname(S.players[s.fav.id])),s.fav.v.H,s.fav.v.AB));
    if(s.strk>=2) facts.push(T('wrStreak')(s.strk)); if(s.maxRBI>=3) facts.push(T('wrMaxRBI')(s.maxRBI)); if(s.DEF>=10) facts.push(T('wrDef')(s.DEF));
    if(facts.length) out.push({bg:'h',h:`<div class="wr-k">${T('wrFacts')}</div><div class="wr-facts">${facts.slice(0,4).map((f,i)=>`<div class="wr-f" style="--i:${i}">${f}</div>`).join('')}</div>`});
    out.push({bg:'z',end:1,h:`<div class="wr-card"><canvas id="wr-cv" width="1080" height="1920"></canvas></div><div class="wr-end">${T('wrEnd')}</div>
      <div class="wr-acts"><button class="wr-btn" onclick="wrShare()">📤 ${T('wrShare')}</button><button class="wr-btn ghost" onclick="wrSave()">⬇ ${T('wrSave')}</button><button class="wr-btn ghost" onclick="wrGo(0)">↺ ${T('wrAgain')}</button></div>`});
    return out;
  }

  /* ---------- проигрыватель ---------- */
  let W=null;
  function open(pid){
    const p=S.players[pid]; if(!p) return;
    if(W&&W.p.id===pid) return; // страница перерисовалась (вход, данные) — уже открыто, не сбрасываем
    const s=stats(p); if(!s.G){ toast(T('wrNone')); return; }
    close(true); const sl=slides(p,s);
    const el=document.createElement('div'); el.className='wr'; el.setAttribute('role','dialog');
    el.innerHTML=`<div class="wr-bars">${sl.map(()=>'<i><b></b></i>').join('')}</div><button class="wr-x" aria-label="×" onclick="wrClose()">✕</button><div class="wr-stage"></div>`;
    document.body.appendChild(el); document.documentElement.classList.add('wr-on');
    W={p,s,sl,el,i:-1,t0:0,el0:0,paused:false,raf:0};
    const st=el.querySelector('.wr-stage'); let sx=0, sy=0, tDown=0, pressT=0;
    st.addEventListener('pointerdown',e=>{ if(e.target.closest('a,button')) return; sx=e.clientX; sy=e.clientY; tDown=Date.now(); pressT=setTimeout(()=>pause(true),220); });
    st.addEventListener('pointerup',e=>{ clearTimeout(pressT); if(!tDown) return; const dt=Date.now()-tDown, dy=e.clientY-sy, dx=e.clientX-sx; tDown=0;
      if(W.paused){ pause(false); if(dt>220) return; }
      if(dy>90&&Math.abs(dy)>Math.abs(dx)) return close();
      if(Math.abs(dx)>60) return go(W.i+(dx<0?1:-1));
      go(W.i+(e.clientX<innerWidth*.33?-1:1)); });
    st.addEventListener('pointercancel',()=>{ clearTimeout(pressT); tDown=0; if(W&&W.paused) pause(false); });
    document.addEventListener('keydown',key);
    go(0); loop();
  }
  function key(e){ if(!W) return; if(e.key==='Escape') close(); else if(e.key==='ArrowRight') go(W.i+1); else if(e.key==='ArrowLeft') go(W.i-1); }
  function go(i){
    if(!W) return; i=Math.max(0,Math.min(W.sl.length-1,i)); if(i===W.i&&i!==0) return;
    W.i=i; W.t0=performance.now(); W.el0=0; const s=W.sl[i], st=W.el.querySelector('.wr-stage');
    st.className=`wr-stage bg-${s.bg}`; st.innerHTML=`<div class="wr-sl">${s.h}</div>`;
    W.el.querySelectorAll('.wr-bars i').forEach((b,k)=>{ b.className=k<i?'done':''; b.firstChild.style.width=k<i?'100%':'0'; });
    st.querySelectorAll('.wr-big').forEach(countUp);
    try{ achTilt&&achTilt(st); }catch(e){}
    if(s.end) setTimeout(card,30);
  }
  function countUp(el){ const raw=el.dataset.n, n=parseFloat(raw), dec=(raw.split('.')[1]||'').length; if(!isFinite(n)||n===0) return;
    const t0=performance.now(), D=900; const f=t=>{ const k=Math.min(1,(t-t0)/D), e=1-Math.pow(1-k,3); el.textContent=(n*e).toFixed(dec); if(k<1&&el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  function pause(v){ if(!W) return; if(v){ W.paused=true; W.el0+=performance.now()-W.t0; } else { W.paused=false; W.t0=performance.now(); } W.el.classList.toggle('paused',v); }
  function loop(){ if(!W) return; W.raf=requestAnimationFrame(loop); if(W.paused) return;
    const s=W.sl[W.i], k=Math.min(1,(W.el0+performance.now()-W.t0)/DUR), bar=W.el.querySelectorAll('.wr-bars i')[W.i];
    if(bar) bar.firstChild.style.width=(s.end?100:k*100)+'%';
    if(!s.end&&k>=1) go(W.i+1); }
  function close(nav){ if(!W) return; cancelAnimationFrame(W.raf); document.removeEventListener('keydown',key); const pid=W.p.id; W.el.remove(); W=null; document.documentElement.classList.remove('wr-on');
    if(!nav&&/^#wrapped-/.test(location.hash)) { history.replaceState(history.state,'','#player-'+pid); if(window.NAVB) NAVB.sync(); } }

  /* ---------- карточка для сторис ---------- */
  function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
  async function card(){
    const cv=document.getElementById('wr-cv'); if(!cv||!W) return; const c=cv.getContext('2d'), {p,s}=W, F='"Inter Display","Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
    try{ await document.fonts.ready; }catch(e){}
    const g=c.createLinearGradient(0,0,1080,1920); g.addColorStop(0,'#0b1f4d'); g.addColorStop(.55,'#1F5FBF'); g.addColorStop(1,'#D85A30'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    c.globalAlpha=.08; c.strokeStyle='#fff'; c.lineWidth=3; for(let r=300;r<1900;r+=140){ c.beginPath(); c.arc(540,2150,r,Math.PI*1.15,Math.PI*1.85); c.stroke(); } c.globalAlpha=1;
    c.fillStyle='#fff'; c.textAlign='center';
    c.font=`800 44px ${F}`; c.globalAlpha=.85; c.fillText('⚾  SOFTBALL BAKU',540,150); c.globalAlpha=1;
    c.font=`900 italic 150px ${F}`; c.fillText(`${T('cMy')} ${YEAR}`,540,330);
    // фото
    const ph=p.photo; let img=null; if(ph){ img=new Image(); img.src=ph; try{ await img.decode(); }catch(e){ img=null; } }
    c.save(); c.beginPath(); c.arc(540,560,170,0,Math.PI*2); c.closePath(); c.fillStyle='rgba(255,255,255,.18)'; c.fill(); c.clip();
    if(img){ const k=Math.max(340/img.width,340/img.height), w=img.width*k, h=img.height*k; c.drawImage(img,540-w/2,560-h/2,w,h); }
    else { c.fillStyle='#fff'; c.font=`900 150px ${F}`; c.textBaseline='middle'; c.fillText(p.number!=null&&p.number!==''?String(p.number):'⚾',540,566); c.textBaseline='alphabetic'; }
    c.restore(); c.lineWidth=10; c.strokeStyle='#fff'; c.beginPath(); c.arc(540,560,172,0,Math.PI*2); c.stroke();
    c.font=`900 78px ${F}`; let nm=pname(p); while(c.measureText(nm).width>960&&nm.length>4) nm=nm.slice(0,-2)+'…'; c.fillText(nm,540,830);
    c.font=`600 40px ${F}`; c.globalAlpha=.8; c.fillText([p.number!=null&&p.number!==''?'#'+p.number:'',String(p.pos||'').split(/[,\/\s]/)[0]].filter(Boolean).join(' · '),540,895); c.globalAlpha=1;
    const cells=[[T('cG'),s.G],[T('cH'),s.H],[T('cHR'),s.HR],[T('cRBI'),s.RBI],[T('cAVG'),avg(s.H,s.AB)],[T('cRT'),s.avgRt.toFixed(2)]];
    cells.forEach(([l,v],i)=>{ const x=90+(i%3)*310, y=970+Math.floor(i/3)*250; c.fillStyle='rgba(255,255,255,.14)'; rr(c,x,y,280,220,32); c.fill();
      c.fillStyle='#fff'; c.font=`900 92px ${F}`; c.fillText(String(v),x+140,y+120); c.font=`700 34px ${F}`; c.globalAlpha=.8; c.fillText(l.toUpperCase(),x+140,y+180); c.globalAlpha=1; });
    let y=1530;
    if(s.best){ const {g,b}=s.best; c.fillStyle='rgba(0,0,0,.22)'; rr(c,90,y-70,900,170,32); c.fill(); c.fillStyle='#fff';
      c.font=`700 34px ${F}`; c.globalAlpha=.8; c.fillText(`🔥 ${T('cBest')} · ${fmtDate(g.date,{day:'numeric',month:'long'})}`,540,y-10); c.globalAlpha=1;
      c.font=`800 46px ${F}`; c.fillText(`${b.rating.toFixed(2)} · ${b.H}/${b.AB} H${b.HR?` · ${b.HR} HR`:''}${b.RBI?` · ${b.RBI} RBI`:''}`,540,y+55); y+=180; }
    if(s.ach.length){ c.font=`700 36px ${F}`; c.fillText('🏅 '+s.ach.slice(0,3).map(o=>achL(o.d.t)).join(' · '),540,y+20,960); }
    c.font=`800 50px ${F}`; c.fillText('softball.az',540,1850);
  }
  const fileName=()=>`softball-${YEAR}-${W?W.p.id:'me'}.png`;
  function blob(){ const cv=document.getElementById('wr-cv'); return new Promise(r=>cv?cv.toBlob(r,'image/png'):r(null)); }
  window.wrShare=async()=>{ const b=await blob(); if(!b) return; const f=new File([b],fileName(),{type:'image/png'}), url=`https://softball.az/#wrapped-${W.p.id}`;
    try{ if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],text:`${T('wrIntro')} — ${url}`}); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
    wrSave(); };
  window.wrSave=async()=>{ const b=await blob(); if(!b) return; const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=fileName(); document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1500); };
  window.wrGo=i=>go(i);
  window.wrClose=close; window.wrOpen=open;

  /* ---------- точки входа ---------- */
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).wrapped=id=>{ if(!S.players[id]){ home(); return; } player(id); setTimeout(()=>{ if(location.hash==='#wrapped-'+id) open(id); },60); };
  const hasYear=p=>(p.logAll||[]).some(x=>inYear(x.game));
  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''}; if(!hasYear(p)) return r;
    const btn=`<a class="btn wr-open" href="#wrapped-${p.id}">🎁 ${T('wrBtn')}</a>`;
    const top=/<\/div>\s*$/.test(r.top)?r.top.replace(/<\/div>\s*$/,btn+'</div>'):r.top+`<div class="btns pextra">${btn}</div>`;
    return {top,bottom:r.bottom}; };
  const season=()=>{ const d=new Date(), m=d.getMonth()+1, dd=d.getDate(), y=d.getFullYear(); return (y===YEAR&&m===12&&dd>=15)||(y===YEAR+1&&m===1); };
  const myPid=()=>{ try{ const C=CL.ctx().C; return C&&C.profile&&C.profile.player_id||null; }catch(e){ return null; } };
  function banner(){
    const a=document.getElementById('app'); if(!a||!season()||!S.league) return;
    const h=(location.hash||'').slice(1).split('-')[0]; if(h&&h!=='home') return;
    a.querySelector('.wr-ban')?.remove();
    const pid=myPid(), me=pid&&S.players[pid]&&hasYear(S.players[pid])?pid:null;
    const el=document.createElement('a'); el.className='wr-ban'; el.href=me?`#wrapped-${me}`:'#records';
    el.innerHTML=`<span class="wr-ban-g">🎁</span><span class="wr-ban-t"><b>${me?T('wrBanner'):T('wrBannerG')}</b><i>${me?T('wrBannerS'):T('wrBannerGS')}</i></span>${me?`<span class="wr-ban-go">${T('wrOpen')} ›</span>`:''}`;
    if(!me){ el.removeAttribute('href'); el.classList.add('static'); }
    const md=a.querySelector('.md-box'), after=a.querySelector('.cd-box')||a.querySelector('.gl-hero-box'); if(md) md.before(el); else if(after) after.after(el); else a.prepend(el);
  }
  const _route=route; route=function(){ _route(); try{ banner(); }catch(e){ console.warn('[wrapped]',e); } };
  let tries=0; const iv=setInterval(()=>{ tries++; if(myPid()||tries>20){ clearInterval(iv); try{ banner(); }catch(e){} } },700);
  window.addEventListener('hashchange',()=>{ if(W&&!/^#wrapped-/.test(location.hash)) close(true); });
})();
;
/* ==== push.js ==== */
/* Push-уведомления (22.12.2026): «Завтра игра — ты идёшь?», «Составы опубликованы», «Эфир начался», «Новый рейтинг и хайлайты».
   Каждый тип включается отдельно. Подписка хранится в Supabase (push_subs) через Edge Function push — ключи VAPID там же.
   iPhone/iPad: только если сайт установлен на экран «Домой» (iOS 16.4+). Android / компьютер — прямо в браузере.
   Где включить: меню → «🔔 Уведомления», страница «Мой профиль», полоска на главной (можно скрыть).
   Админ: в админке карточка «📣 Уведомления» — своё сообщение всем подписчикам. */
(function(){
  'use strict';
  const L={
    ru:{puNav:'Уведомления',puNavD:'игра, составы, эфир, рейтинг',puT:'🔔 Уведомления',puSub:'Сообщим о главном — без спама. Каждый тип можно выключить.',
      puOn:'Включить уведомления',puOff:'Выключить все',puTest:'Прислать тестовое',puTestOk:'Отправили — проверь уведомления',puSaved:'Сохранено',
      puGame:'Завтра игра — ты идёшь?',puGameD:'накануне в 18:00, если ты ещё не отметился',puLineup:'Составы опубликованы',puLineupD:'в какой ты команде и на какой позиции',
      puLive:'Эфир начался',puLiveD:'когда игра пошла в прямой эфир',puFresh:'Новый рейтинг и хайлайты',puFreshD:'когда после игры вышли оценки игроков и видео лучших моментов',
      puNo:'Этот браузер не поддерживает уведомления. Попробуй Chrome или Safari.',puIos:'На iPhone уведомления работают, только если сайт добавлен на экран «Домой» (iOS 16.4 и новее). Добавь иконку и открой сайт с неё.',puIosBtn:'Как добавить на экран',
      puDenied:'Уведомления запрещены в настройках браузера. Разреши их для softball.az в настройках сайта (значок 🔒 в адресной строке) или в настройках телефона, потом вернись сюда.',
      puErr:'Не получилось включить уведомления',puNoFn:'Уведомления ещё не настроены на сервере',puIsOn:'Уведомления включены',puIsOff:'Уведомления выключены',
      puBar:'Включи уведомления — узнаешь о составах, эфире и новом рейтинге',puBarGo:'Включить',
      puAdm:'📣 Уведомления',puAdmSent:(s,g)=>`Отправлено: ${s}${g?`, удалено старых подписок: ${g}`:''}`,
      puAdmMsg:'Сообщение всем подписчикам',puAdmTitle:'Заголовок',puAdmBody:'Текст',puAdmSend:'Отправить всем',puAdmConfirm:'Отправить это уведомление всем подписчикам?',puAdmHint:'Приходит всем, у кого включено «Завтра игра». Например: «Игра отменена из-за дождя».'},
    az:{puNav:'Bildirişlər',puNavD:'oyun, heyətlər, yayım, reytinq',puT:'🔔 Bildirişlər',puSub:'Yalnız vacib şeylər — spam yoxdur. Hər növü ayrıca söndürmək olar.',
      puOn:'Bildirişləri aç',puOff:'Hamısını söndür',puTest:'Test bildirişi göndər',puTestOk:'Göndərdik — bildirişlərə bax',puSaved:'Yadda saxlandı',
      puGame:'Sabah oyun — gəlirsən?',puGameD:'bir gün əvvəl saat 18:00-da, hələ qeyd etməmisənsə',puLineup:'Heyətlər açıqlandı',puLineupD:'hansı komandada və hansı mövqedəsən',
      puLive:'Canlı yayım başladı',puLiveD:'oyun canlı yayıma çıxanda',puFresh:'Yeni reytinq və ən yaxşı anlar',puFreshD:'oyundan sonra qiymətlər və video çıxanda',
      puNo:'Bu brauzer bildirişləri dəstəkləmir. Chrome və ya Safari ilə yoxla.',puIos:'iPhone-da bildirişlər yalnız sayt «Əsas ekrana» əlavə olunanda işləyir (iOS 16.4 və yeni). İkonu əlavə et və saytı ondan aç.',puIosBtn:'Ekrana necə əlavə etmək',
      puDenied:'Bildirişlər brauzer ayarlarında qadağandır. softball.az üçün sayt ayarlarında (ünvan sətrində 🔒) və ya telefon ayarlarında icazə ver, sonra bura qayıt.',
      puErr:'Bildirişləri açmaq alınmadı',puNoFn:'Bildirişlər serverdə hələ qurulmayıb',puIsOn:'Bildirişlər açıqdır',puIsOff:'Bildirişlər söndürülüb',
      puBar:'Bildirişləri aç — heyətlər, yayım və yeni reytinq barədə xəbər tut',puBarGo:'Aç',
      puAdm:'📣 Bildirişlər',puAdmSent:(s,g)=>`Göndərildi: ${s}${g?`, köhnə abunə silindi: ${g}`:''}`,
      puAdmMsg:'Bütün abunəçilərə mesaj',puAdmTitle:'Başlıq',puAdmBody:'Mətn',puAdmSend:'Hamıya göndər',puAdmConfirm:'Bu bildiriş bütün abunəçilərə göndərilsin?',puAdmHint:'«Sabah oyun» açıq olan hər kəsə gedir. Məsələn: «Yağışa görə oyun ləğv olundu».'},
    en:{puNav:'Notifications',puNavD:'games, lineups, live, ratings',puT:'🔔 Notifications',puSub:'Only what matters — no spam. Each type can be turned off.',
      puOn:'Turn on notifications',puOff:'Turn all off',puTest:'Send a test',puTestOk:'Sent — check your notifications',puSaved:'Saved',
      puGame:'Game tomorrow — coming?',puGameD:'the day before at 18:00, if you haven’t answered yet',puLineup:'Lineups are out',puLineupD:'which team and position you’re playing',
      puLive:'We’re live',puLiveD:'when the game starts streaming',puFresh:'New ratings and highlights',puFreshD:'when player ratings and the highlights video are out',
      puNo:'This browser doesn’t support notifications. Try Chrome or Safari.',puIos:'On iPhone, notifications work only when the site is added to the Home Screen (iOS 16.4+). Add the icon and open the site from it.',puIosBtn:'How to add it',
      puDenied:'Notifications are blocked in your browser settings. Allow them for softball.az in the site settings (🔒 in the address bar) or in your phone settings, then come back.',
      puErr:'Couldn’t turn on notifications',puNoFn:'Notifications aren’t set up on the server yet',puIsOn:'Notifications are on',puIsOff:'Notifications are off',
      puBar:'Turn on notifications — lineups, live games and new ratings',puBarGo:'Turn on',
      puAdm:'📣 Notifications',puAdmSent:(s,g)=>`Sent: ${s}${g?`, stale subscriptions removed: ${g}`:''}`,
      puAdmMsg:'Message to all subscribers',puAdmTitle:'Title',puAdmBody:'Text',puAdmSend:'Send to all',puAdmConfirm:'Send this notification to all subscribers?',puAdmHint:'Goes to everyone with “Game tomorrow” on. E.g. “Game cancelled due to rain”.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const TYPES=[['game','puGame','puGameD','⚾'],['lineup','puLineup','puLineupD','📋'],['live','puLive','puLiveD','🔴'],['fresh','puFresh','puFreshD','📊']];
  const ok=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
  const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const ls=(k,v)=>{ try{ if(v===undefined) return JSON.parse(localStorage.getItem(k)||'null'); localStorage.setItem(k,JSON.stringify(v)); }catch(e){ return null; } };
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } };
  const sb=()=>{ const c=ctx(); return c&&c.C&&c.C.sb; };
  const ICO=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/></svg>`;

  let reg=null;
  const ready=(async()=>{ if(!('serviceWorker' in navigator)) return null;
    try{ reg=await navigator.serviceWorker.register('sw.js',{scope:'./'}); return reg; }catch(e){ console.warn('[push] sw',e); return null; } })();
  if('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message',e=>{ if(e.data&&e.data.nav){ const u=new URL(e.data.nav); location.hash=u.hash; } });

  async function call(body){ const s=sb(); if(!s) throw new Error('no supabase');
    const {data,error}=await s.functions.invoke('push',{body}); if(error){ let m=''; try{ m=(await error.context.json()).error||''; }catch(e){} throw new Error(m||error.message); } if(data&&data.error) throw new Error(data.error); return data; }
  const b64=s=>{ const p='='.repeat((4-s.length%4)%4), r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/')); return Uint8Array.from(r,c=>c.charCodeAt(0)); };
  async function current(){ const r=await ready; if(!r||!ok()) return null; try{ return await r.pushManager.getSubscription(); }catch(e){ return null; } }

  const P={sub:null,prefs:ls('sb.push.prefs')||{game:true,lineup:true,live:true,fresh:true},busy:false};
  async function subscribe(){
    const perm=await Notification.requestPermission(); if(perm!=='granted'){ draw(); return; }
    const r=await ready; if(!r) throw new Error('sw');
    const {key}=await call({action:'key'});
    let s=await r.pushManager.getSubscription();
    if(!s) s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(key)});
    const res=await call({action:'subscribe',sub:s.toJSON(),prefs:P.prefs,lang:LANG});
    P.sub=s; if(res&&res.prefs){ P.prefs=res.prefs; ls('sb.push.prefs',P.prefs); }
  }
  async function unsubscribe(){ const s=await current(); if(s){ try{ await call({action:'unsubscribe',endpoint:s.endpoint}); }catch(e){} try{ await s.unsubscribe(); }catch(e){} } P.sub=null; }

  /* ---------- окно настроек ---------- */
  function body(){
    if(ios()&&!standalone()) return `<p class="cl-p">${T('puIos')}</p><div class="pu-acts"><button class="btn pri" onclick="CL.close();openInstall&&openInstall('ios')">📲 ${T('puIosBtn')}</button></div>`;
    if(!ok()) return `<p class="cl-p">${T('puNo')}</p>`;
    if(Notification.permission==='denied') return `<p class="cl-p">${T('puDenied')}</p>`;
    const on=!!P.sub;
    return `<p class="cl-p">${T('puSub')}</p>
      <div class="pu-list ${on?'':'off'}">${TYPES.map(([k,t,d,ic])=>`<label class="pu-row"><span class="pu-ic">${ic}</span><span class="pu-tx"><b>${T(t)}</b><i>${T(d)}</i></span>
        <input type="checkbox" class="pu-sw" ${P.prefs[k]!==false?'checked':''} ${on?'':'disabled'} onchange="PUSH.pref('${k}',this.checked)"></label>`).join('')}</div>
      <div class="pu-acts">${on?`<button class="btn" onclick="PUSH.test()">🧪 ${T('puTest')}</button><button class="btn" onclick="PUSH.off()">${T('puOff')}</button>`:`<button class="btn pri pu-big" onclick="PUSH.on()">🔔 ${T('puOn')}</button>`}</div>
      <div class="pu-st ${on?'on':''}">${on?'● '+T('puIsOn'):'○ '+T('puIsOff')}</div>`;
  }
  function draw(){ const el=document.getElementById('pu-body'); if(el) el.innerHTML=body(); drawMe(); drawBar(); }
  async function open(){ const c=ctx(); if(!c) return;
    P.sub=await current();
    c.openModal(c.sheetHead(T('puT'))+`<div id="pu-body" class="pu">${body()}</div>`);
    if(P.sub) try{ const r=await call({action:'status',endpoint:P.sub.endpoint}); if(r&&r.found&&r.prefs){ P.prefs=r.prefs; ls('sb.push.prefs',P.prefs); } else if(r&&r.found===false) await call({action:'subscribe',sub:P.sub.toJSON(),prefs:P.prefs,lang:LANG}); draw(); }catch(e){} }
  const busy=async f=>{ if(P.busy) return; P.busy=true; try{ await f(); }catch(e){ console.warn('[push]',e); toast((/push_config|not found|404|Failed to send/i.test(String(e&&e.message))?T('puNoFn'):T('puErr')+(e&&e.message?': '+String(e.message).slice(0,120):''))); } P.busy=false; draw(); };
  window.PUSH={ok:()=>ok()||ios(),ico:ICO,open,
    on:()=>busy(async()=>{ await subscribe(); if(P.sub) toast(T('puIsOn')); }),
    off:()=>busy(async()=>{ await unsubscribe(); toast(T('puIsOff')); }),
    pref:(k,v)=>busy(async()=>{ P.prefs={...P.prefs,[k]:v}; ls('sb.push.prefs',P.prefs); const s=await current(); if(s) await call({action:'prefs',endpoint:s.endpoint,prefs:P.prefs,lang:LANG}); toast(T('puSaved')); }),
    test:()=>busy(async()=>{ const s=await current(); if(s){ await call({action:'test',endpoint:s.endpoint}); toast(T('puTestOk')); } })};

  /* ---------- «Мой профиль»: карточка; главная: полоска-приглашение ---------- */
  function drawMe(){ if(!/^#me\b/.test(location.hash)) return; const a=document.getElementById('app'); if(!a||!a.querySelector('.me-head')||!PUSH.ok()) return;
    let el=a.querySelector('.pu-me'); if(!el){ el=document.createElement('div'); el.className='card pu-me'; a.querySelector('.me-head').after(el); }
    el.innerHTML=`<span class="pu-me-ic">${ICO}</span><span class="pu-me-tx"><b>${T('puNav')}</b><i>${P.sub?'● '+T('puIsOn'):T('puNavD')}</i></span><button class="btn sm ${P.sub?'':'pri'}" onclick="PUSH.open()">${P.sub?'⚙':T('puBarGo')}</button>`; }
  function drawBar(){ const a=document.getElementById('app'); if(!a) return; const h=(location.hash||'').slice(1).split('-')[0];
    const show=(!h||h==='home'||h==='rating')&&PUSH.ok()&&!P.sub&&!ls('sb.push.hide')&&!(ok()&&Notification.permission==='denied')&&ctx()&&ctx().C&&ctx().C.user;
    let el=a.querySelector('.pu-bar'); if(!show){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('div'); el.className='pu-bar'; const wr=a.querySelector('.wr-ban'), md=a.querySelector('.md-box'), after=a.querySelector('.cd-box')||a.querySelector('.gl-hero-box'); if(wr) wr.after(el); else if(md) md.before(el); else if(after) after.after(el); else a.prepend(el); }
    el.innerHTML=`<span class="pu-bar-ic">${ICO}</span><span class="pu-bar-tx">${T('puBar')}</span><button class="btn sm pri" onclick="PUSH.open()">${T('puBarGo')}</button><button class="pu-bar-x" aria-label="✕" onclick="localStorage.setItem('sb.push.hide','true');this.parentNode.remove()">✕</button>`; }

  /* ---------- админка ---------- */
  function drawAdm(){ if(!/^#admin\b/.test(location.hash)) return; const host=document.getElementById('adm-media')||document.getElementById('adm-live'); if(!host) return;
    let el=document.getElementById('adm-push'); if(!el){ el=document.createElement('div'); el.id='adm-push'; host.after(el); }
    el.innerHTML=`<div class="card adm-live pu-adm"><b>${T('puAdm')}</b>
      <label class="adm-vlab">${T('puAdmMsg')}<input id="pu-t" maxlength="80" placeholder="${T('puAdmTitle')}"></label>
      <textarea id="pu-b" maxlength="240" rows="2" placeholder="${T('puAdmBody')}"></textarea>
      <p class="cl-p muted">${T('puAdmHint')}</p><div class="adm-live-row"><button class="btn sm" onclick="PUSH.admMsg()">📣 ${T('puAdmSend')}</button></div></div>`; }
  PUSH.admMsg=()=>{ const t=(document.getElementById('pu-t')||{}).value||'', b=(document.getElementById('pu-b')||{}).value||''; if(!t.trim()) return;
    if(!confirm(T('puAdmConfirm'))) return;
    busy(async()=>{ const r=await call({action:'broadcast',title:t.trim(),body:b.trim()}); toast(T('puAdmSent')(r.sent||0,r.gone||0)); document.getElementById('pu-t').value=''; document.getElementById('pu-b').value=''; }); };

  const _route=route; route=function(){ _route(); setTimeout(()=>{ try{ drawMe(); drawBar(); drawAdm(); }catch(e){ console.warn('[push]',e); } },350); };
  ready.then(async()=>{ P.sub=await current(); setTimeout(()=>{ try{ drawMe(); drawBar(); drawAdm(); }catch(e){} },1500); });
  // при входе на сайт привязываем уже существующую подписку к игроку (чтобы приходили личные составы)
  let linked=false; setInterval(async()=>{ if(linked) return; const c=ctx(); if(!c||!c.C||!c.C.profile||!c.C.profile.player_id) return; linked=true;
    const s=await current(); if(s) try{ await call({action:'prefs',endpoint:s.endpoint,prefs:P.prefs,lang:LANG}); }catch(e){} drawBar(); },3000);
})();
;
/* ==== hall.js ==== */
/* Зал славы #hall (22.12.2026): итоги каждого года (чемпион, MVP, награды, рекорды) и рекорды клуба за всё время.
   Всё считается из протоколов само. Год = календарный: 2026 — «Межсезонье», с 2027 — «Сезон». Текущий год помечен «идёт». */
(function(){
  'use strict';
  const L={
    ru:{haNav:'Зал славы',haNavD:'чемпионы, MVP, рекорды',haT:'Зал славы',haSub:'Чемпионы, лучшие игроки и рекорды клуба. Страница пополняется каждый год.',haOff:y=>`Межсезонье ${y}`,haSea:y=>`Сезон ${y}`,haLive:'идёт · итоги предварительные',haDone:'завершён',
      haChamp:'Чемпион',haLead:'Лидирует',haTie:'Ничья по победам',haTies:n=>`${n} вничью`,haRuns:'ранов',haMvp:'MVP · лучшие по рейтингу',haAll:'За всё время',haAllS:'сумма по всем играм клуба',haRec:'Рекорды одной игры',haRecS:'за всю историю',
      haBat:'Лучший бьющий',haHR:'Король хоум-ранов',haRBI:'Король RBI',haGl:'Золотая перчатка',haIron:'Железный человек',haH:'Больше всех хитов',haG:n=>`${n} ${n%10===1&&n%100!==11?'игра':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'игры':'игр'}`,
      haLg:'Игры',haLh:'Хиты',haLhr:'Хоум-раны',haLrbi:'RBI',haLr:'Раны',haLpo:'Ауты в защите',haRt:'Рейтинг за игру',haNew:y=>`Сезон ${y} ещё не начался. Первое имя здесь может быть твоим.`,haTot:'Год в цифрах',haOpen:'Открыть Зал славы',haMin:'от 3 игр'},
    az:{haNav:'Şöhrət zalı',haNavD:'çempionlar, MVP, rekordlar',haT:'Şöhrət zalı',haSub:'Klubun çempionları, ən yaxşı oyunçuları və rekordları. Səhifə hər il yenilənir.',haOff:y=>`Mövsümlərarası ${y}`,haSea:y=>`${y} mövsümü`,haLive:'davam edir · ilkin yekun',haDone:'başa çatıb',
      haChamp:'Çempion',haLead:'Liderdir',haTie:'Qələbələr bərabərdir',haTies:n=>`${n} heç-heçə`,haRuns:'ran',haMvp:'MVP · reytinqə görə ən yaxşılar',haAll:'Bütün dövr üzrə',haAllS:'klubun bütün oyunları üzrə cəm',haRec:'Bir oyunun rekordları',haRecS:'bütün tarix üzrə',
      haBat:'Ən yaxşı vuruşçu',haHR:'Homeran kralı',haRBI:'RBI kralı',haGl:'Qızıl əlcək',haIron:'Dəmir adam',haH:'Ən çox hit',haG:n=>`${n} oyun`,
      haLg:'Oyunlar',haLh:'Hitlər',haLhr:'Homeranlar',haLrbi:'RBI',haLr:'Ranlar',haLpo:'Müdafiədə autlar',haRt:'Bir oyunda reytinq',haNew:y=>`${y} mövsümü hələ başlamayıb. Buradakı ilk ad səninki ola bilər.`,haTot:'İl rəqəmlərdə',haOpen:'Şöhrət zalını aç',haMin:'ən azı 3 oyun'},
    en:{haNav:'Hall of Fame',haNavD:'champions, MVPs, records',haT:'Hall of Fame',haSub:'Champions, top players and club records. A new page every year.',haOff:y=>`Off-season ${y}`,haSea:y=>`Season ${y}`,haLive:'in progress · not final yet',haDone:'final',
      haChamp:'Champion',haLead:'Leading',haTie:'Level on wins',haTies:n=>`${n} tied`,haRuns:'runs',haMvp:'MVP · best average rating',haAll:'All time',haAllS:'totals across every club game',haRec:'Single-game records',haRecS:'all time',
      haBat:'Best hitter',haHR:'Home run king',haRBI:'RBI king',haGl:'Golden glove',haIron:'Iron man',haH:'Most hits',haG:n=>`${n} ${n===1?'game':'games'}`,
      haLg:'Games',haLh:'Hits',haLhr:'Home runs',haLrbi:'RBI',haLr:'Runs',haLpo:'Defensive outs',haRt:'Game rating',haNew:y=>`Season ${y} hasn’t started yet. The first name here could be yours.`,haTot:'The year in numbers',haOpen:'Open the Hall of Fame',haMin:'3+ games'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);
  const yr=g=>+String(g.date).slice(0,4), KEYS=['G','AB','H','2B','3B','HR','BB','ROE','SAC','R','RBI','PO','A','E'];
  function agg(ok){
    return Object.values(S.players).map(p=>{ const t={G:0,rt:0,def:0}; for(const k of KEYS) t[k]=0;
      for(const {game,b} of p.logAll||[]) if(ok(game)){ t.G++; for(const k of KEYS) if(k!=='G') t[k]+=b[k]||0; t.rt+=b.rating||0; t.def+=(b.FPO??b.PO??0)+(b.A||0)*.8+(b.PK||0)*.5-(b.E||0)*1.5; }
      if(!t.G) return null; const tb=t.H+t['2B']+2*t['3B']+3*t.HR, d=t.AB+t.BB+t.ROE+t.SAC;
      t.RAT=t.rt/t.G; t.OPS=t.AB&&d?(t.H+t.BB+t.ROE)/d+tb/t.AB:0; t.DEF=t.def/t.G; return {p,t}; }).filter(Boolean); }
  const best=(a,f,n=1)=>a.filter(x=>f(x.t)>0).sort((x,y)=>f(y.t)-f(x.t)||x.t.G-y.t.G).slice(0,n);
  // при равенстве показываем всех, у кого столько же (до 3)
  const leaders=(a,f)=>{ const s=a.filter(x=>f(x.t)>0).sort((x,y)=>f(y.t)-f(x.t)); return s.filter(x=>Math.abs(f(x.t)-f(s[0].t))<1e-9); };
  const who=x=>`<a class="ha-who" href="#player-${x.p.id}">${av(x.p)}<b>${esc(pname(x.p))}</b></a>`;
  function teams(gs){ const m={}; let tie=0; for(const g of gs){ for(const k of ['A','B']){ const o=k==='A'?'B':'A', r=m[g.teams[k].name]=m[g.teams[k].name]||{n:g.teams[k].name,c:g.teams[k].color,w:0,r:0}; r.r+=g.score[k]; if(g.score[k]>g.score[o]) r.w++; } if(g.score.A===g.score.B) tie++; }
    return {t:Object.values(m).sort((a,b)=>b.w-a.w||b.r-a.r),tie}; }
  function year(y){
    const gs=S.games.filter(g=>g.stats&&yr(g)===y), live=y>=new Date().getFullYear(), a=agg(g=>yr(g)===y), q=a.filter(x=>x.t.G>=3), {t,tie}=teams(gs), even=t[1]&&t[0].w===t[1].w;
    const nm=y<2027?T('haOff')(y):T('haSea')(y), top=best(q,t=>t.RAT,3), sum=k=>a.reduce((s,x)=>s+x.t[k],0);
    const aw=[['OPS',T('haBat'),leaders(q,t=>t.OPS),v=>avg3(v),t=>t.OPS],['HR',T('haHR'),leaders(a,t=>t.HR),v=>v,t=>t.HR],['RBI',T('haRBI'),leaders(a,t=>t.RBI),v=>v,t=>t.RBI],['DEF',T('haGl'),leaders(q,t=>t.DEF),(v,x)=>x.t.PO+x.t.A,t=>t.DEF],['H',T('haH'),leaders(a,t=>t.H),v=>v,t=>t.H]];
    return `<section class="ha-y"><div class="ha-yh"><h2>${nm}</h2><span class="ha-st${live?' live':''}">${live?T('haLive'):T('haDone')}</span></div>
      <div class="ha-top"><div class="ha-champ" style="--c:${even?'#1F5FBF':t[0].c}"><span class="ha-cup" aria-hidden="true">🏆</span><div class="ha-ct"><span>${even?T('haTie'):live?T('haLead'):T('haChamp')}</span><b>${even?t.map(x=>esc(x.n)).join(' · '):esc(t[0].n)}</b></div>
        <div class="ha-sc">${t.map(x=>`<div><i style="background:${x.c}"></i><span>${esc(x.n)}</span><b>${x.w}</b><em>${x.r} ${T('haRuns')}</em></div>`).join('')}${tie?`<small>🤝 ${T('haTies')(tie)}</small>`:''}</div></div>
      <div class="card ha-mvp"><span class="eyebrow">${T('haMvp')}</span><div class="ha-pod">${[1,0,2].filter(i=>top[i]).map(i=>`<a class="ha-p p${i+1}" href="#player-${top[i].p.id}">${av(top[i].p,'m')}<b>${esc(first(top[i].p))}<br>${esc(last(top[i].p))}</b>${rt(Math.round(top[i].t.RAT*100)/100,'')}<span class="ha-step">${i+1}</span></a>`).join('')}</div></div></div>
      <div class="ha-aw">${aw.filter(x=>x[2].length).map(([ic,l,w,f,k])=>`<div class="card ha-a"><span class="ha-ic">${ic}</span><div class="ha-al"><span>${l}</span>${w.slice(0,3).map(who).join('')}</div><b class="ha-v">${f(k(w[0].t),w[0])}</b></div>`).join('')}</div>
      <div class="ha-tot"><span>${T('haTot')}</span>${[[gs.length,T('haLg')],[sum('R'),T('haLr')],[sum('H'),T('haLh')],[sum('HR'),T('haLhr')],[a.length,T('haPl')]].map(([v,l])=>`<div><b>${v}</b><i>${l}</i></div>`).join('')}</div></section>`;
  }
  Object.assign(I18N.ru,{haPl:'Игроков',haMore:n=>`и ещё ${n} с таким же результатом`}); Object.assign(I18N.az,{haPl:'Oyunçu',haMore:n=>`eyni nəticə ilə daha ${n} nəfər`}); Object.assign(I18N.en,{haPl:'Players',haMore:n=>`and ${n} more with the same total`});
  function allTime(){
    const a=agg(()=>true), lists=[['haLhr','HR'],['haLh','H'],['haLrbi','RBI'],['haLr','R'],['haLpo','PO'],['haLg','G']];
    const rec=[]; for(const [k,l,f] of [['H','haLh'],['HR','haLhr'],['RBI','haLrbi'],['R','haLr'],['PO','haLpo'],['rating','haRt',v=>v.toFixed(2)]]){ let m=null;
      for(const g of S.games) if(g.stats) for(const b of g.box){ const v=b[k]||0; if(v>0&&S.players[b.player]&&(!m||v>m.v)) m={v,g,p:S.players[b.player]}; }
      if(m) rec.push(`<a class="rec" href="#game-${m.g.id}"><span class="rl">${T(l)}</span><b class="rv">${f?f(m.v):m.v}</b>${av(m.p)}<span class="rp">${esc(pname(m.p))}<i>${fmtDate(m.g.date,{day:'numeric',month:'short',year:'numeric'})}</i></span></a>`); }
    return `<div class="section-title"><h2>${T('haAll')}</h2><span class="hint">${T('haAllS')}</span></div><div class="ha-lists">${lists.map(([l,k])=>{ const r=best(a,t=>t[k],5), mx=r[0]?r[0].t[k]:1, more=r[4]?a.filter(x=>x.t[k]===r[4].t[k]).length-r.filter(x=>x.t[k]===r[4].t[k]).length:0; return `<div class="card ha-l"><h3>${T(l)}</h3>${r.map((x,i)=>`<a href="#player-${x.p.id}"><em>${i&&x.t[k]===r[i-1].t[k]?'':r.findIndex(z=>z.t[k]===x.t[k])+1}</em>${av(x.p)}<span><b>${esc(pname(x.p))}</b><i style="width:${Math.round(100*x.t[k]/mx)}%"></i></span><strong>${x.t[k]}</strong></a>`).join('')}${more?`<small class="muted">${T('haMore')(more)}</small>`:''}</div>`; }).join('')}</div>
      <div class="section-title"><h2>${T('haRec')}</h2><span class="hint">${T('haRecS')}</span></div><div class="card reclist">${rec.join('')}</div>`;
  }
  function page(){
    const ys=[...new Set(S.games.filter(g=>g.stats).map(yr))].sort((a,b)=>b-a), nxt=S.start?+S.start.slice(0,4):0;
    app().innerHTML=`<div class="ha-hero"><span aria-hidden="true">🏆</span><div><h1>${T('haT')}</h1><p>${T('haSub')}</p></div></div>
      ${nxt&&!ys.includes(nxt)?`<div class="ha-new">✨ ${T('haNew')(nxt)}</div>`:''}${ys.map(year).join('')}${ys.length?allTime():''}`;
  }
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).hall=page;
  window.HALL={ico:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/></svg>'};
  // вход со страницы «Рекорды»
  const _r=recordsPage; FEATURE_ROUTES.records=recordsPage=function(id){ _r(id); const h=app().querySelector('.pagehead'); if(h) h.insertAdjacentHTML('afterend',`<a class="ha-link" href="#hall"><span>🏆</span><b>${T('haT')}</b><i>${T('haNavD')}</i><em>›</em></a>`); };
})();
;
/* ==== goals.js ==== */
/* Цели игрока на сезон (22.12.2026): до 3 целей, прогресс в профиле и в «Моём профиле», салют при выполнении.
   Таблица goals (schema.sql 6v): видят все, меняет сам игрок (или админ). Прогресс считается из протоколов этого года. */
(function(){
  'use strict';
  const L={
    ru:{goT:y=>`Цели на ${y}`,goAdd:'Поставить цель',goEdit:'Изменить',goHint:'видно всем · до 3 целей',goEmpty:y=>`Чего хочешь добиться в ${y}? Поставь цель — сайт сам будет считать прогресс после каждой игры.`,goSave:'Сохранить',goMore:'+ Ещё цель',goDel:'Убрать',goSaved:'Цели сохранены',goErr:'Не получилось сохранить цели',goNoT:'Цели ещё не настроены на сервере',
      goDone:'Выполнено!',goLeft:n=>`осталось ${n}`,goPace:(n,u)=>`такими темпами к концу года: ~${n}`,goNow:'сейчас',goOk:'держишь планку',goBelow:v=>`не хватает ${v}`,goWait:'засчитывается от 3 игр',goStart:y=>`отсчёт с 1 января ${y}`,goPrev:(v,g,m)=>`В 2026: ${v} (${g})`,goBad:'Проверь числа',
      goM:{H:'Хиты',HR:'Хоум-раны',RBI:'RBI',R:'Раны',G:'Игры',W:'Победы',PO:'Ауты в защите',XBH:'Дабл + трипл + HR',AVG:'AVG',OPS:'OPS',RAT:'Средний рейтинг'}},
    az:{goT:y=>`${y} hədəfləri`,goAdd:'Hədəf qoy',goEdit:'Dəyiş',goHint:'hamı görür · ən çoxu 3 hədəf',goEmpty:y=>`${y}-də nəyə nail olmaq istəyirsən? Hədəf qoy — sayt hər oyundan sonra irəliləyişi özü hesablayacaq.`,goSave:'Yadda saxla',goMore:'+ Daha bir hədəf',goDel:'Sil',goSaved:'Hədəflər yadda saxlandı',goErr:'Hədəfləri saxlamaq alınmadı',goNoT:'Hədəflər serverdə hələ qurulmayıb',
      goDone:'Yerinə yetirildi!',goLeft:n=>`${n} qalıb`,goPace:n=>`bu templə ilin sonunda: ~${n}`,goNow:'indi',goOk:'səviyyəni saxlayırsan',goBelow:v=>`${v} çatmır`,goWait:'ən azı 3 oyundan sonra sayılır',goStart:y=>`hesablama 1 yanvar ${y}-dən`,goPrev:(v,g)=>`2026-da: ${v} (${g})`,goBad:'Rəqəmləri yoxla',
      goM:{H:'Hitlər',HR:'Homeranlar',RBI:'RBI',R:'Ranlar',G:'Oyunlar',W:'Qələbələr',PO:'Müdafiədə autlar',XBH:'Dabl + tripl + HR',AVG:'AVG',OPS:'OPS',RAT:'Orta reytinq'}},
    en:{goT:y=>`${y} goals`,goAdd:'Set a goal',goEdit:'Edit',goHint:'visible to everyone · up to 3',goEmpty:y=>`What do you want to achieve in ${y}? Set a goal and the site will track it after every game.`,goSave:'Save',goMore:'+ Another goal',goDel:'Remove',goSaved:'Goals saved',goErr:'Couldn’t save goals',goNoT:'Goals aren’t set up on the server yet',
      goDone:'Done!',goLeft:n=>`${n} to go`,goPace:n=>`on pace for ~${n} by year end`,goNow:'now',goOk:'on target',goBelow:v=>`${v} short`,goWait:'counts from 3 games',goStart:y=>`starts January 1, ${y}`,goPrev:(v,g)=>`In 2026: ${v} (${g})`,goBad:'Check the numbers',
      goM:{H:'Hits',HR:'Home runs',RBI:'RBI',R:'Runs',G:'Games',W:'Wins',PO:'Defensive outs',XBH:'Extra-base hits',AVG:'AVG',OPS:'OPS',RAT:'Average rating'}}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);
  const RATE={AVG:[.01,1,3],OPS:[.01,5,3],RAT:[1,10,2]}, KEYS=['H','HR','RBI','R','XBH','G','W','PO','AVG','OPS','RAT'];
  const year=()=>S.start?+S.start.slice(0,4):new Date().getFullYear();
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } };
  const mine=()=>{ const c=ctx(); return c&&c.C&&c.C.profile&&c.C.profile.player_id||null; };
  const can=id=>{ const c=ctx(); return !!c&&(mine()===id||c.isAdmin()); };
  function val(p,k,y){
    const log=(p.logAll||[]).filter(x=>+String(x.game.date).slice(0,4)===y), s=f=>log.reduce((a,x)=>a+(f(x.b,x.game)||0),0), G=log.length;
    if(k==='G') return {v:G,G}; if(k==='W') return {v:s((b,g)=>g.winner===b.team?1:0),G}; if(k==='XBH') return {v:s(b=>(b['2B']||0)+(b['3B']||0)+(b.HR||0)),G};
    if(k==='RAT') return {v:G?s(b=>b.rating)/G:0,G}; const AB=s(b=>b.AB), H=s(b=>b.H);
    if(k==='AVG') return {v:AB?H/AB:0,G};
    if(k==='OPS'){ const on=H+s(b=>b.BB)+s(b=>b.ROE), d=AB+s(b=>b.BB)+s(b=>b.ROE)+s(b=>b.SAC), tb=H+s(b=>b['2B'])+2*s(b=>b['3B'])+3*s(b=>b.HR); return {v:(d?on/d:0)+(AB?tb/AB:0),G}; }
    return {v:s(b=>b[k]),G};
  }
  const fmt=(k,v)=>RATE[k]?Number(v).toFixed(RATE[k][2]).replace(/^0\./,'.'):String(Math.round(v));
  const D={rows:null,at:0,busy:null,err:false};
  function load(force){ const c=ctx(); if(!c||!c.C||!c.C.sb) return Promise.resolve(); if(D.busy) return D.busy; if(!force&&D.rows&&Date.now()-D.at<60000) return Promise.resolve();
    return D.busy=(async()=>{ const {data,error}=await c.C.sb.from('goals').select('player_id,season,metric,target').eq('season',year()); if(error){ D.err=true; throw error; } D.err=false; D.rows=data||[]; D.at=Date.now(); })().catch(e=>console.warn('[goals]',e)).finally(()=>{ D.busy=null; }); }
  const of=id=>(D.rows||[]).filter(r=>r.player_id===id&&r.season===year()&&KEYS.includes(r.metric)).sort((a,b)=>KEYS.indexOf(a.metric)-KEYS.indexOf(b.metric));
  function goal(p,r){
    const y=year(), k=r.metric, tg=+r.target, {v,G}=val(p,k,y), rate=!!RATE[k], ok=rate?G>=3&&v+1e-9>=tg:v>=tg, pc=Math.max(0,Math.min(100,100*v/tg)), now=new Date(), st=new Date(y,0,1), days=(now-st)/864e5; let sub;
    if(now<st) sub=T('goStart')(y); else if(rate) sub=G<3?T('goWait'):ok?T('goOk'):T('goBelow')(fmt(k,tg-v)); else if(ok) sub='🎉 '+T('goDone'); else { sub=T('goLeft')(Math.ceil(tg-v)); if(G>=3&&days>=20) sub+=' · '+T('goPace')(Math.round(v/days*365)); }
    return `<div class="go-g${ok?' ok':''}" data-k="${k}"><div class="go-h"><b>${T('goM')[k]}</b><span><strong>${G||!rate?fmt(k,v):'–'}</strong> / ${fmt(k,tg)}</span></div><div class="go-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc)}"><i style="width:${pc}%"></i></div><small>${sub}</small></div>`;
  }
  function html(p){
    if(!D.rows) return ''; const rs=of(p.id), ed=can(p.id), y=year(); if(!rs.length&&mine()!==p.id) return '';
    return `<div class="section-title"><h2>${T('goT')(y)}</h2>${rs.length&&ed?`<button class="btn sm" onclick="GOALS.edit('${p.id}')">${T('goEdit')}</button>`:''}</div>
      <div class="card go-c">${rs.length?`<div class="go-l">${rs.map(r=>goal(p,r)).join('')}</div>`:`<div class="go-e"><p>${T('goEmpty')(y)}</p><button class="btn pri" onclick="GOALS.edit('${p.id}')">${T('goAdd')}</button></div>`}</div>`;
  }
  function party(el,p){ // салют один раз на устройство
    el.querySelectorAll('.go-g.ok').forEach(g=>{ if(RATE[g.dataset.k]||mine()!==p.id) return; const r=of(p.id).find(x=>x.metric===g.dataset.k), key=`sb.goal.${p.id}.${year()}.${g.dataset.k}.${r&&r.target}`; try{ if(localStorage.getItem(key)) return; localStorage.setItem(key,'1'); }catch(e){ return; }
      if(matchMedia('(prefers-reduced-motion:reduce)').matches) return; g.insertAdjacentHTML('beforeend',`<div class="go-cf">${Array.from({length:26},(_,i)=>`<i style="--x:${Math.round(Math.cos(i*2.4)*(60+i*5))}px;--y:${Math.round(-40-Math.abs(Math.sin(i*1.7))*90)}px;--h:${i*47%360};--d:${i%6*40}ms"></i>`).join('')}</div>`); setTimeout(()=>{ const c=g.querySelector('.go-cf'); c&&c.remove(); },2200); }); }
  function draw(){ document.querySelectorAll('.goals-box').forEach(el=>{ const p=S.players[el.dataset.p]; if(!p) return; const h=html(p); if(el._h!==h){ el._h=h; el.innerHTML=h; party(el,p); } }); }

  /* ---------- окно ---------- */
  let E=null;
  const row=(r,i)=>{ const p=S.players[E.id], v=val(p,r.metric,2026), rt=RATE[r.metric]; return `<div class="go-r"><select aria-label="${T('goT')(year())}" onchange="GOALS.set(${i},'metric',this.value)">${KEYS.map(k=>`<option value="${k}" ${k===r.metric?'selected':''} ${k!==r.metric&&E.rows.some(x=>x.metric===k)?'disabled':''}>${T('goM')[k]}</option>`).join('')}</select>
    <input type="number" inputmode="decimal" min="${rt?rt[0]:1}" max="${rt?rt[1]:999}" step="${rt?'any':1}" value="${r.target??''}" aria-label="${T('goM')[r.metric]}" oninput="GOALS.set(${i},'target',this.value)"><button type="button" class="go-x" aria-label="${T('goDel')}" onclick="GOALS.del(${i})">✕</button>${v.G?`<small>${T('goPrev')(fmt(r.metric,v.v),T('haG')(v.G))}</small>`:''}</div>`; };
  function form(){ return `<div class="go-f">${E.rows.map(row).join('')}${E.rows.length<3?`<button type="button" class="btn sm" onclick="GOALS.add()">${T('goMore')}</button>`:''}<button type="button" class="btn pri go-s" onclick="GOALS.save()">${T('goSave')}</button><p class="cl-p muted">${T('goHint')}</p></div>`; }
  const redraw=()=>{ const el=document.getElementById('go-form'); if(el) el.innerHTML=form(); };
  function edit(id){ const c=ctx(); if(!c||!can(id)) return; const rs=of(id).map(r=>({metric:r.metric,target:RATE[r.metric]?Number(r.target).toFixed(RATE[r.metric][2]):+r.target})); E={id,rows:rs.length?rs:[{metric:'H',target:''}]}; c.openModal(c.sheetHead('🎯 '+T('goT')(year()))+`<div id="go-form">${form()}</div>`); }
  async function save(){ const c=ctx(); if(!c||!E||E.busy) return; const rows=E.rows.filter(r=>String(r.target).trim()!=='').map(r=>({metric:r.metric,target:parseFloat(String(r.target).replace(',','.'))}));
    if(rows.some(r=>{ const t=RATE[r.metric]; return !isFinite(r.target)||r.target<(t?t[0]:1)||r.target>(t?t[1]:999)||(!t&&r.target%1); })){ toast(T('goBad')); return; }
    E.busy=true; const y=year(), sb=c.C.sb, id=E.id;
    try{ const gone=of(id).map(r=>r.metric).filter(m=>!rows.some(r=>r.metric===m));
      for(const m of gone){ const {error}=await sb.from('goals').delete().eq('player_id',id).eq('season',y).eq('metric',m); if(error) throw error; }
      if(rows.length){ const {error}=await sb.from('goals').upsert(rows.map(r=>({player_id:id,season:y,...r})),{onConflict:'player_id,season,metric'}); if(error) throw error; }
      D.rows=(D.rows||[]).filter(r=>!(r.player_id===id&&r.season===y)).concat(rows.map(r=>({player_id:id,season:y,...r}))); D.at=Date.now(); c.closeModal(); toast(T('goSaved')); draw();
    }catch(e){ console.warn('[goals]',e); toast(/PGRST205|42P01|schema cache/.test(e.code+' '+e.message)?T('goNoT'):T('goErr')); if(E) E.busy=false; } }
  window.GOALS={edit,save,draw,load,add:()=>{ const k=KEYS.find(k=>!E.rows.some(r=>r.metric===k)); E.rows.push({metric:k,target:''}); redraw(); },del:i=>{ E.rows.splice(i,1); redraw(); },set:(i,f,v)=>{ E.rows[i][f]=v; if(f==='metric'){ E.rows[i].target=''; redraw(); } }};

  /* ---------- где показываем ---------- */
  const _pe=window.playerExtras; window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''}; return {top:r.top+`<div class="goals-box" data-p="${p.id}">${html(p)}</div>`,bottom:r.bottom}; };
  function sync(){ const h=(location.hash||'').slice(1).split('-')[0]; if(h!=='player'&&h!=='me') return;
    if(h==='me'){ const g=document.querySelector('#app .me-grid'), id=mine(); if(g&&id&&S.players[id]&&!document.querySelector('.goals-box')) g.insertAdjacentHTML('beforebegin',`<div class="goals-box" data-p="${id}"></div>`); }
    load().then(draw); }
  const _route=route; route=function(){ _route(); try{ sync(); }catch(e){ console.warn('[goals]',e); } };
  let n=0; const iv=setInterval(()=>{ n++; const c=ctx(); if((c&&c.C&&c.C.ready)||n>25){ clearInterval(iv); try{ sync(); }catch(e){} } },600);
})();
;
/* ==== predict.js ==== */
/* Прогнозы на игру #predict (22.12.2026): до начала игры каждый вошедший угадывает счёт и игрока матча.
   Очки (макс. 10): победитель 3 · игрок матча 3 · раны каждой команды: точно 2, ошибка до 2 ранов — 1.
   Таблица predictions и функции pred_* — schema.sql 6v. Чужие прогнозы сервер отдаёт только после начала игры. */
(function(){
  'use strict';
  const L={
    ru:{prNav:'Прогнозы',prNavD:'угадай счёт и игрока матча',prT:'Прогнозы на игру',prSub:'Угадай счёт и игрока матча до начала игры. За точность — очки, лучший прогнозист — в таблице.',prGo:'Сделать прогноз',prEdit:'Изменить',prCard:'Кто победит?',prMy:'Твой прогноз',prN:n=>`прогнозов: ${n}`,prFirst:'пока никто не угадывал — будь первым',
      prWho:'Кто победит?',prScore:'Счёт',prMvp:'Игрок матча',prMvpAny:'— выбери игрока —',prGoing:'Идут на игру',prAll:'Все игроки',prSave:'Сохранить прогноз',prSaved:'Прогноз принят',prErr:'Не получилось сохранить прогноз',prClosed:'Игра уже началась, прогнозы закрыты',prNoT:'Прогнозы ещё не настроены на сервере',prPick:'Сначала выбери победителя',prTie:'Ничья',
      prLogin:'Войди на сайт, чтобы сделать прогноз. Можно и болельщикам.',prNoEv:'Следующая игра ещё не назначена. Как только она появится в расписании, здесь откроются прогнозы.',prUntil:d=>`принимаем до ${d}`,prHid:'Прогнозы других откроются, когда начнётся игра.',prOpen:'Прогнозы на эту игру',prWait:'Очки появятся, когда выйдет протокол.',
      prLast:'Прошлая игра',prTop:y=>`Лучшие прогнозисты ${y}`,prPts:'очки',prAvg:'в среднем',prNone:'Таблица появится после первой игры с прогнозами.',prHow:'Как считаются очки',prR:[['Угадал победителя (или ничью)','+3'],['Угадал игрока матча','+3'],['Раны команды точно','+2'],['Раны команды с ошибкой 1–2','+1']],prRm:'Раны считаются отдельно для каждой команды. Максимум за игру — 10 очков. Игрок матча — у кого лучший рейтинг в протоколе.'},
    az:{prNav:'Proqnozlar',prNavD:'hesabı və oyunun ən yaxşısını tap',prT:'Oyun proqnozları',prSub:'Oyun başlayana qədər hesabı və oyunun ən yaxşısını tap. Dəqiqliyə görə xal, ən yaxşı proqnozçu cədvəldə.',prGo:'Proqnoz ver',prEdit:'Dəyiş',prCard:'Kim qalib gələcək?',prMy:'Sənin proqnozun',prN:n=>`proqnoz: ${n}`,prFirst:'hələ heç kim proqnoz verməyib — birinci ol',
      prWho:'Kim qalib gələcək?',prScore:'Hesab',prMvp:'Oyunun ən yaxşısı',prMvpAny:'— oyunçu seç —',prGoing:'Oyuna gələnlər',prAll:'Bütün oyunçular',prSave:'Proqnozu saxla',prSaved:'Proqnoz qəbul olundu',prErr:'Proqnozu saxlamaq alınmadı',prClosed:'Oyun artıq başlayıb, proqnozlar bağlıdır',prNoT:'Proqnozlar serverdə hələ qurulmayıb',prPick:'Əvvəlcə qalibi seç',prTie:'Heç-heçə',
      prLogin:'Proqnoz vermək üçün sayta daxil ol. Azarkeşlər də verə bilər.',prNoEv:'Növbəti oyun hələ təyin olunmayıb. Cədvələ əlavə olunan kimi proqnozlar burada açılacaq.',prUntil:d=>`${d}-dək qəbul edirik`,prHid:'Başqalarının proqnozları oyun başlayanda açılacaq.',prOpen:'Bu oyuna proqnozlar',prWait:'Xallar protokol çıxandan sonra görünəcək.',
      prLast:'Keçən oyun',prTop:y=>`${y}: ən yaxşı proqnozçular`,prPts:'xal',prAvg:'orta',prNone:'Cədvəl proqnozlu ilk oyundan sonra görünəcək.',prHow:'Xallar necə hesablanır',prR:[['Qalibi (və ya heç-heçəni) tapdın','+3'],['Oyunun ən yaxşısını tapdın','+3'],['Komandanın ranları dəqiq','+2'],['Komandanın ranlarında 1–2 səhv','+1']],prRm:'Ranlar hər komanda üçün ayrıca sayılır. Bir oyunda ən çoxu 10 xal. Oyunun ən yaxşısı — protokolda reytinqi ən yüksək olan oyunçu.'},
    en:{prNav:'Predictions',prNavD:'call the score and the MVP',prT:'Game predictions',prSub:'Call the score and the player of the game before first pitch. Earn points and climb the table.',prGo:'Make a prediction',prEdit:'Edit',prCard:'Who will win?',prMy:'Your prediction',prN:n=>`predictions: ${n}`,prFirst:'nobody has predicted yet — be the first',
      prWho:'Who will win?',prScore:'Score',prMvp:'Player of the game',prMvpAny:'— pick a player —',prGoing:'Coming to the game',prAll:'All players',prSave:'Save prediction',prSaved:'Prediction saved',prErr:'Couldn’t save your prediction',prClosed:'The game has started, predictions are closed',prNoT:'Predictions aren’t set up on the server yet',prPick:'Pick a winner first',prTie:'Tie',
      prLogin:'Sign in to make a prediction. Fans are welcome too.',prNoEv:'The next game isn’t scheduled yet. Predictions open here as soon as it is.',prUntil:d=>`open until ${d}`,prHid:'Other predictions are revealed when the game starts.',prOpen:'Predictions for this game',prWait:'Points appear once the box score is out.',
      prLast:'Last game',prTop:y=>`Best predictors ${y}`,prPts:'points',prAvg:'average',prNone:'The table appears after the first game with predictions.',prHow:'How points work',prR:[['Correct winner (or tie)','+3'],['Correct player of the game','+3'],['A team’s runs exactly','+2'],['A team’s runs within 1–2','+1']],prRm:'Runs are scored separately for each team. Max 10 points a game. The player of the game is whoever has the best rating in the box score.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);
  const TM=[{k:'bina',n:'Bina Warriors',c:'#D85A30'},{k:'gilavar',n:'Gilavar Baku',c:'#1f6fc0'}];
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } }, page=()=>(location.hash||'').slice(1).split('-')[0];
  const dayOf=iso=>new Date(new Date(iso).getTime()+4*3600e3).toISOString().slice(0,10);
  const nextEv=()=>{ const c=ctx(); return c&&c.C&&(c.C.events||[]).filter(e=>e.status==='planned').sort((a,b)=>a.starts_at<b.starts_at?-1:1)[0]||null; };
  const D={rows:null,cnt:{},at:0,busy:null,F:null};
  function load(force){ const c=ctx(); if(!c||!c.C||!c.C.sb) return Promise.resolve(); if(D.busy) return D.busy; if(!force&&D.rows&&Date.now()-D.at<45000) return Promise.resolve();
    return D.busy=(async()=>{ const sb=c.C.sb, {data,error}=await sb.rpc('pred_list'); if(error) throw error; D.rows=data||[]; const e=nextEv(); if(e){ const d=dayOf(e.starts_at), r=await sb.rpc('pred_count',{p_day:d}); if(!r.error&&typeof r.data==='number') D.cnt[d]=r.data; } D.at=Date.now(); })().catch(e=>{ console.warn('[predict]',e); }).finally(()=>{ D.busy=null; }); }
  const nameOf=r=>{ const p=r.player_id&&S.players[r.player_id]; return p?pname(p):(r.name||'—'); };
  function result(day){ const g=S.games.find(g=>g.date===day&&g.stats); if(!g) return null; const o={g,mvp:g.mvp&&g.mvp.player}; for(const k of ['A','B']) o[/bina/i.test(g.teams[k].name)?'bina':'gilavar']=g.score[k]; return o; }
  function pts(r,o){ const s=x=>Math.sign(x.bina-x.gilavar), run=k=>{ const d=Math.abs(r[k]-o[k]); return d===0?2:d<=2?1:0; }; return (s(r)===s(o)?3:0)+(r.mvp&&r.mvp===o.mvp?3:0)+run('bina')+run('gilavar'); }
  const scr=r=>`<span class="pr-s"><i style="background:${TM[0].c}"></i>${TM[0].n.split(' ')[0]} <b>${r.bina}:${r.gilavar}</b> ${TM[1].n.split(' ')[0]}<i style="background:${TM[1].c}"></i></span>`;
  const mv=id=>id&&S.players[id]?`<span class="pr-m">⭐ ${esc(pname(S.players[id]))}</span>`:'';
  const when=e=>new Date(e.starts_at).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Baku'});
  const evDate=e=>fmtDate(dayOf(e.starts_at),{day:'numeric',month:'long'})+' · '+when(e);

  /* ---------- форма ---------- */
  function formHTML(){
    const e=nextEv(), c=ctx(); if(!e) return `<div class="card empty">${T('prNoEv')}</div>`;
    const day=dayOf(e.starts_at), me=(D.rows||[]).find(r=>r.mine&&r.day===day), open=Date.now()<new Date(e.starts_at), n=D.cnt[day]||0;
    const head=`<div class="pr-h"><div><span class="eyebrow">${T('cNextOne')}</span><b>${evDate(e)}</b></div><span class="pr-n">🔮 ${T('prN')(n)}</span></div>`;
    if(!open){ const rs=(D.rows||[]).filter(r=>r.day===day); return `<div class="card pr-c">${head}<p class="muted">${T('prClosed')}. ${T('prWait')}</p>${list(rs,null)}</div>`; }
    if(!c.C.user) return `<div class="card pr-c">${head}<p>${T('prLogin')}</p><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button></div>`;
    if(!D.F||D.F.ev!==e.id) D.F={ev:e.id,bina:me?me.bina:null,gilavar:me?me.gilavar:null,mvp:me?me.mvp||'':'',edit:!me,had:!!me}; else if(me&&!D.F.had){ Object.assign(D.F,{had:true}); if(D.F.bina==null) Object.assign(D.F,{bina:me.bina,gilavar:me.gilavar,mvp:me.mvp||'',edit:false}); }
    const F=D.F; if(!F.edit&&me) return `<div class="card pr-c">${head}<div class="pr-mine"><span class="eyebrow">${T('prMy')}</span>${scr(me)}${mv(me.mvp)}</div><div class="pr-b"><button class="btn" onclick="PRED.edit()">${T('prEdit')}</button><small>${T('prUntil')(when(e))}</small></div><p class="cl-p muted">${T('prHid')}</p></div>`;
    const yes=new Set([...(c.C.rsvps||[]).filter(r=>r.event_id===e.id&&r.status==='yes').map(r=>{ const pr=(c.C.profiles||{})[r.user_id]; return pr&&pr.player_id; }),...(c.C.wa||[]).filter(w=>w.event_id===e.id).map(w=>w.player_id)].filter(Boolean));
    const ps=playersArr().slice().sort((a,b)=>pname(a).localeCompare(pname(b))), op=p=>`<option value="${p.id}" ${F.mvp===p.id?'selected':''}>${esc(pname(p))}${p.number!=null&&p.number!==''?' · #'+esc(String(p.number)):''}</option>`, going=ps.filter(p=>yes.has(p.id));
    const st=t=>`<div class="pr-t${F.bina!=null&&(t.k==='bina'?F.bina>F.gilavar:F.gilavar>F.bina)?' on':''}" style="--c:${t.c}"><button type="button" class="pr-w" onclick="PRED.win('${t.k}')">${t.n}</button><div class="pr-st"><button type="button" aria-label="−1" onclick="PRED.step('${t.k}',-1)">−</button><output>${F[t.k]??'–'}</output><button type="button" aria-label="+1" onclick="PRED.step('${t.k}',1)">+</button></div></div>`;
    return `<div class="card pr-c">${head}<h3>${T('prWho')}</h3><div class="pr-ts">${st(TM[0])}<span class="pr-v">${F.bina!=null&&F.bina===F.gilavar?T('prTie'):':'}</span>${st(TM[1])}</div>
      <label class="pr-l">${T('prMvp')}<select onchange="PRED.mvp(this.value)"><option value="">${T('prMvpAny')}</option>${going.length?`<optgroup label="${T('prGoing')}">${going.map(op).join('')}</optgroup><optgroup label="${T('prAll')}">${ps.filter(p=>!yes.has(p.id)).map(op).join('')}</optgroup>`:ps.map(op).join('')}</select></label>
      <div class="pr-b"><button class="btn pri" onclick="PRED.save()">🔮 ${T('prSave')}</button><small>${T('prUntil')(when(e))}</small></div></div>`;
  }
  function list(rs,o){ const a=rs.map(r=>({r,p:o?pts(r,o):null})).sort((x,y)=>(y.p||0)-(x.p||0)); if(!a.length) return '';
    return `<div class="pr-list">${a.map(({r,p})=>`<div class="pr-r${r.mine?' me':''}">${r.player_id&&S.players[r.player_id]?av(S.players[r.player_id]):`<span class="av s">${esc((r.name||'?').slice(0,1).toUpperCase())}</span>`}<div><b>${esc(nameOf(r))}</b><span>${scr(r)}${mv(r.mvp)}</span></div>${p!=null?`<strong>+${p}</strong>`:''}</div>`).join('')}</div>`; }
  function table(){
    const rows=(D.rows||[]).map(r=>({r,o:result(r.day)})).filter(x=>x.o); if(!rows.length) return `<div class="card empty">${T('prNone')}</div>`;
    const days=[...new Set(rows.map(x=>x.r.day))].sort(), last=days[days.length-1], y=last.slice(0,4), m={};
    for(const {r,o} of rows) if(r.day.slice(0,4)===y){ const k=r.who, t=m[k]=m[k]||{r,p:0,g:0}; t.p+=pts(r,o); t.g++; if(r.mine) t.r=r; }
    const o=result(last), a=Object.values(m).sort((x,z)=>z.p-x.p||x.g-z.g);
    return `<div class="section-title"><h2>${T('prTop')(y)}</h2></div><div class="card pr-top">${a.map((t,i)=>`<div class="pr-r${t.r.mine?' me':''}"><em>${['🥇','🥈','🥉'][i]||i+1}</em>${t.r.player_id&&S.players[t.r.player_id]?av(S.players[t.r.player_id]):`<span class="av s">${esc((t.r.name||'?').slice(0,1).toUpperCase())}</span>`}<div><b>${esc(nameOf(t.r))}</b><span>${T('haG')(t.g)} · ${T('prAvg')} ${(t.p/t.g).toFixed(1)}</span></div><strong>${t.p}</strong></div>`).join('')}</div>
      <div class="section-title"><h2>${T('prLast')}</h2><a class="hint" href="#game-${o.g.id}">${fmtDate(last,{day:'numeric',month:'long'})} · ${scr(o)} ›</a></div><div class="card">${list(rows.filter(x=>x.r.day===last).map(x=>x.r),o)}</div>`;
  }
  const html=()=>`<div class="pagehead"><span class="eyebrow">Softball Baku</span><h1>${T('prT')}</h1><p>${T('prSub')}</p></div><div id="pr-form">${formHTML()}</div><div id="pr-table">${table()}</div>
      <div class="section-title"><h2>${T('prHow')}</h2></div><div class="card pr-how">${T('prR').map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}<p class="muted">${T('prRm')}</p></div>`;
  function predPage(){ app().innerHTML=html(); wait(); }
  function drawForm(){ const f=document.getElementById('pr-form'); if(f) f.innerHTML=formHTML(); }
  function draw(){ if(page()==='predict'){ drawForm(); const t=document.getElementById('pr-table'); if(t) t.innerHTML=table(); } card(); }

  /* ---------- карточка на главной ---------- */
  function card(){
    const a=document.getElementById('cl-next'); let el=document.getElementById('pr-card'); const e=nextEv(), c=ctx();
    if(!a||!e||!D.rows||Date.now()>new Date(e.starts_at).getTime()+3*3600e3){ if(el) el.remove(); return; }
    const day=dayOf(e.starts_at), me=D.rows.find(r=>r.mine&&r.day===day), open=Date.now()<new Date(e.starts_at), n=D.cnt[day]||0; if(!open&&!n){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('a'); el.id='pr-card'; el.className='card pr-card'; el.href='#predict'; } if(el.previousElementSibling!==a) a.after(el);
    el.innerHTML=`<span class="pr-ball" aria-hidden="true">🔮</span><div><b>${me?T('prMy'):open?T('prCard'):T('prOpen')}</b><span>${me?scr(me)+mv(me.mvp):n?T('prN')(n):T('prFirst')}</span></div><em>${me||!open?'›':T('prGo')+' ›'}</em>`;
  }
  window.PRED={load,draw,ico:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="7"/><path d="M7 20h10l-1.5-3.6h-7zM9 8.5A3.4 3.4 0 0 1 12 6.4"/></svg>',
    edit:()=>{ D.F.edit=true; drawForm(); },mvp:v=>{ D.F.mvp=v; },
    win:k=>{ const F=D.F, o=k==='bina'?'gilavar':'bina'; if(F.bina==null){ F[k]=15; F[o]=10; } else if(F[k]<=F[o]){ if(F[k]===F[o]) F[k]++; else [F[k],F[o]]=[F[o],F[k]]; } drawForm(); },
    step:(k,d)=>{ const F=D.F; if(F.bina==null){ F.bina=F.gilavar=10; } F[k]=Math.max(0,Math.min(60,F[k]+d)); drawForm(); },
    save:async()=>{ const F=D.F, c=ctx(); if(!c||F.busy) return; if(F.bina==null){ toast(T('prPick')); return; } F.busy=true;
      try{ const {error}=await c.C.sb.rpc('pred_save',{p_event:F.ev,p_bina:F.bina,p_gilavar:F.gilavar,p_mvp:F.mvp||''}); if(error) throw error; await load(true); F.edit=false; F.had=true; toast(T('prSaved')); draw(); }
      catch(e){ console.warn('[predict]',e); const m=e.code+' '+e.message; toast(/PGRST202|42883|schema cache/.test(m)?T('prNoT'):/closed/.test(m)?T('prClosed'):T('prErr')); } F.busy=false; }};
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).predict=predPage;
  const _route=route; route=function(){ _route(); if(document.getElementById('cl-next')){ card(); wait(); } };
  let wt=0; function wait(){ clearInterval(wt); let n=0; wt=setInterval(()=>{ n++; const c=ctx(); if(!c||!c.C||c.C.events==null||!c.C.ready){ if(n>30) clearInterval(wt); return; } clearInterval(wt); load().then(draw); },400); }
  wait();
})();
;
/* ==== guide.js ==== */
/* Путеводитель по сайту #guide (22.12.2026): что где лежит и как этим пользоваться. Каждая карточка открывает нужное место.
   Открытое отмечается галочкой (на этом устройстве). Новая функция сайта → добавь карточку в G и запись в текстах. */
(function(){
  'use strict';
  const L={
    ru:{guNav:'Как пользоваться сайтом',guNavD:'путеводитель по всем функциям',guT:'Путеводитель',guBtn:'Путеводитель по сайту',guSub:'Всё, что умеет сайт, и где это найти. Нажми на карточку, и она откроет нужное место.',guN:(a,b)=>`Открыто ${a} из ${b}`,guAll:'🎉 Ты посмотрел всё!',guGo:'Открыть',guPl:'для игроков',
      guS:{start:'Начни с этого',before:'Перед игрой',day:'В день игры',after:'После игры',me:'Твой профиль',club:'Клуб',admin:'Для админа'}},
    az:{guNav:'Saytdan necə istifadə etməli',guNavD:'bütün funksiyalar üzrə bələdçi',guT:'Bələdçi',guBtn:'Sayt bələdçisi',guSub:'Saytın bütün imkanları və onların yeri. Kartı seç, lazım olan yer açılacaq.',guN:(a,b)=>`${b}-dən ${a} açılıb`,guAll:'🎉 Hamısına baxdın!',guGo:'Aç',guPl:'oyunçular üçün',
      guS:{start:'Buradan başla',before:'Oyundan əvvəl',day:'Oyun günü',after:'Oyundan sonra',me:'Sənin profilin',club:'Klub',admin:'Admin üçün'}},
    en:{guNav:'How to use the site',guNavD:'a guide to everything here',guT:'Site guide',guBtn:'Site guide',guSub:'Everything the site can do and where to find it. Tap a card and it takes you there.',guN:(a,b)=>`${a} of ${b} opened`,guAll:'🎉 You’ve seen it all!',guGo:'Open',guPl:'for players',
      guS:{start:'Start here',before:'Before the game',day:'Game day',after:'After the game',me:'Your profile',club:'The club',admin:'For admins'}}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } };
  const mine=()=>{ const c=ctx(); return c&&c.C&&c.C.profile&&c.C.profile.player_id||null; };
  // чей профиль показать: свой, иначе лидера рейтинга
  const pid=()=>{ const m=mine(); if(m&&S.players[m]) return m; const a=playersArr().filter(p=>p.logAll&&p.logAll.length>=3).sort((x,y)=>avgR(y)-avgR(x)); return a[0]?a[0].id:''; };
  const avgR=p=>p.logAll.reduce((s,x)=>s+(x.b.rating||0),0)/p.logAll.length;
  const lastG=()=>{ const g=S.games.filter(g=>g.stats).sort((a,b)=>a.date<b.date?1:-1)[0]; return g?g.id:''; };
  // [раздел, ключ, значок, куда (хэш или функция), куда прокрутить, p — только игрокам, тексты]
  const pl=sel=>[()=>'#player-'+pid(),sel], G=[
    ['start','app','📲',()=>window.openInstall&&openInstall(),0,0,{ru:['Поставь сайт на телефон','Иконка на экране «Домой», как у приложения. На iPhone без неё не работают уведомления.'],az:['Saytı telefona quraşdır','Tətbiq kimi «Əsas ekran»da ikon. iPhone-da onsuz bildirişlər işləmir.'],en:['Add it to your phone','An icon on your Home Screen, like an app. iPhones need it for notifications.']}],
    ['start','login','👤','#me',0,0,{ru:['Войди и выбери себя','Зарегистрируйся и отметь, какой ты игрок. Админ подтвердит, и откроются отметки «Буду», составы и цели.'],az:['Daxil ol və özünü seç','Qeydiyyatdan keç və hansı oyunçu olduğunu göstər. Admin təsdiqləyəndən sonra «Gələcəyəm», heyətlər və hədəflər açılacaq.'],en:['Sign in and claim your player','Register and pick which player you are. Once the admin confirms, you get RSVPs, lineups and goals.']}],
    ['start','push','🔔',()=>window.PUSH&&PUSH.open(),0,0,{ru:['Включи уведомления','Напомним об игре, пришлём составы, начало эфира и новый рейтинг. Лишнее можно выключить.'],az:['Bildirişləri aç','Oyunu xatırladacağıq, heyətləri, yayımın başlanmasını və yeni reytinqi göndərəcəyik. Lazımsızını söndürmək olar.'],en:['Turn on notifications','Game reminders, lineups, live streams and new ratings. Switch off what you don’t need.']}],
    ['before','rsvp','✅','#games',0,1,{ru:['Отметься: буду или нет','Одно нажатие под ближайшей игрой. Все сразу видят, сколько людей придёт.'],az:['Qeyd et: gəlirsən ya yox','Yaxın oyunun altında bir toxunuş. Neçə nəfərin gələcəyini hamı görür.'],en:['Say if you’re coming','One tap under the next game. Everyone sees how many are in.']}],
    ['before','wx','🌤️','#games','.wx-sec',1,{ru:['Погода на игру','Прогноз по часам игры и вердикт: игровая погода или нет.'],az:['Oyun üçün hava','Oyun saatları üzrə proqnoz və nəticə: hava uyğundur ya yox.'],en:['Game weather','A forecast for game hours, with a verdict on whether it’s playable.']}],
    ['before','teams','⚖️','#teams',0,1,{ru:['Составы и голосование','Сайт делит пришедших на равные команды. Варианты выносят на голосование, а под утверждёнными составами есть разбор соперника.'],az:['Heyətlər və səsvermə','Sayt gələnləri bərabər komandalara bölür. Variantlar səsverməyə çıxır, təsdiqlənmiş heyətlərin altında rəqibin təhlili var.'],en:['Lineups and voting','The site splits whoever is coming into even teams. Vote on the options, then read the scouting report.']}],
    ['before','pred','🔮','#predict',0,0,{ru:['Сделай прогноз','Угадай счёт и игрока матча до начала игры. За точность дают очки.'],az:['Proqnoz ver','Oyun başlayana qədər hesabı və oyunun ən yaxşısını tap. Dəqiqliyə görə xal verilir.'],en:['Make a prediction','Call the score and the player of the game. The closer you get, the more points.']}],
    ['day','live','🔴','#live',0,0,{ru:['Смотри игру в прямом эфире','Видео с поля и счёт. Когда идёт эфир, в шапке горит красный значок «Онлайн».'],az:['Oyuna canlı bax','Meydandan video və hesab. Yayım gedəndə yuxarıda qırmızı «Canlı» nişanı yanır.'],en:['Watch the game live','Video from the field and the score. A red “Live” badge lights up when we’re on.']}],
    ['after','rate','📊','#rating','#lb',0,{ru:['Рейтинг игроков','Нажми на столбец, чтобы отсортировать. Стрелка у фото показывает, как изменился рейтинг после последней игры, и объясняет почему.'],az:['Oyunçuların reytinqi','Sıralamaq üçün sütuna bas. Şəklin yanındakı ox son oyundan sonra reytinqin necə dəyişdiyini və səbəbini göstərir.'],en:['Player ratings','Tap a column to sort. The arrow by a photo shows how the rating moved after the last game, and why.']}],
    ['after','proto','📋',()=>'#game-'+lastG(),0,0,{ru:['Протокол с видео','Каждый розыгрыш игры по иннингам. Нажми ▶, и видео откроется на этом моменте.'],az:['Videolu protokol','Oyunun hər epizodu inninqlər üzrə. ▶ bas, video həmin andan açılacaq.'],en:['Play-by-play with video','Every play, inning by inning. Tap ▶ and the video opens at that moment.']}],
    ['after','break','🔍',...pl('.pg-log'),0,{ru:['Почему такой рейтинг','В таблице «Все игры» нажми на оценку: увидишь, за что начислены и сняты баллы.'],az:['Reytinq niyə belədir','«Bütün oyunlar» cədvəlində qiymətə bas: xalların nəyə görə verildiyini və çıxıldığını görəcəksən.'],en:['Why that rating?','In the “All games” table, tap a score to see what earned and cost points.']}],
    ['me','hl','🎬',...pl('#my-hl'),0,{ru:['Мои хайлайты','Все удары и сыгранные ауты игрока на видео. Листай кнопкой «Следующий».'],az:['Mənim anlarım','Oyunçunun bütün vuruşları və müdafiədəki autları videoda. «Növbəti» ilə keç.'],en:['My highlights','Every hit and defensive play on video. Use “Next” to flip through.']}],
    ['me','goal','🎯',()=>mine()?'#me':'#player-'+pid(),'.goals-box',1,{ru:['Цели на сезон','Поставь до трёх целей: хиты, хоум-раны, рейтинг. Сайт сам считает прогресс.'],az:['Mövsüm hədəfləri','Üçə qədər hədəf qoy: hitlər, homeranlar, reytinq. İrəliləyişi sayt özü hesablayır.'],en:['Season goals','Set up to three: hits, home runs, rating. The site tracks progress for you.']}],
    ['me','wrap','🎁',()=>'#wrapped-'+pid(),0,0,{ru:['Мой 2026','Итоги года в формате сторис и картинка, которой можно поделиться.'],az:['Mənim 2026','İlin yekunu story formatında və paylaşmaq üçün şəkil.'],en:['My 2026','Your year as stories, plus a picture to share.']}],
    ['me','ach','🏅',...pl('button.ach'),0,{ru:['Достижения','Щиты за хиты, серии и хоум-раны. Нажми на щит, чтобы увидеть уровни и лидеров.'],az:['Nailiyyətlər','Hitlər, seriyalar və homeranlar üçün qalxanlar. Səviyyələri və liderləri görmək üçün qalxana bas.'],en:['Achievements','Shields for hits, streaks and homers. Tap one to see levels and leaders.']}],
    ['me','duel','⚔️',...pl('.du-card2'),0,{ru:['Дуэли','Как игрок отбивает против каждого питчера, а если подавал — как били против него.'],az:['Duellər','Oyunçu hər pitçerə qarşı necə vurur, pitçer olubsa — ona qarşı necə vurublar.'],en:['Matchups','How a player hits against each pitcher, and how others hit against them.']}],
    ['club','cmp','⇄','#compare',0,0,{ru:['Сравни игроков','До пяти игроков рядом, лучшее значение выделено.'],az:['Oyunçuları müqayisə et','Beşə qədər oyunçu yan-yana, ən yaxşı göstərici seçilir.'],en:['Compare players','Up to five side by side, with the best value highlighted.']}],
    ['club','rec','⭐','#records',0,0,{ru:['Рекорды и награды','Лидеры сезона, рекорды одной игры и все достижения.'],az:['Rekordlar və mükafatlar','Mövsümün liderləri, bir oyunun rekordları və bütün nailiyyətlər.'],en:['Records and awards','Season leaders, single-game records and every achievement.']}],
    ['club','hall','🏆','#hall',0,0,{ru:['Зал славы','Чемпионы и MVP каждого года, рекорды клуба за всё время.'],az:['Şöhrət zalı','Hər ilin çempionları və MVP-ləri, klubun bütün dövr rekordları.'],en:['Hall of Fame','Champions and MVPs of every year, plus all-time club records.']}],
    ['club','rules','📖','#rules',0,0,{ru:['Правила софтбола','Коротко и с анимацией: для новичков и зрителей. Там же — как считается рейтинг.'],az:['Softbol qaydaları','Qısa və animasiyalı: yeni başlayanlar və tamaşaçılar üçün. Reytinqin hesablanması da oradadır.'],en:['Softball rules','Short and animated, for newcomers and fans. Also explains how ratings work.']}],
    ['club','join','⚾','#join',0,0,{ru:['Хочу играть','Где и когда играем, что взять с собой. Заявку можно оставить прямо там.'],az:['Oynamaq istəyirəm','Harada və nə vaxt oynayırıq, nə götürməli. Müraciəti elə orada göndərmək olar.'],en:['Want to play?','Where and when we play, what to bring, and a form to join us.']}],
    ['admin','adm','🛠️','#admin',0,2,{ru:['Панель админа','Расписание, заявки, голосование «Игрок матча», эфир, видео игр и сообщение всем подписчикам.'],az:['Admin paneli','Cədvəl, müraciətlər, «Oyunun ən yaxşısı» səsverməsi, yayım, oyun videoları və bütün abunəçilərə mesaj.'],en:['Admin panel','Schedule, requests, player-of-the-game vote, live stream, game videos and messages to all subscribers.']}],
    ['admin','sheet','📷','#sheet',0,2,{ru:['Бланк → Excel','Сфотографируй бланк, проверь клетки и скачай готовый Excel.'],az:['Blank → Excel','Blankın şəklini çək, xanaları yoxla və hazır Excel-i yüklə.'],en:['Scoresheet → Excel','Photograph the sheet, check the cells and download the Excel file.']}]];
  const seen=()=>{ try{ return JSON.parse(localStorage.getItem('sb.guide')||'[]'); }catch(e){ return []; } };
  const list=()=>{ const c=ctx(), adm=!!(c&&c.isAdmin()); return G.filter(x=>x[5]!==2||adm); };
  function page(){
    const sn=seen(), gs=list(), n=gs.filter(x=>sn.includes(x[1])).length; 
    app().innerHTML=`<div class="pagehead"><span class="eyebrow">Softball Baku</span><h1>${T('guT')}</h1><p>${T('guSub')}</p></div>
      <div class="gu-pr"><b>${n===gs.length?T('guAll'):T('guN')(n,gs.length)}</b><div><i style="width:${Math.round(100*n/gs.length)}%"></i></div></div>
      ${['start','before','day','after','me','club','admin'].map(s=>{ const a=gs.filter(x=>x[0]===s); return a.length?`<div class="section-title"><h2>${T('guS')[s]}</h2></div><div class="gu-g">${a.map(x=>{ const t=x[6][LANG]||x[6].ru; return `<button type="button" class="card gu-c${sn.includes(x[1])?' done':''}" onclick="GUIDE.go('${x[1]}')"><span class="gu-ic" aria-hidden="true">${x[2]}</span><span class="gu-t"><b>${t[0]}</b><i>${t[1]}</i>${x[5]===1?`<em>${T('guPl')}</em>`:''}</span><span class="gu-ok" aria-hidden="true">${sn.includes(x[1])?'✓':'›'}</span></button>`; }).join('')}</div>`:''; }).join('')}`;
  }
  function go(k){ const x=G.find(g=>g[1]===k); if(!x) return; const sn=seen(); if(!sn.includes(k)){ sn.push(k); try{ localStorage.setItem('sb.guide',JSON.stringify(sn)); }catch(e){} }
    const r=typeof x[3]==='function'?x[3]():x[3]; if(typeof r!=='string'){ const y=scrollY; page(); scrollTo(0,y); return; }
    location.hash=r; if(x[4]){ let n=0; const iv=setInterval(()=>{ n++; const el=[...document.querySelectorAll('#app '+x[4].split(',').join(',#app '))].find(e=>e.offsetHeight); if(el||n>25){ clearInterval(iv); if(!el) return;
      const off=()=>(document.querySelector('.top')?.offsetHeight||60)+76, f=b=>window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-off()),behavior:b}); setTimeout(()=>f('smooth'),150); setTimeout(()=>{ el.classList.add('gu-hi'); setTimeout(()=>el.classList.remove('gu-hi'),2200); },500); } },150); } }
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).guide=page; window.GUIDE={go};
  // вход — белая кнопка на главном фото (gallery.js), меню, футер, меню аккаунта
})();
;
/* ==== navbar.js ==== */
/* Удобная навигация (22.12.2026).
   1) Липкая строка под шапкой: «← Назад» и переключатель сезона остаются под рукой при прокрутке.
      «Назад» есть на всех страницах, кроме главной: на iPhone у установленного сайта нет кнопки браузера.
   2) «Назад» возвращает на то же место страницы (а не в начало), в том числе жестом и кнопкой телефона.
   3) Переключение сезона не прокручивает страницу наверх. */
(function(){
  'use strict';
  const MAIN=['games','teams','records','rules','compare','live']; // разделы меню: «Назад» — только если есть куда
  const pageOf=h=>(h||'').replace(/^#/,'').split('-')[0];
  const isHome=()=>{ const p=pageOf(location.hash), FR=window.FEATURE_ROUTES||{}; return !p||(!['player','game','games'].includes(p)&&!FR[p]); };

  /* ---------- история: номер записи и место прокрутки ---------- */
  try{ history.scrollRestoration='manual'; }catch(e){}
  const pos={}, hs={}; let cur=(history.state&&history.state.sbk)||0, hold=0;
  const mark=()=>{ try{ history.replaceState({...(history.state||{}),sbk:cur},''); }catch(e){} hs[cur]=location.hash; };
  mark();
  let timers=[];
  const stop=()=>{ timers.forEach(clearTimeout); timers=[]; hold=0; };
  // блоки догружаются (эфир, погода), поэтому возвращаемся на место несколько раз, пока человек сам не тронул экран
  function goTo(y){ stop(); hold=1; const f=()=>window.scrollTo({top:y,left:0,behavior:'instant'}); f(); timers=[60,200,500,1000].map(t=>setTimeout(f,t)); timers.push(setTimeout(()=>{ hold=0; },1050)); }
  for(const e of ['touchstart','wheel','keydown','mousedown']) window.addEventListener(e,stop,{passive:true});
  window.addEventListener('hashchange',()=>{
    const k=history.state&&history.state.sbk; stop();
    if(k==null){ cur++; for(const i in hs) if(+i>=cur){ delete hs[i]; delete pos[i]; } mark(); hold=1; setTimeout(()=>{ hold=0; },80); }
    else { cur=k; hs[cur]=location.hash; const y=pos[cur]||0; hold=1; setTimeout(()=>goTo(y),0); }
    place();
  });
  const canBack=()=>cur>0;
  function back(fb){
    if(cur>0){ let j=cur-1; while(j>0&&hs[j]!=null&&(hs[j]===location.hash||/^#wrapped-/.test(hs[j]))) j--;
      if(hs[j]!==location.hash&&!/^#wrapped-/.test(hs[j]||'')){ history.go(j-cur); return; } }
    location.hash=fb||'#rating';
  }
  if(window.CL) CL.back=back;
  window.NAVB={back,sync:()=>{ hs[cur]=location.hash; }};

  /* ---------- липкая строка ---------- */
  function place(){
    const A=document.getElementById('app'); if(!A) return;
    const p=pageOf(location.hash), home=isHome();
    let bar=A.querySelector('.nv-bar'), tabs=[...A.querySelectorAll('.per-tabs')].find(t=>!t.closest('.nv-bar')), bk=[...A.querySelectorAll('.back-btn')].find(t=>!t.closest('.nv-bar'));
    if(bar&&!tabs&&!bk) return;
    const need=!home&&(bk||!MAIN.includes(p)||canBack()), solo=need&&!bk&&!tabs;
    if(!bar&&!tabs&&!need) return;
    if(!A.children.length||A.querySelector(':scope>.loading')) return;
    if(!bar){ bar=document.createElement('div'); bar.className='nv-bar'; if(home&&tabs) tabs.before(bar); else A.prepend(bar); }
    if(need&&!bar.querySelector('.back-btn')){ if(!bk){ bk=document.createElement('button'); bk.className='back-btn'; bk.setAttribute('onclick',`CL.back('${p==='game'?'#games':'#rating'}')`); }
      bk.innerHTML=`<span aria-hidden="true">←</span><span class="nv-bt">${T('cBack')}</span>`; bk.setAttribute('aria-label',T('cBack')); bar.prepend(bk); }
    else if(bk) bk.remove();
    if(tabs) bar.append(tabs);
    bar.classList.toggle('m-only',solo&&MAIN.includes(p));
    stuck();
  }
  function stuck(){ const b=document.querySelector('.nv-bar'), t=document.querySelector('.top'); if(!b||!t) return;
    b.classList.toggle('stuck',scrollY>4&&b.getBoundingClientRect().top<=t.getBoundingClientRect().bottom+1); }
  let raf=0; window.addEventListener('scroll',()=>{ if(!hold) pos[cur]=scrollY; if(!raf) raf=requestAnimationFrame(()=>{ raf=0; stuck(); }); },{passive:true});
  function hdr(){ const t=document.querySelector('.top'); if(t) document.documentElement.style.setProperty('--hdr',Math.round(t.getBoundingClientRect().height)+'px'); stuck(); }
  function init(){ hdr(); const t=document.querySelector('.top'), A=document.getElementById('app');
    if(t&&window.ResizeObserver) new ResizeObserver(hdr).observe(t);
    if(A) new MutationObserver(place).observe(A,{childList:true}); place(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();

  /* ---------- сезон: остаёмся на том же месте ---------- */
  const _sp=setPeriod; setPeriod=function(k){ if(S.period===k) return; const b=document.querySelector('.nv-bar'), st=b&&b.classList.contains('stuck'), y=scrollY; _sp(k); if(st||y>0) goTo(y); };
})();
;
