
const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=85'
];

const helicoptersData = [
  {
    id: 1,
    name: 'Airbus ACH160 Exclusive',
    year: 2025,
    price: '$15,800,000',
    speed: '287 km/soat',
    range: '880 km',
    capacity: '10 kishi (2 uchuvchi + 8 VIP)',
    engine: '2 × Safran Arrano 1A turbovalli',
    interior: 'Qo‘lda tikilgan oq-ko‘k Nappa charmi, panoramali derazalar, aktiv shovqin pasaytirgich va bar.',
    baggage: '680 kg / 2.2 m³',
    description: 'Blue Edge shovqinsiz parraklari va Helionix raqamli avionikasiga ega dunyodagi eng zamonaviy VIP vertolyot.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvqXL2CgtPDgWcBnCp22xhAilaHHRWETvheAK1FzdJ_4OyLrngE1eGToM&s=10',

    ]
  },
  {
    id: 2,
    name: 'Bell 525 Relentless VIP',
    year: 2025,
    price: '$17,500,000',
    speed: '306 km/soat',
    range: '1,037 km',
    capacity: '16 kishi (2 uchuvchi + 14 VIP)',
    engine: '2 × GE CT7-2F1 turbovalli',
    interior: 'Super-o‘rta toifadagi keng konferens-zal saloni, sun’iy yo‘ldosh Wi-Fi, 4K ekranlar va minibar.',
    baggage: '920 kg / 3.1 m³',
    description: 'Fly-by-wire boshqaruv tizimiga ega ilk tijoriy super-o‘rta VIP vertolyot — qit’alararo korporativ parvozlar uchun.',
    images: [
      'https://cdn.prod.website-files.com/6978d5f2a9c9b84d0424a948/69cfa352420dae1aa983480d_bell-525-in-flight-over-green-desert-mountains---hero.jpg',
    ]
  },
  {
    id: 3,
    name: 'Sikorsky S-76D Executive',
    year: 2024,
    price: '$14,200,000',
    speed: '287 km/soat',
    range: '874 km',
    capacity: '12 kishi (2 uchuvchi + 10 VIP)',
    engine: '2 × Pratt & Whitney PW210S',
    interior: 'Quiet Zone akustik izolyatsiyasi, prezident darajasidagi kreslolar va iqlim nazorati.',
    baggage: '610 kg / 1.9 m³',
    description: 'Davlat rahbarlari va Fortune 500 kompaniyalari tomonidan eng ko‘p tanlanadigan afsonaviy xavfsizlik etaloni.',
    images: [
      'https://resources.globalair.com/specs/images/133273_15_SikorskyS76D_sn761030_Ext1_1_.jpg?w=650&h=430&mode=max',
    ]
  },
  {
    id: 4,
    name: 'Leonardo AW139 VIP Corporate',
    year: 2025,
    price: '$14,900,000',
    speed: '306 km/soat',
    range: '1,061 km',
    capacity: '12 kishi (2 uchuvchi + 10 VIP)',
    engine: '2 × Pratt & Whitney PT6C-67C',
    interior: 'Italiya dizaynerlik charmi, yig‘iluvchi ish stollari, LED yoritish va muzlatkich.',
    baggage: '800 kg / 3.4 m³',
    description: 'Yuqori tezlik va katta yuk ko‘tarish qobiliyatini birlashtirgan eng ommabop ikki dvigatelli VIP vertolyot.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuE3BfiMYf12oEjWflkfJOnfocEvAoXMeMWGwpVic2ZRtbvCMymsNBx4s&s=10',
    ]
  },
  {
    id: 5,
    name: 'Airbus ACH145 Mercedes-Benz Style',
    year: 2025,
    price: '$11,400,000',
    speed: '248 km/soat',
    range: '650 km',
    capacity: '9 kishi (1 uchuvchi + 8 VIP)',
    engine: '2 × Safran Arriel 2E',
    interior: 'Mercedes-Benz Style maxsus salon, qimmatbaho yog‘och pol, modulli kreslolar va ambient yoritish.',
    baggage: '480 kg / 1.6 m³',
    description: 'Besh parrakli yangilangan rotor tizimi bilan jihozlangan, nihoyatda silliq va sokin parvoz taqdim etuvchi model.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzGyFFNaPenDD7NFyoNdYjZRclW04FZOmY533xvDrDJybgCaOf6XEBjlE&s=10',

    ]
  },
  {
    id: 6,
    name: 'Leonardo AW109 GrandNew VIP',
    year: 2024,
    price: '$7,600,000',
    speed: '285 km/soat',
    range: '859 km',
    capacity: '7 kishi (1 uchuvchi + 6 VIP)',
    engine: '2 × Pratt & Whitney PW207C',
    interior: 'Aerodinamik sport dizayni, yig‘iluvchi shassi, qo‘lda ishlangan charm o‘rindiqlar.',
    baggage: '360 kg / 1.1 m³',
    description: 'Shaharlararo tezkor VIP transferlar va yaxtalarga qo‘nish uchun ideal yengil ikki dvigatelli vertolyot.',
    images: [
      'https://www.mountainflyers.ch/data/Ressources/1708693783-LHorgan_MountainFlyers_039.jpg',
    ]
  },
  {
    id: 7,
    name: 'Bell 429 GlobalRanger Designer',
    year: 2025,
    price: '$8,100,000',
    speed: '278 km/soat',
    range: '761 km',
    capacity: '8 kishi (1 uchuvchi + 7 VIP)',
    engine: '2 × Pratt & Whitney PW207D1',
    interior: 'Keng tekis polli salon, ikki tomonlama keng eshiklar, Bose shovqin yutuvchi garnituralar.',
    baggage: '420 kg / 2.1 m³',
    description: 'O‘z sinfidagi eng keng salon va eng yuqori parvoz barqarorligiga ega zamonaviy korporativ vertolyot.',
    images: [
      'https://aeropedia.com.au/wp-content/uploads/2019/05/Bell-429-GlobalRanger_Aeropedia-The-Encyclopedia-of-Aircraft.jpg',
    ]
  },
  {
    id: 8,
    name: 'Airbus ACH130 Aston Martin Edition',
    year: 2025,
    price: '$4,850,000',
    speed: '240 km/soat',
    range: '606 km',
    capacity: '7 kishi (1 uchuvchi + 6 VIP)',
    engine: '1 × Safran Arriel 2D',
    interior: 'Aston Martin avtomobillari uslubidagi brogue charm tikuvlari, Stirling Green va Oxford Tan bezaklari.',
    baggage: '320 kg / 1.3 m³',
    description: 'Britaniya sport avtomobillari estetikasi va Fenestron yopiq dum rotoriga ega kolleksion eksklyuziv model.',
    images: [
      'https://assets.verticalmag.com/wp-content/uploads/2021/10/First-ACH130-Aston-Martin-Edition-delivered-in-North-America.jpg',
    ]
  },
  {
    id: 9,
    name: 'Airbus ACH135 Helionix VIP',
    year: 2024,
    price: '$6,400,000',
    speed: '254 km/soat',
    range: '635 km',
    capacity: '7 kishi (1 uchuvchi + 6 VIP)',
    engine: '2 × Pratt & Whitney PW206B3',
    interior: 'Airbus Corporate uslubidagi charm salon, konditsioner tizimi va panoramali ko‘rinish.',
    baggage: '350 kg / 1.4 m³',
    description: 'Tog‘li hududlar va megapolislar markazidagi vertolyot maydonchalari uchun yuqori manevrli VIP model.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOVkiumPJLRNn7Avx2W86O-cdXXJeHAWVXkWZkJpZS-_CWcYgfqQjsclFN&s=10',
    ]
  },
  {
    id: 10,
    name: 'Bell 407GXi Executive',
    year: 2025,
    price: '$4,250,000',
    speed: '246 km/soat',
    range: '624 km',
    capacity: '7 kishi (1 uchuvchi + 6 VIP)',
    engine: '1 × Rolls-Royce 250-C47E/4',
    interior: 'Garmin G1000H NXi raqamli kabina, klub uslubidagi 5 kishilik VIP yo‘lovchi saloni.',
    baggage: '290 kg / 1.0 m³',
    description: 'Ishonchlilik va tejamkorlikni yuqori tezlik bilan uyg‘unlashtirgan mashhur shaxsiy biznes vertolyoti.',
    images: [
      'https://www.flyingmag.com/wp-content/uploads/2021/08/httpswww.flyingmag.comsitesflyingmag.comfilesimages201803bell-407gxi-1.jpg',
    
    ]
  },
  {
    id: 11,
    name: 'Sikorsky S-92A VVIP Head-of-State',
    year: 2024,
    price: '$24,500,000',
    speed: '280 km/soat',
    range: '999 km',
    capacity: '19 kishi (2 uchuvchi + 17 VIP)',
    engine: '2 × General Electric CT7-8A',
    interior: 'To‘liq tik turib yurish balandligiga ega prezident saloni, alohida yotoq zonasi va oshxona.',
    baggage: '1,400 kg / 4.0 m³',
    description: 'Eng yuqori darajadagi davlat delegatsiyalari va uzoq masofali okeanorti parvozlar uchun flagman havo kemasi.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR5w-Uk8IQTfzEHxtwbvSb3Nv_r6ESUcob7-5ibdu0hasUJ5a6cppJKX4&s=10',
    ]
  },
  {
    id: 12,
    name: 'MD 902 Explorer NOTAR VIP',
    year: 2024,
    price: '$5,950,000',
    speed: '248 km/soat',
    range: '542 km',
    capacity: '8 kishi (1 uchuvchi + 7 VIP)',
    engine: '2 × Pratt & Whitney PW207E',
    interior: 'Dum rotorsiz NOTAR texnologiyasi tufayli o‘ta past tebranish va shovqin darajasi, keng VIP salon.',
    baggage: '340 kg / 1.5 m³',
    description: 'An’anaviy dum parragisiz noyob NOTAR tizimi bilan shahar markazida eng xavfsiz qo‘nishni ta’minlaydi.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSARHD-TI8HDwI1XK-BXQtQB2DTE-MIZdB2_B6sSUGx-NzEcqs8Xu5kOcXl&s=10',
    ]
  }
];

