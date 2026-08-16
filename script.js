/* ============================================================
   StayEase – Premium Hotel & Event Booking Platform
   script.js — Complete JavaScript
   ============================================================ */

'use strict';

/* ===== DATA ===== */
const ROOMS_DATA = [
  {
    id: 1, type: 'hotel', category: 'Standard',
    title: 'Classic Comfort Room',
    desc: 'A cosy retreat with all modern amenities, perfect for solo or couple travellers.',
    price: 2499, capacity: 2, rating: 4.3, reviews: 128,
    availability: 'available', availableCount: 8,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast']
  },
  {
    id: 2, type: 'hotel', category: 'Deluxe',
    title: 'Deluxe Garden View',
    desc: 'Spacious deluxe room with stunning garden views and premium furnishings.',
    price: 4299, capacity: 3, rating: 4.6, reviews: 214,
    availability: 'available', availableCount: 5,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80',
    amenities: ['WiFi', 'AC', 'Mini Bar', 'Breakfast', 'Spa Access']
  },
  {
    id: 3, type: 'suite', category: 'Suite',
    title: 'Luxury Presidential Suite',
    desc: 'The pinnacle of luxury — private terrace, jacuzzi, and 24/7 butler service.',
    price: 12999, capacity: 4, rating: 4.9, reviews: 87,
    availability: 'limited', availableCount: 2,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    amenities: ['WiFi', 'Private Pool', 'Butler', 'Jacuzzi', 'Sea View']
  },
  {
    id: 4, type: 'event', category: 'Conference',
    title: 'Executive Conference Room',
    desc: 'State-of-the-art conference facility for up to 50 professionals.',
    price: 6999, capacity: 50, rating: 4.5, reviews: 62,
    availability: 'available', availableCount: 3,
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80',
    amenities: ['AV System', 'WiFi', 'Catering', 'Whiteboard', 'Parking']
  },
  {
    id: 5, type: 'event', category: 'Banquet',
    title: 'Grand Ballroom',
    desc: 'An opulent ballroom for weddings, galas, and large corporate events.',
    price: 14999, capacity: 500, rating: 4.8, reviews: 45,
    availability: 'limited', availableCount: 1,
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80',
    amenities: ['Stage', 'Catering', 'Parking', 'Decor', 'DJ Setup']
  },
  {
    id: 6, type: 'suite', category: 'Penthouse',
    title: 'Sky Penthouse Suite',
    desc: 'Breathtaking panoramic city views with premium concierge and private lounge.',
    price: 9999, capacity: 6, rating: 4.7, reviews: 56,
    availability: 'available', availableCount: 4,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    amenities: ['WiFi', 'Panoramic View', 'Concierge', 'Lounge', 'Gym']
  }
];

const TESTIMONIALS_DATA = [
  { name: 'Priya Sharma', role: 'Travel Blogger', rating: 5, text: 'StayEase made my Goa trip absolutely magical. The booking was seamless, the room exceeded expectations, and customer support was outstanding. Highly recommend!' },
  { name: 'Rahul Mehta', role: 'Business Executive', rating: 5, text: 'Booked the Executive Conference Room for our annual meet. Everything was perfect — AV setup, catering, parking. Will definitely use StayEase for all future events.' },
  { name: 'Ananya Iyer', role: 'Newlywed', rating: 5, text: 'Our wedding reception at the Grand Ballroom was a dream come true. The team at StayEase was incredibly helpful and the platform made coordination effortless.' },
  { name: 'Dev Kapoor', role: 'Frequent Traveller', rating: 4, text: 'Stayed in the Deluxe Garden View for a week. Peaceful, luxurious, and the breakfast was delicious. The StayEase app is intuitive and the check-in process was super fast.' },
  { name: 'Sneha Pillai', role: 'Corporate Trainer', rating: 5, text: 'The Presidential Suite was an experience unlike any other. Total luxury from start to finish. The platform itself is beautifully designed — a pleasure to use.' },
  { name: 'Arjun Nair', role: 'Tech Entrepreneur', rating: 4, text: 'The Sky Penthouse Suite blew me away. Organised three client dinners from the penthouse lounge. Booking via StayEase was instant and transparent on pricing.' }
];

