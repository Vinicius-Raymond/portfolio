"use client";
import { useState, type FormEvent } from "react";
import { wa } from "@/lib/content";

export default function ContactForm() {
  const [msg, setMsg] = useState("Você recebe a resposta por e-mail ou WhatsApp.");
  const [err, setErr] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (d.site) return; // honeypot
    if (!form.checkValidity() || !/^\S+@\S+\.\S+$/.test(d.email || "")) {
      setErr(true); setMsg("Preencha os campos obrigatórios com um e-mail válido."); form.reportValidity(); return;
    }
    setBusy(true); setErr(false); setMsg("Enviando…");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset(); setMsg("Mensagem enviada. O Vinícius responde em breve.");
    } catch {
      // Sem Resend configurado (ou falha): abre o WhatsApp com a mensagem pronta.
      const t = `Olá, Vinícius! Sou ${d.nome}${d.empresa ? ` (${d.empresa})` : ""}.\nServiço: ${d.servico}\nLocal: ${d.local}\nE-mail: ${d.email}\n\n${d.msg}`;
      window.open(wa(t), "_blank", "noopener");
      setMsg("Abrindo o WhatsApp com a sua mensagem…");
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label>Nome<input name="nome" required autoComplete="name" /></label>
      <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
      <label>Empresa (opcional)<input name="empresa" autoComplete="organization" /></label>
      <label>Serviço<select name="servico" required defaultValue=""><option value="" disabled>Selecione</option><option>Fotografia</option><option>Videografia</option><option>Foto + Vídeo</option></select></label>
      <label className="full">Cidade / local<input name="local" required /></label>
      <label className="full">Sobre o projeto<textarea name="msg" rows={3} required /></label>
      <input className="hp" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={busy}>Enviar mensagem</button>
      <p className={`full${err ? " err" : ""}`} id="st" role="status">{msg}</p>
    </form>
  );
}