// ============================================================================
// MULTI-TIER IMAGE FALLBACK HANDLER
// ============================================================================
function handleImageFallback(imgElement, fallbackIndex = 0) {
  const attempt = parseInt(imgElement.dataset.attempt || '0', 10);
  if (attempt < FALLBACK_IMAGES.length) {
    imgElement.dataset.attempt = String(attempt + 1);
    imgElement.src = FALLBACK_IMAGES[(fallbackIndex + attempt) % FALLBACK_IMAGES.length];
  }
}

// ============================================================================
// RENDER 12 HELICOPTER CARDS (3 COLUMNS × 4 ROWS, 36 PHOTOS TOTAL)
// ============================================================================
const gridContainer = document.getElementById('helicopters-grid');
let selectedHelicopter = helicoptersData[0];

function renderHelicopters() {
  gridContainer.innerHTML = helicoptersData
    .map((heli, idx) => {
      return `
        <article class="luxury-card rounded-3xl overflow-hidden flex flex-col justify-between reveal group" data-heli-id="${heli.id}">
          <div>
            <!-- Large Main Image + 3-Photo Switcher -->
            <div class="relative h-64 sm:h-72 overflow-hidden bg-[#070A0F]">
              <img
                id="card-main-img-${heli.id}"
                src="${heli.images[0]}"
                alt="${heli.name}"
                loading="eager"
                onerror="handleImageFallback(this, ${idx})"
                class="heli-img-reveal w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0D121A] via-transparent to-black/35 pointer-events-none"></div>

              <!-- Year Badge -->
              <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-blue-300">
                ${heli.year}
              </span>

              <!-- 3-Photo Thumbnails Bar inside Image Bottom -->
              <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 z-10">
                <div class="flex items-center gap-2">
                  ${heli.images
                    .map(
                      (imgUrl, imgIdx) => `
                    <button
                      type="button"
                      onclick="switchCardImage(${heli.id}, ${imgIdx}, this)"
                      aria-label="${heli.name} rasm ${imgIdx + 1}"
                      class="w-12 h-8 rounded-lg overflow-hidden border-2 ${
                        imgIdx === 0 ? 'border-blue-500 scale-105' : 'border-white/30 opacity-80 hover:opacity-100'
                      } transition-all bg-slate-900"
                    >
                      <img
                        src="${imgUrl}"
                        alt="${heli.name} ${imgIdx + 1}"
                        onerror="handleImageFallback(this, ${imgIdx})"
                        class="w-full h-full object-cover"
                      />
                    </button>
                  `
                    )
                    .join('')}
                </div>
                <span class="text-[11px] font-medium px-2.5 py-1 rounded-md bg-black/70 text-slate-300 border border-white/10">
                  3 Foto
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="p-6">
              <div class="flex items-start justify-between gap-2 mb-3">
                <h3 class="font-display text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  ${heli.name}
                </h3>
              </div>

              <p class="font-display text-2xl font-bold text-blue-400 mb-5">
                ${heli.price}
              </p>

              <!-- Key Specs -->
              <div class="grid grid-cols-3 gap-2 p-3.5 rounded-2xl bg-[#080B11] border border-white/5 text-center mb-6">
                <div>
                  <span class="block text-[10px] uppercase tracking-wider text-slate-500">Tezlik</span>
                  <span class="text-xs font-semibold text-slate-200 mt-0.5 block">${heli.speed}</span>
                </div>
                <div class="border-x border-white/10">
                  <span class="block text-[10px] uppercase tracking-wider text-slate-500">Masofa</span>
                  <span class="text-xs font-semibold text-slate-200 mt-0.5 block">${heli.range}</span>
                </div>
                <div>
                  <span class="block text-[10px] uppercase tracking-wider text-slate-500">Sig‘im</span>
                  <span class="text-xs font-semibold text-slate-200 mt-0.5 block">${heli.capacity.split(' ')[0]} kishi</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Card Footer Buttons -->
          <div class="px-6 pb-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onclick="openDetailsModal(${heli.id})"
              class="py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-semibold uppercase tracking-wider transition-all"
            >
              Batafsil
            </button>
            <button
              type="button"
              onclick="openOrderModal(${heli.id})"
              class="py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-600/25 transition-all btn-shimmer"
            >
              ORDER NOW
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// Switch main photo on card when clicking one of the 3 thumbnails
window.switchCardImage = function (heliId, imgIndex, btnEl) {
  const heli = helicoptersData.find((h) => h.id === heliId);
  if (!heli) return;

  const mainImg = document.getElementById(`card-main-img-${heliId}`);
  mainImg.style.opacity = '0.35';
  setTimeout(() => {
    mainImg.src = heli.images[imgIndex];
    mainImg.style.opacity = '1';
  }, 140);

  const siblings = btnEl.parentElement.querySelectorAll('button');
  siblings.forEach((b) => {
    b.classList.remove('border-blue-500', 'scale-105');
    b.classList.add('border-white/30', 'opacity-80');
  });
  btnEl.classList.remove('border-white/30', 'opacity-80');
  btnEl.classList.add('border-blue-500', 'scale-105');
};

// ============================================================================
// DETAILS MODAL LOGIC
// ============================================================================
const detailsModal = document.getElementById('details-modal');

window.openDetailsModal = function (heliId) {
  const heli = helicoptersData.find((h) => h.id === heliId);
  if (!heli) return;
  selectedHelicopter = heli;

  document.getElementById('modal-year').textContent = `${heli.year} MODEL`;
  document.getElementById('modal-price').textContent = heli.price;
  document.getElementById('modal-name').textContent = heli.name;
  document.getElementById('modal-speed').textContent = heli.speed;
  document.getElementById('modal-range').textContent = heli.range;
  document.getElementById('modal-capacity').textContent = heli.capacity;
  document.getElementById('modal-engine').textContent = heli.engine;
  document.getElementById('modal-baggage').textContent = heli.baggage;
  document.getElementById('modal-interior').textContent = heli.interior;
  document.getElementById('modal-description').textContent = heli.description;

  const mainImg = document.getElementById('modal-main-img');
  mainImg.src = heli.images[0];
  mainImg.onerror = () => handleImageFallback(mainImg, 0);

  const thumbsContainer = document.getElementById('modal-thumbs');
  thumbsContainer.innerHTML = heli.images
    .map(
      (src, i) => `
      <button
        type="button"
        onclick="setModalMainImage('${src}', ${i}, this)"
        class="h-20 rounded-xl overflow-hidden border-2 ${
          i === 0 ? 'border-blue-500' : 'border-white/10 opacity-70 hover:opacity-100'
        } transition-all"
      >
        <img src="${src}" alt="${heli.name} view ${i + 1}" onerror="handleImageFallback(this, ${i})" class="w-full h-full object-cover" />
      </button>
    `
    )
    .join('');

  detailsModal.classList.remove('hidden');
  detailsModal.classList.add('flex');
  document.body.style.overflow = 'hidden';
};

window.setModalMainImage = function (src, idx, btn) {
  const mainImg = document.getElementById('modal-main-img');
  mainImg.src = src;
  mainImg.onerror = () => handleImageFallback(mainImg, idx);

  btn.parentElement.querySelectorAll('button').forEach((b) => {
    b.classList.remove('border-blue-500');
    b.classList.add('border-white/10', 'opacity-70');
  });
  btn.classList.remove('border-white/10', 'opacity-70');
  btn.classList.add('border-blue-500');
};

function closeDetailsModal() {
  detailsModal.classList.add('hidden');
  detailsModal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.getElementById('close-details-btn').addEventListener('click', closeDetailsModal);
document.getElementById('modal-order-trigger').addEventListener('click', () => {
  closeDetailsModal();
  openOrderModal(selectedHelicopter.id);
});

// ============================================================================
// ORDER MODAL LOGIC (ONLY NAME & PHONE)
// ============================================================================
const orderModal = document.getElementById('order-modal');
const orderFormContainer = document.getElementById('order-form-container');
const orderSuccessContainer = document.getElementById('order-success-container');
const orderForm = document.getElementById('order-form');

window.openOrderModal = function (heliId) {
  const heli = helicoptersData.find((h) => h.id === heliId);
  if (!heli) return;
  selectedHelicopter = heli;

  document.getElementById('order-heli-name').textContent = heli.name;
  document.getElementById('order-heli-price').textContent = heli.price;

  orderForm.reset();
  orderFormContainer.classList.remove('hidden');
  orderSuccessContainer.classList.add('hidden');

  orderModal.classList.remove('hidden');
  orderModal.classList.add('flex');
  document.body.style.overflow = 'hidden';
};

function closeOrderModal() {
  orderModal.classList.add('hidden');
  orderModal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.getElementById('close-order-btn').addEventListener('click', closeOrderModal);
document.getElementById('done-order-btn').addEventListener('click', closeOrderModal);

orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameVal = document.getElementById('customer-name').value.trim();
  const phoneVal = document.getElementById('customer-phone').value.trim();

  if (!nameVal || !phoneVal) return;

  document.getElementById(
    'order-success-detail'
  ).textContent = `${nameVal} (${phoneVal}) — ${selectedHelicopter.name} (${selectedHelicopter.price})`;

  orderFormContainer.classList.add('hidden');
  orderSuccessContainer.classList.remove('hidden');
});

// Close modals on backdrop click
[detailsModal, orderModal].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeDetailsModal();
      closeOrderModal();
    }
  });
});

// ============================================================================
// INTRO SPLASH, NAVBAR SCROLL, & STAGGERED ANIMATIONS
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderHelicopters();

  // Intro Splash Progress & Smooth Exit
  const introOverlay = document.getElementById('intro-overlay');
  const introProgress = document.getElementById('intro-progress');

  requestAnimationFrame(() => {
    introProgress.style.width = '100%';
  });

  setTimeout(() => {
    introOverlay.style.opacity = '0';
    introOverlay.style.pointerEvents = 'none';

    // Sequential Hero Text Entrance
    document.querySelectorAll('.hero-stagger').forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('show');
      }, index * 160);
    });

    // Simultaneous Helicopter Images Reveal
    setTimeout(() => {
      document.querySelectorAll('.heli-img-reveal').forEach((img) => {
        img.classList.add('loaded');
      });
    }, 250);

    setTimeout(() => {
      introOverlay.remove();
    }, 950);
  }, 1150);

  // Navbar Scroll Glass Effect
  const navbar = document.getElementById('navbar');
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 40) {
        navbar.classList.add('glass-nav', 'py-3.5');
        navbar.classList.remove('py-5');
      } else {
        navbar.classList.remove('glass-nav', 'py-3.5');
        navbar.classList.add('py-5');
      }
    },
    { passive: true }
  );

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  // IntersectionObserver for Smooth Scroll Reveals
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
});