const FAQ_DATA = [
  { q: 'How do I make a booking on StayEase?', a: 'Simply select your dates using our custom calendar, choose your preferred room or event slot, fill in your details, and confirm. You\'ll receive a unique Booking ID instantly.' },
  { q: 'Can I cancel or modify my booking?', a: 'Yes! Free cancellation is available up to 24 hours before check-in. For modifications, contact our support team or use the Help Center. Event bookings may have different policies.' },
  { q: 'Are the prices shown per night or per stay?', a: 'Hotel room prices are shown per night. Event slots are priced per booking session. The total cost including taxes and service fees is shown in the Booking Summary before you confirm.' },
  { q: 'Is my payment information secure?', a: 'Absolutely. StayEase uses industry-standard SSL encryption and does not store card details. All transactions are processed through certified payment gateways.' },
  { q: 'What is included in the room price?', a: 'All rooms include complimentary WiFi, parking, and breakfast. Premium rooms additionally include spa access, butler service, and concierge. Specific inclusions are listed on each room card.' },
  { q: 'How do I use a promo code?', a: 'Enter your promo code in the "Promo Code" field during booking. Valid codes will automatically apply a discount to your total. Use code STAY20 for 20% off your first booking!' }
];

const PROMO_CODES = {
  'STAY20': 0.20,
  'WELCOME10': 0.10,
  'LUXURY15': 0.15,
  'FEST25': 0.25
};

/* ===== STATE ===== */
const state = {
  bookingMode: 'hotel',     // 'hotel' | 'event'
  calendarDate: new Date(), // displayed month
  checkIn: null,
  checkOut: null,
  selectingEnd: false,
  selectedRoomId: null,
  promoDiscount: 0,
  wishlist: JSON.parse(localStorage.getItem('stayease_wishlist') || '[]'),
  filterCategory: 'all',
  filterPrice: 15000,
  filterSearch: '',
  countersAnimated: false
};

/* ===== DOM CACHE ===== */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* ===================================================
   LOADING SCREEN
=================================================== */
window.addEventListener('load', () => {
  setTimeout(() => {
    $('loadingScreen').classList.add('hidden');
    initCounters();
    initReveal();
    initParticles();
  }, 1800);
});

/* ===================================================
   NAVBAR
=================================================== */
const navbar = $('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  $('backToTop').classList.toggle('visible', window.scrollY > 400);
});

$('hamburger').addEventListener('click', function () {
  this.classList.toggle('open');
  $('navLinks').classList.toggle('open');
});

// Close nav on link click
$$('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    $('hamburger').classList.remove('open');
    $('navLinks').classList.remove('open');
  });
});

$('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===================================================
   DARK MODE
=================================================== */
const savedTheme = localStorage.getItem('stayease_theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateDarkIcon(savedTheme);

$('darkToggle').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('stayease_theme', next);
  updateDarkIcon(next);
  showToast(next === 'dark' ? 'Dark mode enabled 🌙' : 'Light mode enabled ☀️', 'info');
});

function updateDarkIcon(theme) {
  $('darkToggle').innerHTML = theme === 'dark'
    ? '<i class="fa fa-sun"></i>'
    : '<i class="fa fa-moon"></i>';
}

/* ===================================================
   PARTICLES
=================================================== */
function initParticles() {
  const container = $('heroParticles');
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 18 + 6;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 14 + 10}s;
      animation-delay:${Math.random() * 8}s;
      opacity:${Math.random() * 0.2 + 0.05};
    `;
    container.appendChild(p);
  }
}

/* ===================================================
   ANIMATED COUNTERS
=================================================== */
function initCounters() {
  const counters = $$('.counter');
  counters.forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step = target / 70;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString();
    }, 25);
  });
}

/* ===================================================
   SCROLL REVEAL
=================================================== */
function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => observer.observe(el));
}

/* ===================================================
   TOAST NOTIFICATIONS
=================================================== */
function showToast(message, type = 'success') {
  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', info: 'fa-circle-info' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa ${icons[type]}"></i><span>${message}</span>`;
  $('toastContainer').appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

