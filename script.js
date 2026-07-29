/* ==========================================================
   KONFIGURASI — ubah nomor WhatsApp di sini
   ========================================================== */
const WHATSAPP_NUMBER = "6285820830530";

/* ==========================================================
   NAVBAR: efek scroll + menu mobile
   ========================================================== */
const navbar = document.getElementById("navbar");
const navBurger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.style.boxShadow = window.scrollY > 10 ? "0 4px 20px rgba(15,23,42,.06)" : "none";
});

navBurger.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
  navBurger.classList.toggle("is-open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("is-open"));
});

/* ==========================================================
   SCROLL REVEAL (Intersection Observer)
   ========================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ==========================================================
   HERO: animasi "mengetik kode" lalu tampil preview
   ========================================================== */
const typingEl = document.getElementById("typingCode");
const previewCard = document.getElementById("previewCard");
const codeSnippet =
`<section class="hero">
  <h1>Usaha Anda</h1>
  <p>Deskripsi singkat...</p>
  <button>Hubungi Kami</button>
</section>`;

function typeCode() {
  let i = 0;
  typingEl.textContent = "";
  const interval = setInterval(() => {
    typingEl.textContent += codeSnippet.charAt(i);
    i++;
    if (i >= codeSnippet.length) {
      clearInterval(interval);
      setTimeout(() => {
        typingEl.style.transition = "opacity .5s ease";
        typingEl.style.opacity = "0";
        previewCard.classList.add("is-active");
      }, 700);
    }
  }, 22);
}

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      typeCode();
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
heroObserver.observe(document.querySelector(".browser-mock"));

/* ==========================================================
   GALERI: data contoh + render + filter + lightbox
   ========================================================== */
const galleryData = [
  { name: "Warung Rasa Nusantara", category: "UMKM", img: "https://picsum.photos/seed/umkm1/600/450" },
  { name: "Toko Berkah Jaya", category: "UMKM", img: "https://picsum.photos/seed/umkm2/600/450" },
  { name: "Kopi Senja House", category: "Cafe", img: "https://picsum.photos/seed/cafe1/600/450" },
  { name: "Bean & Brew Cafe", category: "Cafe", img: "https://picsum.photos/seed/cafe2/600/450" },
  { name: "Restoran Nusantara Rasa", category: "Restoran", img: "https://picsum.photos/seed/resto1/600/450" },
  { name: "Sate Bang Jaya", category: "Restoran", img: "https://picsum.photos/seed/resto2/600/450" },
  { name: "Villa Kintamani View", category: "Villa", img: "https://picsum.photos/seed/villa1/600/450" },
  { name: "Villa Sunyi Ubud", category: "Villa", img: "https://picsum.photos/seed/villa2/600/450" },
  { name: "SDIT Cendekia Mulia", category: "Sekolah", img: "https://picsum.photos/seed/sekolah1/600/450" },
  { name: "SMK Teknik Nusantara", category: "Sekolah", img: "https://picsum.photos/seed/sekolah2/600/450" },
  { name: "Pesantren Al-Hikmah", category: "Pesantren", img: "https://picsum.photos/seed/pesantren1/600/450" },
  { name: "Pesantren Nurul Iman", category: "Pesantren", img: "https://picsum.photos/seed/pesantren2/600/450" },
  { name: "Klinik Sehat Bersama", category: "Klinik", img: "https://picsum.photos/seed/klinik1/600/450" },
  { name: "Klinik Keluarga Sentosa", category: "Klinik", img: "https://picsum.photos/seed/klinik2/600/450" },
  { name: "PT Karya Digital Indonesia", category: "Company Profile", img: "https://picsum.photos/seed/company1/600/450" },
  { name: "CV Mitra Konstruksi", category: "Company Profile", img: "https://picsum.photos/seed/company2/600/450" },
  { name: "Promo Ramadan Spesial", category: "Landing Page", img: "https://picsum.photos/seed/lp1/600/450" },
  { name: "Launching Produk Baru", category: "Landing Page", img: "https://picsum.photos/seed/lp2/600/450" },
];

const galleryGrid = document.getElementById("galleryGrid");
const galleryFilter = document.getElementById("galleryFilter");

function renderGallery(filter = "all") {
  galleryGrid.innerHTML = "";
  const items = filter === "all" ? galleryData : galleryData.filter(d => d.category === filter);

  items.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "gallery-card";
    card.style.animationDelay = `${idx * 60}ms`;
    card.innerHTML = `
      <div class="gallery-card__thumb" data-img="${item.img}" data-name="${item.name}" data-cat="${item.category}">
        <img src="${item.img}" alt="Contoh desain website ${item.name}" loading="lazy">
      </div>
      <div class="gallery-card__body">
        <p class="gallery-card__cat">${item.category.toUpperCase()}</p>
        <h3 class="gallery-card__name">${item.name}</h3>
        <div class="gallery-card__actions">
          <button class="btn btn--outline btn-demo" data-img="${item.img}" data-name="${item.name}" data-cat="${item.category}">Lihat Demo</button>
          <a href="#form-order" class="btn btn--primary btn-choose" data-type="${item.category}">Pilih Desain Ini</a>
        </div>
      </div>
    `;
    galleryGrid.appendChild(card);
  });
}
renderGallery();

galleryFilter.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  galleryFilter.querySelectorAll(".chip").forEach(c => c.classList.remove("chip--active"));
  btn.classList.add("chip--active");
  renderGallery(btn.dataset.filter);
});

