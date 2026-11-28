import { company } from "@/content/site";

/*
 * The holding page. While the new site is being finished, the live domain
 * shows "Coming soon" on every path; preview and local builds show the full
 * site. To go live, set SITE_LIVE=true for Production in Vercel and redeploy,
 * or delete this file.
 *
 * It answers 503 with Retry-After, the signal for "back soon", so search
 * engines keep the pages they already know instead of indexing this one.
 */

const live = process.env.VERCEL_ENV !== "production" || process.env.SITE_LIVE === "true";

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(company.name)} · Coming soon</title>
<meta name="description" content="Our new website is almost ready. Email or WhatsApp us in the meantime.">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=IBM+Plex+Mono:wght@500&family=Space+Grotesk:wght@400;500&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0}
  html,body{height:100%}
  body{display:flex;flex-direction:column;min-height:100%;padding:28px clamp(20px,5vw,60px);
    font:400 16px/1.6 "Instrument Sans",system-ui,sans-serif;color:#1f2022;background:#fff;
    background-image:radial-gradient(60% 50% at 50% 100%,rgb(123 47 247/.12),transparent 70%),
      radial-gradient(circle,rgb(31 32 34/.13) 1px,transparent 1.3px);
    background-size:auto,20px 20px;background-position:center,center top;-webkit-font-smoothing:antialiased}
  header{display:flex;align-items:center;gap:12px}
  .word{font:500 17px/1 "Space Grotesk",sans-serif;letter-spacing:.2em}
  main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:64px 0}
  .eyebrow{display:inline-flex;align-items:center;gap:10px;font:500 12px/1.3 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase}
  .dot{width:7px;height:7px;border-radius:50%;background:#7b2ff7;box-shadow:0 0 0 0 rgb(123 47 247/.5);animation:pulse 2s ease-out infinite}
  @keyframes pulse{to{box-shadow:0 0 0 7px rgb(123 47 247/0)}}
  h1{margin-top:28px;max-width:14em;font:400 clamp(40px,7vw,84px)/1 "Space Grotesk",sans-serif;letter-spacing:-.035em;text-wrap:balance}
  h1 span{color:#7b2ff7}
  p.lede{margin-top:24px;max-width:34em;font-size:clamp(17px,1.6vw,20px);line-height:1.5;color:#4a4744;text-wrap:pretty}
  .actions{margin-top:36px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
  a.btn{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border-radius:4px;font-weight:500;text-decoration:none;transition:background-color .2s}
  a.primary{background:#6a2ff0;color:#fff}a.primary:hover{background:#5520d0}
  a.dark{background:#1f2022;color:#fff}a.dark:hover{background:#000}
  a:focus-visible{outline:2px solid #6a2ff0;outline-offset:3px}
  footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;font-size:14px;color:#6b675f}
  footer a{color:inherit}
  @media (prefers-reduced-motion:reduce){.dot{animation:none}}
</style>
</head>
<body>
<header>
  <svg width="36" height="36" viewBox="-51 -50 214 214" aria-hidden="true"><rect x="-51" y="-50" width="214" height="214" rx="48.15" fill="#0A0A0A"/><path fill="#FFF" d="M0 48A23 23 0 0 1 23 25H52.82A6.5 6.5 0 0 0 58.04 33.43C70.87 35.34 77.66 42.13 79.57 54.96A6.5 6.5 0 0 0 88 60.18V90A23 23 0 0 1 65 113H23A23 23 0 0 1 0 90Z"/><path fill="#FFF" d="M59 27Q82.5 23.5 86 0Q89.5 23.5 113 27Q89.5 30.5 86 54Q82.5 30.5 59 27Z"/><path fill="none" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke="#0A0A0A" d="M21 61 38 74 21 87M48 88H67"/></svg>
  <span class="word">PIXELKRAFTS</span>
</header>
<main>
  <p class="eyebrow"><span class="dot" aria-hidden="true"></span>Coming soon</p>
  <h1>Our new website is <span>almost ready.</span></h1>
  <p class="lede">We build websites, apps, software and AI agents that help businesses sell more and work faster. While we finish, we are still taking on projects.</p>
  <div class="actions">
    <a class="btn primary" href="${escape(company.whatsapp)}">WhatsApp us <span aria-hidden="true">↗</span></a>
    <a class="btn dark" href="mailto:${escape(company.email.general)}">Email us <span aria-hidden="true">→</span></a>
  </div>
</main>
<footer>
  <span>© ${new Date().getFullYear()} ${escape(company.legalName)}</span>
  <span><a href="mailto:${escape(company.email.general)}">${escape(company.email.general)}</a> · <a href="tel:${escape(company.phone.tel)}">${escape(company.phone.display)}</a></span>
</footer>
</body>
</html>`;

export function proxy() {
  if (live) return;
  return new Response(page, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "retry-after": "86400",
      "cache-control": "no-store",
    },
  });
}

// Everything except the build's own files and the icons the page uses.
export const config = {
  matcher: ["/((?!_next/static|_next/image|icon.svg|favicon.ico|apple-icon.png|icon-192.png|icon-512.png).*)"],
};