/* ===================================================
   RENDER ROOM CARDS
=================================================== */
function renderRooms() {
  const grid = $('roomsGrid');
  const filtered = ROOMS_DATA.filter(r => {
    const matchCat = state.filterCategory === 'all' || r.type === state.filterCategory;
    const matchPrice = r.price <= state.filterPrice;
    const search = state.filterSearch.toLowerCase();
    const matchSearch = !search || r.title.toLowerCase().includes(search) || r.desc.toLowerCase().includes(search) || r.category.toLowerCase().includes(search);
    return matchCat && matchPrice && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="no-results"><i class="fa fa-magnifying-glass"></i><p>No rooms match your criteria.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(r => {
    const inWishlist = state.wishlist.includes(r.id);
    const stars = generateStars(r.rating);
    const avClass = r.availability;
    const avLabel = r.availability === 'available' ? `${r.availableCount} Available` : r.availability === 'limited' ? `Only ${r.availableCount} Left!` : 'Fully Booked';
    const btnDisabled = r.availability === 'full' ? 'disabled' : '';
    return `
      <div class="room-card reveal" data-id="${r.id}">
        <div class="room-card-img">
          <img src="${r.image}" alt="${r.title}" loading="lazy" />
          <span class="room-badge">${r.category}</span>
          <button class="room-wishlist-btn ${inWishlist ? 'active' : ''}" data-wid="${r.id}" title="${inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
            <i class="fa${inWishlist ? 's' : 'r'} fa-heart"></i>
          </button>
          <span class="room-availability ${avClass}">${avLabel}</span>
        </div>
        <div class="room-card-body">
          <div class="room-card-type">${r.type === 'event' ? '🎪 Event Space' : '🏨 Hotel Room'}</div>
          <h3 class="room-card-title">${r.title}</h3>
          <p class="room-card-desc">${r.desc}</p>
          <div class="room-rating">
            <span class="stars">${stars}</span>
            <span>${r.rating} (${r.reviews} reviews)</span>
          </div>
          <div class="room-card-footer">
            <div>
              <div class="room-price">₹${r.price.toLocaleString()}<span>/night</span></div>
              <div class="room-capacity"><i class="fa fa-users"></i> Up to ${r.capacity} guests</div>
            </div>
            <button class="select-room-btn" data-rid="${r.id}" ${btnDisabled}>
              ${r.availability === 'full' ? 'Fully Booked' : 'Select Room'}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-observe revealed cards
  $$('#roomsGrid .reveal').forEach(el => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    obs.observe(el);
  });

  // Wishlist buttons
  $$('.room-wishlist-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleWishlist(+btn.dataset.wid);
    });
  });

  // Select room buttons
  $$('.select-room-btn:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => selectRoomFromCard(+btn.dataset.rid));
  });
}

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '<i class="fas fa-star"></i>'.repeat(full) +
    (half ? '<i class="fas fa-star-half-stroke"></i>' : '') +
    '<i class="far fa-star"></i>'.repeat(empty);
}

function selectRoomFromCard(id) {
  const room = ROOMS_DATA.find(r => r.id === id);
  if (!room) return;
  document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const sel = $('froom');
    // populate if not already
    populateRoomSelect();
    sel.value = id;
    state.selectedRoomId = id;
    updateSummary();
    showToast(`${room.title} selected!`, 'success');
  }, 700);
}

/* ===================================================
   FILTERS
=================================================== */
$$('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    state.filterCategory = this.dataset.filter;
    renderRooms();
  });
});

$('priceFilter').addEventListener('input', function () {
  state.filterPrice = +this.value;
  $('priceVal').textContent = (+this.value).toLocaleString();
  renderRooms();
});

$('roomSearch').addEventListener('input', function () {
  state.filterSearch = this.value.trim();
  renderRooms();
});

$('heroSearchBtn').addEventListener('click', () => {
  const q = $('heroSearch').value.trim();
  state.filterSearch = q;
  document.querySelector('#rooms').scrollIntoView({ behavior: 'smooth' });
  renderRooms();
});

/* ===================================================
   SEARCH TABS (hero)
=================================================== */
$$('.search-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    $$('.search-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    const mode = this.dataset.mode;
    $('checkoutField').style.display = mode === 'hotel' ? '' : 'none';
  });
});

/* ===================================================
   BOOKING TABS
=================================================== */
$$('.booking-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    $$('.booking-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    state.bookingMode = this.dataset.booking;
    const isHotel = state.bookingMode === 'hotel';
    $('checkoutGroup').style.display = isHotel ? '' : 'none';
    // Reset dates
    state.checkIn = null; state.checkOut = null; state.selectingEnd = false;
    $('fcheckin').value = ''; $('fcheckout').value = '';
    renderCalendar();
    populateRoomSelect();
    updateSummary();
  });
});

/* ===================================================
   CALENDAR
=================================================== */
function buildCalendarSelects() {
  const monthSel = $('calMonth');
  const yearSel = $('calYear');
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  monthSel.innerHTML = months.map((m, i) => `<option value="${i}">${m}</option>`).join('');
  const currentYear = new Date().getFullYear();
  for (let y = currentYear; y <= currentYear + 3; y++) {
    yearSel.innerHTML += `<option value="${y}">${y}</option>`;
  }
  monthSel.value = state.calendarDate.getMonth();
  yearSel.value = state.calendarDate.getFullYear();

  monthSel.addEventListener('change', () => {
    state.calendarDate.setMonth(+monthSel.value);
    renderCalendar();
  });
  yearSel.addEventListener('change', () => {
    state.calendarDate.setFullYear(+yearSel.value);
    renderCalendar();
  });
}

function renderCalendar() {
  const grid = $('calGrid');
  const monthSel = $('calMonth');
  const yearSel = $('calYear');
  const d = state.calendarDate;
  const year = d.getFullYear();
  const month = d.getMonth();
  monthSel.value = month;
  yearSel.value = year;

  const today = new Date(); today.setHours(0,0,0,0);
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let html = '';
  // Empty slots
  for (let i = 0; i < firstDay; i++) html += '<div class="cal-day empty"></div>';

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const isPast = date < today;
    const isToday = date.getTime() === today.getTime();

    let classes = 'cal-day';
    if (isPast) classes += ' disabled';
    if (isToday) classes += ' today';

    if (state.checkIn && date.getTime() === state.checkIn.getTime()) classes += ' selected-start';
    if (state.checkOut && date.getTime() === state.checkOut.getTime()) classes += ' selected-end';
    if (state.checkIn && state.checkOut && date > state.checkIn && date < state.checkOut) classes += ' in-range';

    html += `<div class="${classes}" data-date="${date.toISOString()}">${day}</div>`;
  }

  grid.innerHTML = html;

  $$('.cal-day:not(.disabled):not(.empty)').forEach(el => {
    el.addEventListener('click', () => {
      const clickedDate = new Date(el.dataset.date);
      handleDateClick(clickedDate);
    });
    el.addEventListener('mouseenter', () => {
      if (state.bookingMode === 'hotel' && state.checkIn && !state.checkOut) {
        const hoverDate = new Date(el.dataset.date);
        if (hoverDate > state.checkIn) {
          $$('.cal-day').forEach(d => d.classList.remove('in-range'));
          $$('.cal-day:not(.disabled):not(.empty)').forEach(d => {
            const dd = new Date(d.dataset.date);
            if (dd > state.checkIn && dd < hoverDate) d.classList.add('in-range');
          });
        }
      }
    });
  });
}

function handleDateClick(date) {
  if (state.bookingMode === 'event') {
    state.checkIn = date;
    state.checkOut = null;
    $('fcheckin').value = formatDate(date);
    $('fcheckout') && ($('fcheckout').value = '');
    clearError('fcheckinErr');
    renderCalendar();
    populateRoomSelect();
    updateSummary();
    showToast(`Event date set: ${formatDate(date)}`, 'info');
    return;
  }

  // Hotel mode
  if (!state.checkIn || (state.checkIn && state.checkOut)) {
    state.checkIn = date; state.checkOut = null;
    $('fcheckin').value = formatDate(date);
    $('fcheckout').value = '';
    clearError('fcheckinErr'); clearError('fcheckoutErr');
  } else {
    if (date <= state.checkIn) {
      showToast('Check-out must be after check-in!', 'error');
      return;
    }
    state.checkOut = date;
    $('fcheckout').value = formatDate(date);
    clearError('fcheckoutErr');
    populateRoomSelect();
    updateSummary();
    showToast(`${calcNights(state.checkIn, state.checkOut)} nights selected 🗓️`, 'success');
  }
  renderCalendar();
}

$('calPrev').addEventListener('click', () => {
  state.calendarDate.setMonth(state.calendarDate.getMonth() - 1);
  const today = new Date();
  if (state.calendarDate < new Date(today.getFullYear(), today.getMonth(), 1)) {
    state.calendarDate = new Date(today.getFullYear(), today.getMonth(), 1);
  }
  renderCalendar();
});

$('calNext').addEventListener('click', () => {
  state.calendarDate.setMonth(state.calendarDate.getMonth() + 1);
  renderCalendar();
});

/* ===================================================
   ROOM SELECT POPULATION
=================================================== */
function populateRoomSelect() {
  const sel = $('froom');
  const isHotel = state.bookingMode === 'hotel';
  const filtered = ROOMS_DATA.filter(r => {
    if (isHotel) return r.type !== 'event';
    return r.type === 'event';
  }).filter(r => r.availability !== 'full');

  sel.innerHTML = '<option value="">-- Select a room/slot --</option>' +
    filtered.map(r => `<option value="${r.id}">₹${r.price.toLocaleString()}/night — ${r.title} (Cap: ${r.capacity})</option>`).join('');

  if (state.selectedRoomId) sel.value = state.selectedRoomId;
}

$('froom').addEventListener('change', function () {
  state.selectedRoomId = +this.value || null;
  updateSummary();
});

/* ===================================================
   BOOKING SUMMARY UPDATE
=================================================== */
function updateSummary() {
  const room = ROOMS_DATA.find(r => r.id === state.selectedRoomId);
  const nights = state.checkIn && state.checkOut ? calcNights(state.checkIn, state.checkOut) : (state.checkIn ? 1 : 0);

  $('sumRoom').textContent = room ? room.title : '—';
  $('sumCheckin').textContent = state.checkIn ? formatDate(state.checkIn) : '—';
  $('sumCheckout').textContent = state.checkOut ? formatDate(state.checkOut) : (state.bookingMode === 'event' && state.checkIn ? formatDate(state.checkIn) : '—');
  $('sumNights').textContent = nights > 0 ? `${nights} ${state.bookingMode === 'event' ? 'day(s)' : 'night(s)'}` : '—';
  $('sumGuests').textContent = $('fguests').value || '—';

  if (room && nights > 0) {
    const base = room.price * nights;
    const tax = Math.round(base * 0.18);
    const service = Math.round(base * 0.05);
    const discountAmt = Math.round(base * state.promoDiscount);
    const total = base + tax + service - discountAmt;

    $('sumBase').textContent = `₹${base.toLocaleString()}`;
    $('sumTax').textContent = `₹${tax.toLocaleString()}`;
    $('sumService').textContent = `₹${service.toLocaleString()}`;
    $('sumTotal').textContent = `₹${total.toLocaleString()}`;

    if (discountAmt > 0) {
      $('discountRow').style.display = '';
      $('sumDiscount').textContent = `—₹${discountAmt.toLocaleString()}`;
    } else {
      $('discountRow').style.display = 'none';
    }
  } else {
    $('sumBase').textContent = '₹0';
    $('sumTax').textContent = '₹0';
    $('sumService').textContent = '₹0';
    $('sumTotal').textContent = '₹0';
    $('discountRow').style.display = 'none';
  }
}

$('fguests').addEventListener('input', updateSummary);

/* ===================================================
   PROMO CODE
=================================================== */
$('promoApplyBtn').addEventListener('click', () => {
  const code = $('fpromo').value.trim().toUpperCase();
  if (!code) { showToast('Please enter a promo code.', 'error'); return; }
  if (PROMO_CODES[code]) {
    state.promoDiscount = PROMO_CODES[code];
    $('promoMsg').textContent = `✓ Code applied! ${state.promoDiscount * 100}% discount`;
    updateSummary();
    showToast(`Promo applied: ${state.promoDiscount * 100}% off! 🎉`, 'success');
  } else {
    state.promoDiscount = 0;
    $('promoMsg').textContent = '';
    updateSummary();
    showToast('Invalid promo code.', 'error');
  }
});

/* ===================================================
   FORM VALIDATION
=================================================== */
function showError(id, msg) {
  $(id).textContent = msg;
  const wrap = $(id.replace('Err', '')).closest('.input-wrap');
  if (wrap) { wrap.classList.add('error'); wrap.classList.remove('success'); }
}
function clearError(id) {
  $(id).textContent = '';
  const inputId = id.replace('Err', '');
  const el = $(inputId);
  if (el) {
    const wrap = el.closest('.input-wrap');
    if (wrap) { wrap.classList.remove('error'); wrap.classList.add('success'); }
  }
}

function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function validatePhone(phone) { return /^\d{10}$/.test(phone); }
function calcNights(a, b) { return Math.round((b - a) / (1000 * 60 * 60 * 24)); }
function formatDate(d) { return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); }

// Real-time validation
$('fname').addEventListener('input', function () {
  this.value.trim().length < 2 ? showError('fnameErr', 'Name must be at least 2 characters') : clearError('fnameErr');
});
$('femail').addEventListener('input', function () {
  !validateEmail(this.value.trim()) ? showError('femailErr', 'Enter a valid email address') : clearError('femailErr');
});
$('fphone').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '');
  !validatePhone(this.value) ? showError('fphoneErr', 'Enter a valid 10-digit phone number') : clearError('fphoneErr');
});
$('fguests').addEventListener('input', function () {
  const v = +this.value;
  if (!v || v < 1 || v > 20) showError('fguestsErr', 'Guests must be between 1 and 20');
  else clearError('fguestsErr');
  updateSummary();
});

function validateForm() {
  let valid = true;

  const name = $('fname').value.trim();
  if (name.length < 2) { showError('fnameErr', 'Full name is required'); valid = false; }
  else clearError('fnameErr');

  const email = $('femail').value.trim();
  if (!validateEmail(email)) { showError('femailErr', 'Valid email is required'); valid = false; }
  else clearError('femailErr');

  const phone = $('fphone').value.trim();
  if (!validatePhone(phone)) { showError('fphoneErr', '10-digit phone number required'); valid = false; }
  else clearError('fphoneErr');

  const guests = +$('fguests').value;
  if (!guests || guests < 1 || guests > 20) { showError('fguestsErr', 'Enter 1–20 guests'); valid = false; }
  else clearError('fguestsErr');

  if (!state.checkIn) { showError('fcheckinErr', 'Please select a check-in date'); valid = false; }
  else clearError('fcheckinErr');

  if (state.bookingMode === 'hotel') {
    if (!state.checkOut) { showError('fcheckoutErr', 'Please select a check-out date'); valid = false; }
    else if (state.checkOut <= state.checkIn) { showError('fcheckoutErr', 'Check-out must be after check-in'); valid = false; }
    else clearError('fcheckoutErr');
  }

  if (!state.selectedRoomId) { showError('froomErr', 'Please select a room or event slot'); valid = false; }
  else clearError('froomErr');

  return valid;
}

/* ===================================================
   FORM SUBMISSION
=================================================== */
$('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validateForm()) {
    showToast('Please fix the errors above.', 'error');
    return;
  }

  const room = ROOMS_DATA.find(r => r.id === state.selectedRoomId);
  const nights = state.checkOut ? calcNights(state.checkIn, state.checkOut) : 1;
  const base = room.price * nights;
  const tax = Math.round(base * 0.18);
  const service = Math.round(base * 0.05);
  const discount = Math.round(base * state.promoDiscount);
  const total = base + tax + service - discount;
  const bookingId = 'BK' + Math.floor(100000 + Math.random() * 900000);

  // Populate modal
  $('modalDetails').innerHTML = `
    <div class="modal-detail-row"><span>Booking ID</span><strong>${bookingId}</strong></div>
    <div class="modal-detail-row"><span>Name</span><strong>${$('fname').value.trim()}</strong></div>
    <div class="modal-detail-row"><span>Email</span><strong>${$('femail').value.trim()}</strong></div>
    <div class="modal-detail-row"><span>Room / Event</span><strong>${room.title}</strong></div>
    <div class="modal-detail-row"><span>Check-In</span><strong>${formatDate(state.checkIn)}</strong></div>
    <div class="modal-detail-row"><span>Check-Out</span><strong>${state.checkOut ? formatDate(state.checkOut) : formatDate(state.checkIn)}</strong></div>
    <div class="modal-detail-row"><span>Guests</span><strong>${$('fguests').value}</strong></div>
    <div class="modal-detail-row"><span>Amount Paid</span><strong>₹${total.toLocaleString()}</strong></div>
    <div class="modal-detail-row"><span>Status</span><strong style="color:var(--accent)">✓ Confirmed</strong></div>
  `;

  // Store receipt data for download
  $('downloadReceiptBtn').onclick = () => downloadReceipt({ bookingId, room, nights, total, base, tax, service, discount });

  $('confirmModal').classList.add('active');
  showToast('Booking confirmed! 🎉', 'success');

  // Reset form after delay
  setTimeout(resetForm, 400);
});

function resetForm() {
  $('bookingForm').reset();
  state.checkIn = null; state.checkOut = null;
  state.selectedRoomId = null; state.promoDiscount = 0;
  $('fcheckin').value = ''; $('fcheckout').value = '';
  $('promoMsg').textContent = '';
  $$('.input-wrap').forEach(w => w.classList.remove('error', 'success'));
  $$('.error-msg').forEach(e => e.textContent = '');
  renderCalendar();
  populateRoomSelect();
  updateSummary();
}

$('closeModalBtn').addEventListener('click', () => $('confirmModal').classList.remove('active'));
$('confirmModal').addEventListener('click', e => { if (e.target === $('confirmModal')) $('confirmModal').classList.remove('active'); });

/* ===================================================
   DOWNLOAD RECEIPT
=================================================== */
function downloadReceipt(data) {
  const { bookingId, room, nights, total, base, tax, service, discount } = data;
  const name = document.querySelector('#fname')?.value || 'Guest';
  const email = document.querySelector('#femail')?.value || '';
  const content = `
StayEase – Booking Receipt
===========================
Booking ID    : ${bookingId}
Date Issued   : ${new Date().toLocaleString('en-IN')}

Guest Name    : ${name}
Email         : ${email}
Room / Event  : ${room.title}
Check-In      : ${state.checkIn ? formatDate(state.checkIn) : '—'}
Check-Out     : ${state.checkOut ? formatDate(state.checkOut) : '—'}
Nights / Days : ${nights}

---  PRICING BREAKDOWN  ---
Base Price    : ₹${base.toLocaleString()}
Taxes (18%)   : ₹${tax.toLocaleString()}
Service Fee   : ₹${service.toLocaleString()}
${discount ? `Discount      : -₹${discount.toLocaleString()}` : ''}
---------------------------
Grand Total   : ₹${total.toLocaleString()}

Payment Status: CONFIRMED ✓

Thank you for choosing StayEase!
www.stayease.com | hello@stayease.com
  `.trim();

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `StayEase_Receipt_${bookingId}.txt`;
  a.click(); URL.revokeObjectURL(url);
  showToast('Receipt downloaded!', 'success');
}

/* ===================================================
   WISHLIST
=================================================== */
function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) {
    state.wishlist.push(id);
    showToast('Added to wishlist ❤️', 'success');
  } else {
    state.wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'info');
  }
  localStorage.setItem('stayease_wishlist', JSON.stringify(state.wishlist));
  updateWishlistBadge();
  renderRooms();
}

function updateWishlistBadge() {
  $('wishlistBadge').textContent = state.wishlist.length;
}

$('wishlistBtn').addEventListener('click', () => {
  renderWishlistModal();
  $('wishlistModal').classList.add('active');
});
$('closeWishlistBtn').addEventListener('click', () => $('wishlistModal').classList.remove('active'));
$('wishlistModal').addEventListener('click', e => { if (e.target === $('wishlistModal')) $('wishlistModal').classList.remove('active'); });

function renderWishlistModal() {
  const container = $('wishlistItems');
  if (!state.wishlist.length) {
    container.innerHTML = '<div class="wishlist-empty"><i class="fa fa-heart-crack" style="font-size:2rem;margin-bottom:10px;display:block"></i>Your wishlist is empty.</div>';
    return;
  }
  container.innerHTML = state.wishlist.map(id => {
    const r = ROOMS_DATA.find(x => x.id === id);
    if (!r) return '';
    return `
      <div class="wishlist-item">
        <img src="${r.image}" alt="${r.title}" />
        <div class="wishlist-item-info">
          <h5>${r.title}</h5>
          <span>₹${r.price.toLocaleString()}/night</span>
        </div>
        <button class="wishlist-remove" data-wid="${r.id}"><i class="fa fa-trash"></i></button>
      </div>
    `;
  }).join('');

  $$('.wishlist-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleWishlist(+btn.dataset.wid);
      renderWishlistModal();
    });
  });
}

/* ===================================================
   TESTIMONIALS
=================================================== */
function renderTestimonials() {
  const slider = $('testimonialsSlider');
  slider.innerHTML = TESTIMONIALS_DATA.map((t, i) => `
    <div class="testimonial-card">
      <div class="t-quote">"</div>
      <p class="t-text">${t.text}</p>
      <div class="t-author">
        <div class="t-avatar">${t.name[0]}</div>
        <div><div class="t-name">${t.name}</div><div class="t-role">${t.role}</div></div>
        <div class="t-stars">${generateStars(t.rating)}</div>
      </div>
    </div>
  `).join('');

  // Dots
  const dots = $('sliderDots');
  const pages = Math.ceil(TESTIMONIALS_DATA.length / 3);
  dots.innerHTML = Array.from({ length: pages }, (_, i) => `<div class="slider-dot ${i === 0 ? 'active' : ''}" data-page="${i}"></div>`).join('');
}

/* ===================================================
   FAQ ACCORDION
=================================================== */
function renderFAQ() {
  $('faqList').innerHTML = FAQ_DATA.map((item, i) => `
    <div class="faq-item">
      <div class="faq-q" data-idx="${i}">
        <span>${item.q}</span>
        <i class="fa fa-plus"></i>
      </div>
      <div class="faq-a"><div class="faq-a-inner">${item.a}</div></div>
    </div>
  `).join('');

  $$('.faq-q').forEach(q => {
    q.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      $$('.faq-item').forEach(f => f.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ===================================================
   NEWSLETTER
=================================================== */
$('newsletterBtn').addEventListener('click', () => {
  const email = $('newsletterEmail').value.trim();
  if (!validateEmail(email)) { showToast('Enter a valid email address.', 'error'); return; }
  $('newsletterEmail').value = '';
  showToast('🎉 Subscribed! Check your inbox for exclusive deals.', 'success');
});

/* ===================================================
   HERO CALENDAR INPUTS
=================================================== */
// Open booking section with calendar focus on hero input clicks
['heroCheckin', 'heroCheckout'].forEach(id => {
  $(id).addEventListener('click', () => {
    document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
  });
});

/* ===================================================
   INIT
=================================================== */
(function init() {
  buildCalendarSelects();
  renderCalendar();
  renderRooms();
  renderTestimonials();
  renderFAQ();
  populateRoomSelect();
  updateWishlistBadge();
  updateSummary();

  // Hero checkout hide for event tab default
  // defaults to hotel so both visible

  // Keyboard accessibility for modal close
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $('confirmModal').classList.remove('active');
      $('wishlistModal').classList.remove('active');
    }
  });

  console.log('%cStayEase Loaded ✅', 'color:#6c63ff;font-size:1.2rem;font-weight:bold;');
})();