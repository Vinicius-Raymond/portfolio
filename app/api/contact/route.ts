import { NextResponse } from "next/server";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(req: Request) {
  let d: Record<string, unknown>;
  try { d = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (d.site) return NextResponse.json({ ok: true }); // honeypot: finge sucesso para o robô

  const f = { nome: clean(d.nome, 120), email: clean(d.email, 160), empresa: clean(d.empresa, 160), servico: clean(d.servico, 40), local: clean(d.local, 160), msg: clean(d.msg, 3000) };
  if (!f.nome || !/^\S+@\S+\.\S+$/.test(f.email) || !f.servico || !f.local || !f.msg) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 501 });

  const html = `<h2>Novo contato pelo portfólio</h2><p><b>Nome:</b> ${esc(f.nome)}<br><b>E-mail:</b> ${esc(f.email)}<br><b>Empresa:</b> ${esc(f.empresa || "—")}<br><b>Serviço:</b> ${esc(f.servico)}<br><b>Local:</b> ${esc(f.local)}</p><p>${esc(f.msg).replace(/\n/g, "<br>")}</p>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL ?? "Portfólio <onboarding@resend.dev>", to: [to], reply_to: f.email, subject: `Novo contato: ${f.servico} — ${f.nome}`, html }),
  });
  return res.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
}
