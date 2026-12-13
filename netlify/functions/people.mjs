import { getStore } from "@netlify/blobs";
import seed from "./seed.json" with { type: "json" };

const store = () => getStore({ name: "giapha", consistency: "strong" });
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const okPass = (p) => { const want = process.env.EDIT_PASSWORD; return !!want && typeof p === "string" && p === want; };
const FIELDS = ["name", "sex", "order", "born", "died", "spouse", "note", "parent", "gen"];
const clean = (d) => { const o = {}; for (const k of FIELDS) { let v = d?.[k]; if (k === "order" || k === "gen") v = Number(v) || 0; else v = String(v ?? "").slice(0, 500); o[k] = v; } return o; };

export default async (req) => {
  const s = store();
  if (req.method === "GET") {
    const { modified } = await s.set("_seeded", "1", { onlyIfNew: true });
    if (modified) await Promise.all(Object.entries(seed).map(([id, d]) => s.setJSON("p/" + id, d)));
    const { blobs } = await s.list({ prefix: "p/" });
    const items = await Promise.all(blobs.map(async (b) => [b.key.slice(2), await s.get(b.key, { type: "json" })]));
    const out = {}; for (const [id, d] of items) if (d) out[id] = d;
    return json(out);
  }
  let body; try { body = await req.json(); } catch { return json({ error: "Dữ liệu không hợp lệ" }, 400); }
  if (!okPass(body.password)) return json({ error: "Sai mật khẩu chỉnh sửa" }, 401);
  if (body.action === "check") return json({ ok: true });
  const id = String(body.id || "");
  if (!/^[A-Za-z0-9_]{1,40}$/.test(id)) return json({ error: "Mã không hợp lệ" }, 400);
  if (body.action === "delete") { await s.delete("p/" + id); return json({ ok: true }); }
  if (body.action === "save") { const d = clean(body.data); if (!d.name) return json({ error: "Thiếu tên" }, 400); await s.setJSON("p/" + id, d); return json({ ok: true, id, data: d }); }
  return json({ error: "Không rõ thao tác" }, 400);
};
export const config = { path: "/api/people" };
