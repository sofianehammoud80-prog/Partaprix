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
nav.tabs span{display:block;font-size:22px}
nav.tabs a[aria-current]{color:var(--g);font-weight:800;background:var(--m);border-radius:12px}`;
document.head.append(css);

const logo = `<svg width="38" height="28" viewBox="0 0 38 28" fill="none" stroke-width="2.5" aria-hidden="true"><path stroke="#0b4a2e" d="M2 11h20l-3 14H5zM7 11l4-8 4 8"/><path stroke="#f0a06a" d="M22 11h14l-3 14H19M24 11l4-8 4 8"/></svg>`;
const header = document.querySelector("header");
if (header) header.innerHTML = `<div class="brand">${logo}PartaPrix</div>`;

const nav = document.createElement("nav");
nav.className = "tabs";
nav.innerHTML = [["accueil.html","🏠","Accueil"],["accueil.html#recherche","🔍","Recherche"],["v10-test.html","👥","Groupes"],["accueil.html#compte","👤","Compte"]]
  .map(([h,i,t]) => `<a href="${h}"><span>${i}</span>${t}</a>`).join("");
document.body.append(nav);

const mark = () => {
  const page = location.pathname.split("/").pop();
  let i = page === "accueil.html" ? (location.hash === "#recherche" ? 1 : location.hash === "#compte" ? 3 : 0) : page === "v12-test.html" ? 0 : 2;
  [...nav.children].forEach((a, n) => n === i ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
};
addEventListener("hashchange", mark);
mark();
})();
