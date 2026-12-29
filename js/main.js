/* ==========================================================================
   VELORA — Interactive Application Script
   Frontend-only luxury hospitality functionality
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.VELORA_DATA || { rooms: [], dining: [], experiences: [], testimonials: [], gallery: [] };

  // Determine relative asset prefix for root vs /html/ subpages
  const isSubPage = /\/html\//i.test(window.location.pathname) || document.body.dataset.pagePrefix === '../';
  const ASSET_PREFIX = isSubPage ? '../' : '';

  function resolvePath(path) {
    if (!path) return '';
    if (/^(https?:|data:|\/)/i.test(path)) return path;
    return ASSET_PREFIX + path;
  }

  function formatMoney(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getNights(checkInVal, checkOutVal) {
    if (!checkInVal || !checkOutVal) return 2;
    const d1 = new Date(checkInVal + 'T00:00:00');
    const d2 = new Date(checkOutVal + 'T00:00:00');
    const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }

  // Persistent search state in sessionStorage so dates carry across pages
  function loadStayState() {
    const today = new Date();
    const defaultIn = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);
    const defaultOut = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5);
    let saved = {};
    try {
      saved = JSON.parse(sessionStorage.getItem('velora_stay') || '{}');
    } catch (e) {
      saved = {};
    }
    return {
      checkIn: saved.checkIn || formatDateISO(defaultIn),
      checkOut: saved.checkOut || formatDateISO(defaultOut),
      adults: saved.adults || '2',
      children: saved.children || '0',
      roomId: saved.roomId || (DATA.rooms[0] ? DATA.rooms[0].id : '')
    };
  }

  function saveStayState(state) {
    try {
      sessionStorage.setItem('velora_stay', JSON.stringify(state));
    } catch (e) {
      // ignore storage errors
    }
  }

  function showToast(message) {
    let wrap = document.querySelector('.velora-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'velora-toast-wrap';
      wrap.innerHTML = `<div class="velora-toast" role="status" aria-live="polite"><i class="fa-solid fa-check text-gold-light"></i><span></span></div>`;
      document.body.appendChild(wrap);
    }
    const toast = wrap.querySelector('.velora-toast');
    toast.querySelector('span').textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__veloraToastTimer);
    window.__veloraToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3600);
  }

  // =========================================================================
  // Navbar scroll state & Back to Top
  // =========================================================================
  function initNavigation() {
    const navbar = document.querySelector('.velora-navbar');
    const backBtn = document.querySelector('.back-to-top');

    function handleScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (navbar) {
        navbar.classList.toggle('scrolled', y > 48);
      }
      if (backBtn) {
        backBtn.classList.toggle('visible', y > 420);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Close mobile offcanvas when clicking an anchor link on the same page
    document.querySelectorAll('.velora-mobile-nav a').forEach(link => {
      link.addEventListener('click', () => {
        const offcanvasEl = document.getElementById('veloraMobileNav');
        if (offcanvasEl && window.bootstrap) {
          const instance = window.bootstrap.Offcanvas.getInstance(offcanvasEl);
          if (instance) instance.hide();
        }
      });
    });
  }

  // =========================================================================
  // Dynamic Room Cards Renderer
  // =========================================================================
  function buildRoomCardHTML(room, delayIndex) {
    const tags = room.tags
      .slice(0, 3)
      .map(t => `<span class="room-amenity-tag">${t}</span>`)
      .join('');

    return `
      <div class="col-md-6 col-lg-4 room-col-item" data-category="${room.category}" data-aos="fade-up" data-aos-delay="${(delayIndex % 3) * 90}">
        <article class="room-card">
          <div class="room-card-media">
            <img src="${resolvePath(room.image)}" alt="${room.name} at VELORA Resort" loading="lazy">
            <span class="room-category-badge">${room.category}</span>
            <div class="room-price-pill">
              <strong>${formatMoney(room.price)}</strong> <span>/ night</span>
            </div>
          </div>
          <div class="room-card-body">
            <h3 class="room-card-title">${room.name}</h3>
            <div class="room-specs">
              <span><i class="fa-solid fa-maximize"></i> ${room.size}</span>
              <span><i class="fa-solid fa-user-group"></i> ${room.guests}</span>
              <span><i class="fa-solid fa-bed"></i> ${room.bed}</span>
            </div>
            <p class="room-card-desc">${room.shortDesc}</p>
            <div class="room-amenity-tags">${tags}</div>
            <div class="room-card-actions">
              <button type="button" class="link-editorial bg-transparent border-0 p-0 pb-1" data-action="view-room" data-room-id="${room.id}">
                View Details <i class="fa-solid fa-arrow-right"></i>
              </button>
              <button type="button" class="btn-luxury btn-luxury-forest py-2 px-3" style="font-size:0.68rem;" data-action="book-room" data-room-id="${room.id}">
                Book Now
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function initRoomsSection() {
    const grid = document.getElementById('roomsGrid');
    if (!grid) return;

    const limit = parseInt(grid.dataset.limit || '0', 10);
    const items = limit > 0 ? DATA.rooms.slice(0, limit) : DATA.rooms;
    grid.innerHTML = items.map((room, i) => buildRoomCardHTML(room, i)).join('');

    // Filtering
    const filterButtons = document.querySelectorAll('[data-room-filter]');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.roomFilter;
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        grid.querySelectorAll('.room-col-item').forEach(col => {
          const match = target === 'All' || col.dataset.category === target;
          col.classList.toggle('is-hidden', !match);
        });

        const countEl = document.getElementById('roomsCount');
        if (countEl) {
          const visible = grid.querySelectorAll('.room-col-item:not(.is-hidden)').length;
          countEl.textContent = `${visible} Sanctuar${visible === 1 ? 'y' : 'ies'} Available`;
        }
      });
    });

    // Respect URL query ?category=
    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get('category');
    if (urlCat) {
      const btn = document.querySelector(`[data-room-filter="${urlCat}"]`);
      if (btn) btn.click();
    }
  }

  // =========================================================================
  // Gallery Grid & Lightbox
  // =========================================================================
  function initGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    const filterBtns = document.querySelectorAll('[data-gallery-filter]');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.galleryFilter;
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        grid.querySelectorAll('.gallery-col-item').forEach(col => {
          const match = cat === 'All' || col.dataset.category === cat;
          col.classList.toggle('is-hidden', !match);
        });
      });
    });

    // Render dynamically only if container asks for JS render
    if (grid.dataset.render === 'all') {
      grid.innerHTML = DATA.gallery.map((item, idx) => `
        <div class="col-sm-6 col-lg-4 gallery-col-item" data-category="${item.category}" data-aos="fade-up" data-aos-delay="${(idx % 3) * 80}">
          <a href="#" class="gallery-item" data-lightbox-src="${resolvePath(item.src)}" data-lightbox-title="${item.title}" data-lightbox-cat="${item.category}">
            <img src="${resolvePath(item.src)}" alt="${item.title} — VELORA Resort" loading="lazy">
            <div class="gallery-overlay">
              <span class="gallery-zoom-icon"><i class="fa-solid fa-expand"></i></span>
              <span class="gallery-overlay-kicker">${item.category}</span>
              <h3 class="gallery-overlay-title">${item.title}</h3>
            </div>
          </a>
        </div>
      `).join('');
    }
  }

  function openLightbox(src, title, category) {
    ensureLightboxModal();
    const modalEl = document.getElementById('veloraLightboxModal');
    modalEl.querySelector('.lightbox-img').src = src;
    modalEl.querySelector('.lightbox-img').alt = title || 'VELORA Gallery Photograph';
    modalEl.querySelector('#lightboxTitle').textContent = title || 'VELORA Sanctuary';
    modalEl.querySelector('#lightboxCat').textContent = category || 'Gallery';
    window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function ensureLightboxModal() {
    if (document.getElementById('veloraLightboxModal')) return;
    const html = `
      <div class="modal fade modal-lightbox" id="veloraLightboxModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-xl">
          <div class="modal-content">
            <div class="modal-header border-0 pb-2">
              <div>
                <span id="lightboxCat" class="d-block text-uppercase" style="font-size:0.68rem;letter-spacing:0.22em;color:var(--gold-300);"></span>
                <h5 id="lightboxTitle" class="font-display text-white mb-0"></h5>
              </div>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body text-center pt-1 pb-4">
              <img src="" alt="" class="lightbox-img">
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  // =========================================================================
  // Reservation Search Bar
  // =========================================================================
  function initReservationSearch() {
    const form = document.getElementById('reservationSearchForm');
    if (!form) return;

    const state = loadStayState();
    const checkInInput = form.querySelector('[name="checkIn"]');
    const checkOutInput = form.querySelector('[name="checkOut"]');
    const adultsInput = form.querySelector('[name="adults"]');
    const childrenInput = form.querySelector('[name="children"]');
    const roomSelect = form.querySelector('[name="roomId"]');
    const nightsSummary = document.getElementById('resNightsSummary');

    const todayStr = formatDateISO(new Date());
    if (checkInInput) {
      checkInInput.min = todayStr;
      checkInInput.value = state.checkIn >= todayStr ? state.checkIn : todayStr;
    }
    if (checkOutInput) {
      const nextDay = new Date((checkInInput ? checkInInput.value : todayStr) + 'T00:00:00');
      nextDay.setDate(nextDay.getDate() + 1);
      checkOutInput.min = formatDateISO(nextDay);
      checkOutInput.value = state.checkOut > checkInInput.value ? state.checkOut : formatDateISO(nextDay);
    }
    if (adultsInput) adultsInput.value = state.adults;
    if (childrenInput) childrenInput.value = state.children;
    if (roomSelect) {
      roomSelect.innerHTML = DATA.rooms
        .map(r => `<option value="${r.id}">${r.name} (${formatMoney(r.price)}/nt)</option>`)
        .join('');
      if (state.roomId) roomSelect.value = state.roomId;
    }

    function updateSummary() {
      const nights = getNights(checkInInput.value, checkOutInput.value);
      const selectedRoom = DATA.rooms.find(r => r.id === roomSelect.value) || DATA.rooms[0];
      const est = selectedRoom ? selectedRoom.price * nights : 0;
      if (nightsSummary && selectedRoom) {
        nightsSummary.innerHTML = `<span><i class="fa-regular fa-moon text-gold me-2"></i><strong>${nights} Night${nights === 1 ? '' : 's'}</strong> · Estimated stay in <strong>${selectedRoom.name}</strong></span><span class="font-display text-forest" style="font-size:1.08rem;"><strong>${formatMoney(est)}</strong> <small class="text-muted-soft" style="font-family:var(--font-body);font-size:0.74rem;">excl. taxes</small></span>`;
      }
      saveStayState({
        checkIn: checkInInput.value,
        checkOut: checkOutInput.value,
        adults: adultsInput.value,
        children: childrenInput.value,
        roomId: roomSelect.value
      });
    }

    if (checkInInput) {
      checkInInput.addEventListener('change', () => {
        const minOut = new Date(checkInInput.value + 'T00:00:00');
        minOut.setDate(minOut.getDate() + 1);
        const minOutStr = formatDateISO(minOut);
        checkOutInput.min = minOutStr;
        if (checkOutInput.value <= checkInInput.value) {
          checkOutInput.value = minOutStr;
        }
        updateSummary();
      });
    }

    [checkOutInput, adultsInput, childrenInput, roomSelect].forEach(el => {
      if (el) el.addEventListener('change', updateSummary);
    });

    updateSummary();

    form.addEventListener('submit', e => {
      e.preventDefault();
      updateSummary();
      openBookingModal(roomSelect.value);
    });
  }

  // =========================================================================
  // Room Details Modal (with Swiper Carousel)
  // =========================================================================
  let roomModalSwiper = null;

  function ensureRoomDetailsModal() {
    if (document.getElementById('veloraRoomModal')) return;
    const html = `
      <div class="modal fade modal-luxury" id="veloraRoomModal" tabindex="-1" aria-labelledby="roomModalTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <div>
                <span id="roomModalCategory" class="eyebrow mb-1" style="font-size:0.65rem;"></span>
                <h5 class="modal-title" id="roomModalTitle">Room Details</h5>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="swiper room-detail-swiper mb-4">
                <div class="swiper-wrapper" id="roomModalSlides"></div>
                <div class="swiper-pagination mt-2"></div>
              </div>
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-3 border-bottom">
                <div class="room-specs border-0 p-0 m-0" id="roomModalSpecs"></div>
                <div class="font-display text-forest" style="font-size:1.5rem;">
                  <span id="roomModalRate"></span> <small class="text-muted-soft" style="font-family:var(--font-body);font-size:0.75rem;">/ night</small>
                </div>
              </div>
              <p id="roomModalDesc" class="mb-4" style="font-size:0.98rem;line-height:1.78;"></p>
              <h6 class="text-uppercase mb-3" style="font-family:var(--font-body);font-size:0.72rem;font-weight:700;letter-spacing:0.2em;color:var(--gold-600);">Signature Amenities & Privileges</h6>
              <ul class="amenity-list-grid mb-4" id="roomModalAmenities"></ul>
              <div class="price-estimate-box">
                <div>
                  <div class="text-uppercase" style="font-size:0.66rem;letter-spacing:0.2em;color:var(--gold-300);">Estimated Stay Total</div>
                  <div class="small" style="color:rgba(255,255,255,0.75);" id="roomModalStayInfo"></div>
                </div>
                <div class="d-flex align-items-center gap-3">
                  <div class="total-value" id="roomModalTotal"></div>
                  <button type="button" class="btn-luxury btn-luxury-gold py-2 px-4" id="roomModalBookBtn">Reserve Suite</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  function openRoomDetailsModal(roomId) {
    const room = DATA.rooms.find(r => r.id === roomId);
    if (!room) return;
    ensureRoomDetailsModal();

    const state = loadStayState();
    const nights = getNights(state.checkIn, state.checkOut);
    const modalEl = document.getElementById('veloraRoomModal');

    modalEl.querySelector('#roomModalCategory').textContent = `${room.category} · ${room.view}`;
    modalEl.querySelector('#roomModalTitle').textContent = room.name;
    modalEl.querySelector('#roomModalRate').textContent = formatMoney(room.price);
    modalEl.querySelector('#roomModalDesc').textContent = room.fullDesc;

    modalEl.querySelector('#roomModalSpecs').innerHTML = `
      <span><i class="fa-solid fa-maximize"></i> ${room.size}</span>
      <span><i class="fa-solid fa-user-group"></i> ${room.guests}</span>
      <span><i class="fa-solid fa-bed"></i> ${room.bed}</span>
    `;

    modalEl.querySelector('#roomModalAmenities').innerHTML = room.amenities
      .map(a => `<li><i class="fa-solid fa-diamond"></i><span>${a}</span></li>`)
      .join('');

    modalEl.querySelector('#roomModalStayInfo').textContent = `${nights} night${nights === 1 ? '' : 's'} (${state.checkIn} to ${state.checkOut}) · ${state.adults} Adults`;
    modalEl.querySelector('#roomModalTotal').textContent = formatMoney(room.price * nights);

    const slidesWrap = modalEl.querySelector('#roomModalSlides');
    slidesWrap.innerHTML = room.gallery
      .map(img => `<div class="swiper-slide"><img src="${resolvePath(img)}" alt="${room.name}" class="room-modal-img"></div>`)
      .join('');

    const bookBtn = modalEl.querySelector('#roomModalBookBtn');
    bookBtn.onclick = () => {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
      setTimeout(() => openBookingModal(room.id), 220);
    };

    const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();

    modalEl.addEventListener('shown.bs.modal', function onShown() {
      if (roomModalSwiper) {
        roomModalSwiper.destroy(true, true);
      }
      if (window.Swiper) {
        roomModalSwiper = new window.Swiper(modalEl.querySelector('.room-detail-swiper'), {
          loop: true,
          spaceBetween: 12,
          pagination: {
            el: modalEl.querySelector('.swiper-pagination'),
            clickable: true
          }
        });
      }
      modalEl.removeEventListener('shown.bs.modal', onShown);
    });
  }

  // =========================================================================
  // Global Booking Enquiry Modal (with full validation)
  // =========================================================================
  function ensureBookingModal() {
    if (document.getElementById('veloraBookingModal')) return;
    const roomOptions = DATA.rooms
      .map(r => `<option value="${r.id}">${r.name} — ${formatMoney(r.price)}/night</option>`)
      .join('');

    const html = `
      <div class="modal fade modal-luxury" id="veloraBookingModal" tabindex="-1" aria-labelledby="bookingModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <div>
                <span class="eyebrow mb-1" style="font-size:0.65rem;">Reservations Desk</span>
                <h5 class="modal-title" id="bookingModalLabel">Reserve Your Sanctuary</h5>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form id="globalBookingForm" class="form-luxury needs-validation" novalidate>
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="form-label" for="bkName">Full Name *</label>
                    <input type="text" class="form-control" id="bkName" name="fullName" placeholder="e.g. Elena Vance" required minlength="2">
                    <div class="invalid-feedback">Please enter your full name.</div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="bkEmail">Email Address *</label>
                    <input type="email" class="form-control" id="bkEmail" name="email" placeholder="elena@example.com" required>
                    <div class="invalid-feedback">Please enter a valid email address.</div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="bkPhone">Phone / WhatsApp *</label>
                    <input type="tel" class="form-control" id="bkPhone" name="phone" placeholder="+1 555 019 4820" required pattern="^[+0-9\\s()\\-]{7,20}$">
                    <div class="invalid-feedback">Please enter a valid contact number.</div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="bkRoom">Accommodation *</label>
                    <select class="form-select" id="bkRoom" name="roomId" required>${roomOptions}</select>
                    <div class="invalid-feedback">Please select a suite or villa.</div>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label" for="bkCheckIn">Check-In *</label>
                    <input type="date" class="form-control" id="bkCheckIn" name="checkIn" required>
                    <div class="invalid-feedback">Select check-in date.</div>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label" for="bkCheckOut">Check-Out *</label>
                    <input type="date" class="form-control" id="bkCheckOut" name="checkOut" required>
                    <div class="invalid-feedback">Check-out must follow check-in.</div>
                  </div>
                  <div class="col-md-2 col-6">
                    <label class="form-label" for="bkAdults">Adults</label>
                    <select class="form-select" id="bkAdults" name="adults">
                      <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option>
                    </select>
                  </div>
                  <div class="col-md-2 col-6">
                    <label class="form-label" for="bkChildren">Children</label>
                    <select class="form-select" id="bkChildren" name="children">
                      <option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3</option>
                    </select>
                  </div>
                  <div class="col-12">
                    <label class="form-label" for="bkRequests">Bespoke Requests & Preferences</label>
                    <textarea class="form-control" id="bkRequests" name="requests" rows="2" placeholder="Private airport transfer, honeymoon setup, dietary notes, spa appointment..."></textarea>
                  </div>
                </div>

                <div class="price-estimate-box mt-4">
                  <div>
                    <div class="text-uppercase" style="font-size:0.65rem;letter-spacing:0.2em;color:var(--gold-300);">Estimated Stay Summary</div>
                    <div class="small" style="color:rgba(255,255,255,0.78);" id="bkSummaryText">Calculating...</div>
                  </div>
                  <div class="total-value" id="bkTotalEstimate">₹0</div>
                </div>

                <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
                  <small class="text-muted-soft"><i class="fa-solid fa-lock text-gold me-1"></i> Instant concierge enquiry · No card charged today</small>
                  <button type="submit" class="btn-luxury btn-luxury-forest">Confirm Booking Enquiry</button>
                </div>
              </form>

              <div id="globalBookingSuccess" class="text-center py-4 d-none">
                <div class="mx-auto mb-3 d-flex align-items-center justify-content-center" style="width:68px;height:68px;border:1px solid var(--gold-500);border-radius:50%;color:var(--gold-600);font-size:1.75rem;">
                  <i class="fa-solid fa-check"></i>
                </div>
                <span class="eyebrow eyebrow-center">Enquiry Received</span>
                <h4 class="font-display mb-2">Thank You for Choosing VELORA</h4>
                <p class="text-muted-soft mx-auto mb-3" style="max-width:480px;" id="bkSuccessDetails"></p>
                <div class="d-inline-block px-4 py-2 mb-4" style="background:var(--ivory-100);border:1px solid var(--gold-border);font-size:0.82rem;letter-spacing:0.14em;text-transform:uppercase;">
                  Reference: <strong class="text-forest" id="bkRefNumber">VLR-00000</strong>
                </div>
                <div>
                  <button type="button" class="btn-luxury btn-luxury-outline-dark" data-bs-dismiss="modal">Return to Sanctuary</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    const form = document.getElementById('globalBookingForm');
    const inEl = document.getElementById('bkCheckIn');
    const outEl = document.getElementById('bkCheckOut');
    const roomEl = document.getElementById('bkRoom');
    const adultsEl = document.getElementById('bkAdults');
    const childrenEl = document.getElementById('bkChildren');

    function updateModalEstimate() {
      const nights = getNights(inEl.value, outEl.value);
      const room = DATA.rooms.find(r => r.id === roomEl.value) || DATA.rooms[0];
      const total = room.price * nights;
      document.getElementById('bkSummaryText').textContent = `${nights} night${nights === 1 ? '' : 's'} · ${adultsEl.value} adult${adultsEl.value === '1' ? '' : 's'}${childrenEl.value > 0 ? ', ' + childrenEl.value + ' child' : ''} · ${room.name}`;
      document.getElementById('bkTotalEstimate').textContent = formatMoney(total);
    }

    inEl.addEventListener('change', () => {
      const minOut = new Date(inEl.value + 'T00:00:00');
      minOut.setDate(minOut.getDate() + 1);
      outEl.min = formatDateISO(minOut);
      if (outEl.value <= inEl.value) outEl.value = formatDateISO(minOut);
      updateModalEstimate();
    });

    [outEl, roomEl, adultsEl, childrenEl].forEach(el => el.addEventListener('change', updateModalEstimate));

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (outEl.value <= inEl.value) {
        outEl.setCustomValidity('Check-out date must be after check-in date.');
      } else {
        outEl.setCustomValidity('');
      }

      if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        return;
      }

      const room = DATA.rooms.find(r => r.id === roomEl.value) || DATA.rooms[0];
      const nights = getNights(inEl.value, outEl.value);
      const ref = 'VLR-' + Math.floor(10000 + Math.random() * 89999);
      const guestName = document.getElementById('bkName').value.trim();

      saveStayState({
        checkIn: inEl.value,
        checkOut: outEl.value,
        adults: adultsEl.value,
        children: childrenEl.value,
        roomId: roomEl.value
      });

      document.getElementById('bkRefNumber').textContent = ref;
      document.getElementById('bkSuccessDetails').textContent = `Dear ${guestName}, our dedicated reservations concierge has recorded your ${nights}-night enquiry for the ${room.name} (${inEl.value} to ${outEl.value}). We will respond with personalised confirmation details shortly.`;
      form.classList.add('d-none');
      document.getElementById('globalBookingSuccess').classList.remove('d-none');
      showToast(`Enquiry ${ref} received. We look forward to welcoming you.`);
    });
  }

  function openBookingModal(preferredRoomId) {
    ensureBookingModal();
    const state = loadStayState();
    const form = document.getElementById('globalBookingForm');
    const success = document.getElementById('globalBookingSuccess');
    form.classList.remove('d-none', 'was-validated');
    success.classList.add('d-none');

    const todayStr = formatDateISO(new Date());
    const inEl = document.getElementById('bkCheckIn');
    const outEl = document.getElementById('bkCheckOut');
    inEl.min = todayStr;
    inEl.value = state.checkIn >= todayStr ? state.checkIn : todayStr;
    const minOut = new Date(inEl.value + 'T00:00:00');
    minOut.setDate(minOut.getDate() + 1);
    outEl.min = formatDateISO(minOut);
    outEl.value = state.checkOut > inEl.value ? state.checkOut : formatDateISO(minOut);

    document.getElementById('bkAdults').value = state.adults;
    document.getElementById('bkChildren').value = state.children;
    document.getElementById('bkRoom').value = preferredRoomId || state.roomId || (DATA.rooms[0] && DATA.rooms[0].id);
    document.getElementById('bkRoom').dispatchEvent(new Event('change'));

    window.bootstrap.Modal.getOrCreateInstance(document.getElementById('veloraBookingModal')).show();
  }

  // =========================================================================
  // Global Click Delegation
  // =========================================================================
  function initDelegatedActions() {
    document.addEventListener('click', e => {
      const viewRoomBtn = e.target.closest('[data-action="view-room"]');
      if (viewRoomBtn) {
        e.preventDefault();
        openRoomDetailsModal(viewRoomBtn.dataset.roomId);
        return;
      }

      const bookBtn = e.target.closest('[data-action="book-room"], [data-open-booking]');
      if (bookBtn) {
        e.preventDefault();
        openBookingModal(bookBtn.dataset.roomId || '');
        return;
      }

      const lightboxTrigger = e.target.closest('[data-lightbox-src]');
      if (lightboxTrigger) {
        e.preventDefault();
        openLightbox(
          lightboxTrigger.dataset.lightboxSrc,
          lightboxTrigger.dataset.lightboxTitle,
          lightboxTrigger.dataset.lightboxCat
        );
      }
    });
  }

  // =========================================================================
  // Contact / Enquiry Page Form Validation
  // =========================================================================
  function initContactForm() {
    const form = document.getElementById('contactEnquiryForm');
    if (!form) return;

    const alertBox = document.getElementById('contactFormSuccess');
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        return;
      }
      const name = form.querySelector('[name="name"]').value.trim();
      const ref = 'INQ-' + Math.floor(10000 + Math.random() * 89999);
      if (alertBox) {
        alertBox.classList.remove('d-none');
        alertBox.innerHTML = `<i class="fa-solid fa-circle-check text-gold me-2"></i> Thank you, <strong>${name}</strong>. Your message has been received by our concierge desk (Ref: <strong>${ref}</strong>). We typically reply within two hours.`;
      }
      form.reset();
      form.classList.remove('was-validated');
      showToast(`Message sent successfully (${ref}).`);
    });
  }

  // =========================================================================
  // Newsletter Signup Validation
  // =========================================================================
  function initNewsletterForms() {
    document.querySelectorAll('.js-newsletter-form').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input || !input.checkValidity()) {
          showToast('Please enter a valid email address.');
          if (input) input.focus();
          return;
        }
        input.value = '';
        showToast('Welcome to the VELORA private journal.');
      });
    });
  }

  // =========================================================================
  // Swiper Carousels & AOS Init
  // =========================================================================
  function initCarouselsAndAnimations() {
    if (window.Swiper && document.querySelector('.testimonials-swiper')) {
      new window.Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: {
          delay: 6200,
          disableOnInteraction: false
        },
        pagination: {
          el: '.testimonials-pagination',
          clickable: true
        },
        navigation: {
          prevEl: '.testimonials-prev',
          nextEl: '.testimonials-next'
        },
        breakpoints: {
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 }
        }
      });
    }

    if (window.Swiper && document.querySelector('.featured-gallery-swiper')) {
      new window.Swiper('.featured-gallery-swiper', {
        slidesPerView: 1.15,
        spaceBetween: 16,
        centeredSlides: false,
        loop: true,
        autoplay: { delay: 4800, disableOnInteraction: false },
        breakpoints: {
          768: { slidesPerView: 2.2, spaceBetween: 20 },
          1200: { slidesPerView: 3.1, spaceBetween: 24 }
        }
      });
    }

    if (window.AOS) {
      window.AOS.init({
        duration: 820,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60
      });
    }
  }

  // Expose minimal API for inline triggers if ever needed
  window.VELORA = {
    openBookingModal,
    openRoomDetailsModal,
    showToast
  };

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initRoomsSection();
    initGallery();
    initReservationSearch();
    initDelegatedActions();
    initContactForm();
    initNewsletterForms();
    initCarouselsAndAnimations();
  });
})();