/* Lightbox */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(img, name, cat) {
  lightboxImg.src = img;
  lightboxImg.alt = `Preview desain ${name}`;
  lightboxCaption.textContent = `${name} — ${cat}`;
  lightbox.classList.add("is-open");
}

galleryGrid.addEventListener("click", (e) => {
  const thumb = e.target.closest(".gallery-card__thumb");
  const demoBtn = e.target.closest(".btn-demo");
  const target = thumb || demoBtn;
  if (target) {
    openLightbox(target.dataset.img, target.dataset.name, target.dataset.cat);
  }

  const chooseBtn = e.target.closest(".btn-choose");
  if (chooseBtn) {
    setTimeout(() => {
      const typeField = document.getElementById("websiteType");
      if (typeField) {
        [...typeField.options].forEach(opt => {
          if (opt.text === chooseBtn.dataset.type) typeField.value = opt.value;
        });
      }
    }, 300);
  }
});

lightboxClose.addEventListener("click", () => lightbox.classList.remove("is-open"));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("is-open"); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.classList.remove("is-open"); });

/* ==========================================================
   PAKET: klik "Pilih Paket Ini" mengisi form otomatis
   ========================================================== */
document.querySelectorAll("[data-package]").forEach(btn => {
  btn.addEventListener("click", () => {
    setTimeout(() => {
      const packageField = document.getElementById("packageSelect");
      [...packageField.options].forEach(opt => {
        if (opt.text === btn.dataset.package) packageField.value = opt.value;
      });
    }, 300);
  });
});

/* ==========================================================
   FAQ ACCORDION
   ========================================================== */
document.querySelectorAll(".accordion__item").forEach(item => {
  const trigger = item.querySelector(".accordion__trigger");
  const panel = item.querySelector(".accordion__panel");

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    document.querySelectorAll(".accordion__item").forEach(other => {
      other.classList.remove("is-open");
      other.querySelector(".accordion__panel").style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("is-open");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

/* ==========================================================
   TESTIMONI SLIDER (otomatis)
   ========================================================== */
const testiTrack = document.getElementById("testiTrack");
const testiDotsWrap = document.getElementById("testiDots");
const testiCards = document.querySelectorAll(".testi-card");
let testiIndex = 0;
let testiTimer;

testiCards.forEach((_, i) => {
  const dot = document.createElement("button");
  if (i === 0) dot.classList.add("is-active");
  dot.addEventListener("click", () => goToTesti(i));
  testiDotsWrap.appendChild(dot);
});

function goToTesti(i) {
  testiIndex = i;
  testiTrack.style.transform = `translateX(-${i * 100}%)`;
  testiDotsWrap.querySelectorAll("button").forEach((d, idx) => d.classList.toggle("is-active", idx === i));
}

function nextTesti() {
  testiIndex = (testiIndex + 1) % testiCards.length;
  goToTesti(testiIndex);
}

function startTestiAuto() {
  testiTimer = setInterval(nextTesti, 4500);
}
function stopTestiAuto() {
  clearInterval(testiTimer);
}
startTestiAuto();

document.getElementById("testiSlider").addEventListener("mouseenter", stopTestiAuto);
document.getElementById("testiSlider").addEventListener("mouseleave", startTestiAuto);

/* ==========================================================
   FLOATING BUTTONS: WhatsApp + Scroll to Top
   ========================================================== */
const floatWhatsapp = document.getElementById("floatWhatsapp");
floatWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Admin, saya ingin bertanya tentang jasa pembuatan website.")}`;

const scrollTopBtn = document.getElementById("scrollTop");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("is-visible", window.scrollY > 500);
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ==========================================================
   TOAST NOTIFICATION
   ========================================================== */
const toast = document.getElementById("toast");
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

/* ==========================================================
   FORM: kumpulkan data dan kirim ke WhatsApp
   ========================================================== */
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();
  const email = document.getElementById("email").value.trim();
  const businessName = document.getElementById("businessName").value.trim();
  const address = document.getElementById("address").value.trim();
  const websiteType = document.getElementById("websiteType").value;
  const packageSelect = document.getElementById("packageSelect").value;
  const colorSelect = document.getElementById("colorSelect").value;
  const styleSelect = document.getElementById("styleSelect").value;
  const description = document.getElementById("description").value.trim();

  if (!fullName || !whatsapp || !businessName || !address || !websiteType || !packageSelect) {
    showToast("Mohon lengkapi data yang wajib diisi.");
    return;
  }

  const features = [...document.querySelectorAll('input[name="features"]:checked')]
    .map(cb => cb.value)
    .join(", ") || "-";

  const message =
`Halo Admin,

Saya ingin membuat website.

=========================
Nama : ${fullName}
Nomor WA : ${whatsapp}
Email : ${email || "-"}
Nama Usaha : ${businessName}
Alamat : ${address}
Jenis Website : ${websiteType}
Paket : ${packageSelect}
Warna : ${colorSelect || "-"}
Gaya Desain : ${styleSelect || "-"}
Fitur : ${features}
Deskripsi : ${description || "-"}
=========================

Saya akan mengirim logo, foto produk, dan referensi desain melalui chat WhatsApp.

Terima kasih.`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
  showToast("Data berhasil disiapkan, membuka WhatsApp...");
});

/* ==========================================================
   FOOTER: tahun otomatis
   ========================================================== */
document.getElementById("year").textContent = new Date().getFullYear();
