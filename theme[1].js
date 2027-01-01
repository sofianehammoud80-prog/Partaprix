(() => {
const css = document.createElement("style");
css.textContent = `
:root{--g:#0b4a2e;--n:#0b1b3a;--p:#fde3cf;--m:#e6f1e8;--bg:#fbf8f3}
body{background:var(--bg)!important;color:var(--n)!important;font-family:system-ui,Arial,sans-serif;padding-bottom:calc(84px + env(safe-area-inset-bottom))!important}
header{background:var(--bg)!important;color:var(--n)!important;padding:16px!important;text-align:center}
.brand{display:flex;gap:8px;align-items:center;justify-content:center;font-weight:800;font-size:22px}
main{max-width:480px!important;margin:auto}
h1,h2,h3{color:var(--n)}
.card{border:1px solid #e3ded5!important;border-radius:16px!important;background:#fff}
button{background:var(--g);color:#fff;border-radius:12px!important}
button.alt{background:var(--m);color:var(--g)}
button.danger{background:#b42318}
input,select,textarea{border-radius:12px!important}
.result{background:var(--p)!important}
nav.tabs{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:center;background:#fff;border-top:1px solid #e3ded5;padding:8px 0 calc(8px + env(safe-area-inset-bottom));z-index:9}
nav.tabs a{flex:1;max-width:120px;text-align:center;text-decoration:none;color:var(--n);font-size:12px}
nav.tabs svg{display:block;width:26px;height:26px;margin:0 auto 2px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}
nav.tabs a[aria-current] svg{stroke-width:3}
.brand svg{width:38px;height:28px}
.big .brand{flex-direction:column;font-size:42px;gap:0}
.big .brand svg{width:96px;height:70px}
.back{position:absolute;left:16px;top:14px;font-size:30px;text-decoration:none;color:var(--n)}
nav.tabs a[aria-current]{color:var(--g);font-weight:800;}`;
document.head.append(css);

const logo = `<svg viewBox="0 0 38 28" fill="none" stroke-width="2.5" aria-hidden="true"><path stroke="#0b4a2e" d="M2 11h20l-3 14H5zM7 11l4-8 4 8"/><path stroke="#f0a06a" d="M22 11h14l-3 14H19M24 11l4-8 4 8"/></svg>`;
const header = document.querySelector("header");
if (header) header.innerHTML = (document.body.classList.contains("big") ? "" : `<a class="back" href="accueil.html" aria-label="Retour à l’accueil">‹</a>`) + `<div class="brand">${logo}PartaPrix</div>`;

const nav = document.createElement("nav");
nav.className = "tabs";
nav.innerHTML = [["accueil.html",`<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>`,"Accueil"],["accueil.html#recherche",`<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>`,"Recherche"],["groupes.html",`<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-8 14-8 14 0M17 14c4 0 5 3 5 6"/>`,"Groupes"],["accueil.html#compte",`<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>`,"Compte"]]
  .map(([h,i,t]) => `<a href="${h}"><svg viewBox="0 0 24 24">${i}</svg>${t}</a>`).join("");
document.body.append(nav);

const mark = () => {
  const page = location.pathname.split("/").pop();
  let i = page === "accueil.html" ? (location.hash === "#recherche" ? 1 : location.hash === "#compte" ? 3 : 0) : page === "v12-test.html" ? 0 : 2;
  [...nav.children].forEach((a, n) => n === i ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
};
addEventListener("hashchange", mark);
mark();
})();
