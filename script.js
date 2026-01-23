const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

const pageTitle = document.getElementById("pageTitle");
const pageSub = document.getElementById("pageSub");
const view = document.getElementById("view");
const nav = document.getElementById("pillNav");

const user = tg?.initDataUnsafe?.user;

const pages = {
  home: () => ({
    title: "Home",
    sub: user?.first_name ? `Welcome, ${user.first_name}` : "Welcome to your mini app",
    html: `
      <section class="card">
        <h3 class="cardTitle">Quick Start</h3>
        <p class="cardText">Ini halaman Home. Taruh banner, CTA, atau highlight fitur.</p>
      </section>
      <section class="card">
        <h3 class="cardTitle">Update</h3>
        <p class="cardText">Bisa isi konten dinamis dari backend nanti.</p>
      </section>
    `
  }),
  contact: () => ({
    title: "Contact",
    sub: "Hubungi kami cepat",
    html: `
      <section class="card">
        <h3 class="cardTitle">Customer Support</h3>
        <p class="cardText">Email/Telegram/WhatsApp support kamu taruh di sini.</p>
      </section>
      <section class="card">
        <h3 class="cardTitle">CTA</h3>
        <p class="cardText">Nanti tombol “Chat Admin” bisa pakai tg.openTelegramLink.</p>
      </section>
    `
  }),
  theme: () => ({
    title: "Theme",
    sub: "Ganti tampilan app",
    html: `
      <section class="card">
        <h3 class="cardTitle">Theme Options</h3>
        <p class="cardText">Di sini kamu bisa buat pilihan Dark/Light atau warna accent.</p>
      </section>
      <section class="card">
        <h3 class="cardTitle">Telegram Theme</h3>
        <p class="cardText">Kamu juga bisa baca tg.themeParams untuk menyesuaikan warna.</p>
      </section>
    `
  }),
  benefit: () => ({
    title: "Benefit",
    sub: "Benefit & keunggulan",
    html: `
      <section class="card">
        <h3 class="cardTitle">Benefit #1</h3>
        <p class="cardText">Tulis benefit utama produk kamu.</p>
      </section>
      <section class="card">
        <h3 class="cardTitle">Benefit #2</h3>
        <p class="cardText">Tulis fitur premium, reward, membership, dll.</p>
      </section>
    `
  }),
  profile: () => ({
    title: "Profile",
    sub: "Akun kamu",
    html: `
      <section class="card">
        <h3 class="cardTitle">User Info</h3>
        <p class="cardText">${
          user
            ? `Nama: ${user.first_name}${user.last_name ? " " + user.last_name : ""}<br/>ID: ${user.id}`
            : "Data user belum tersedia (buka dari Telegram)."
        }</p>
      </section>
      <section class="card">
        <h3 class="cardTitle">Settings</h3>
        <p class="cardText">Nanti isi: logout, language, privacy, dsb.</p>
      </section>
    `
  }),
};

function setActive(route) {
  nav.querySelectorAll(".navItem").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.route === route);
  });
}

function render(route) {
  if (!pages[route]) route = "home";
  const p = pages[route]();
  pageTitle.textContent = p.title;
  pageSub.textContent = p.sub;
  view.innerHTML = p.html;
  setActive(route);
  location.hash = route;
}

nav.addEventListener("click", (e) => {
  const btn = e.target.closest(".navItem[data-route]");
  if (!btn) return;
  render(btn.dataset.route);
});

const initial = location.hash.replace("#", "") || "home";
render(initial);
