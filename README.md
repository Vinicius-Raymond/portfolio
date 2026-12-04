# Vinícius Raymond — Portfólio (Next.js)

Site de fotografia e vídeo. Next.js 14 (App Router) + TypeScript + Tailwind + GSAP/ScrollTrigger.

## Rodar localmente
```bash
npm install
cp .env.example .env.local   # opcional, veja abaixo
npm run dev                  # http://localhost:3000
npm run build && npm start   # teste de produção
```

## Deploy (GitHub + Vercel)
1. Crie um repositório no GitHub e envie esta pasta (`.env*` já está no `.gitignore`).
2. Na Vercel: **Add New → Project**, importe o repositório (Framework: Next.js, sem ajustes).
3. Em **Settings → Environment Variables**, cadastre as variáveis abaixo e faça um novo deploy.

## Variáveis de ambiente
| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL final do site (SEO, sitemap, Open Graph) |
| `RESEND_API_KEY` | Chave do Resend. Sem ela, o formulário abre o WhatsApp com a mensagem pronta |
| `CONTACT_TO_EMAIL` | E-mail que recebe os contatos |
| `CONTACT_FROM_EMAIL` | Remetente verificado no Resend (use um domínio próprio em produção) |

O envio roda no servidor (`app/api/contact/route.ts`); a chave nunca vai para o navegador. Há um campo oculto anti-spam (honeypot). Para reforço, adicione Cloudflare Turnstile ou rate limit depois.

## Galeria do Supabase (preparada, ainda não usada no site)
O arquivo `lib/gallery.ts` sabe ler as fotos de um bucket **público** do Supabase Storage e atualiza sozinha a cada hora.
1. Defina `SUPABASE_ANON_KEY` (chave anon do Supabase) e `SUPABASE_BUCKET` (e `SUPABASE_PREFIX`, se as fotos estiverem numa pasta).
2. Para listar os arquivos, rode no SQL Editor do Supabase (troque o nome do bucket):
```sql
create policy "Listar portfolio" on storage.objects for select to anon using (bucket_id = 'NOME_DO_BUCKET');
```
3. Metadados (opcional): suba um `metadata.json` no bucket. Ao ampliar a foto, aparecem título, descrição, câmera e data:
```json
{ "foto-01.jpg": { "title": "Título", "description": "Descrição", "camera": "Canon EOS", "date": "2025-03-10" } }
```
Sem a política do passo 2, o site usa as chaves do `metadata.json` como lista de fotos. Sem bucket, usa as fotos locais.

## Seção "Para tudo tem um começo"
Hoje mostra vídeos do YouTube: edite `legacyVideos` em `lib/content.ts` (id, segundo inicial e título). O player só carrega depois do clique.

## SEO e Google Search Console
- Defina `NEXT_PUBLIC_SITE_URL` com o domínio final (canonical, sitemap e Open Graph dependem dele).
- O site gera sozinho: `/sitemap.xml`, `/robots.txt`, imagem de compartilhamento (Open Graph/Twitter), ícones e dados estruturados (JSON-LD).
- Verificação no Search Console por meta tag: coloque o valor de `content` em `NEXT_PUBLIC_GSC_VERIFICATION`, faça Redeploy e clique em Verificar. Depois, em **Sitemaps**, envie `sitemap.xml`.

## Onde editar
- `lib/content.ts`: contato, projetos, serviços, reels, empresas.
- `lib/photos.ts` + `public/photos/`: fotos (substitua pelos originais; o Next otimiza para WebP/AVIF).
- `public/reels/`: capas dos reels (r1 a r6, na ordem).
- `public/logos/`: logotipos das empresas.
- `app/globals.css`: estilos e cores (variáveis no topo).
- `components/Motion.tsx`: toda a animação (hero 180°, parallax, cursor, barra do celular).

## Vídeos
Os reels abrem no Instagram. Para vídeos próprios: hospede em Supabase Storage (ou Vercel Blob), gere um poster em `public/` e troque o cartão por `<video preload="none" poster=...>`. O Supabase é opcional e ainda não está integrado.
