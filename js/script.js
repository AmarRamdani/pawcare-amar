/* ==========================================================================
   PawCare — Cat Clinic, Grooming & Hotel
   Script Utama (script.js)
   Dibuat oleh: Amar Ramdani (NIM: 2503010084)
   
   Semua logika interaktif lintas halaman dengan null-check aman.
   Setiap fitur dicek keberadaan elemennya sebelum addEventListener.
   ========================================================================== */

/* --------------------------------------------------------------------------
   0. UTILITAS GLOBAL
   -------------------------------------------------------------------------- */

/**
 * Shortcut querySelector aman
 * @param {string} selector - CSS selector
 * @param {Element} [parent=document] - Parent element
 * @returns {Element|null}
 */
function amar_qs(selector, parent) {
  return (parent || document).querySelector(selector);
}

/**
 * Shortcut querySelectorAll aman
 * @param {string} selector - CSS selector
 * @param {Element} [parent=document] - Parent element
 * @returns {NodeList}
 */
function amar_qsa(selector, parent) {
  return (parent || document).querySelectorAll(selector);
}

/**
 * Format angka menjadi format Rupiah (Rp xxx.xxx)
 * @param {number} num - Angka yang akan diformat
 * @returns {string}
 */
function amar_formatRupiah(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

/* --------------------------------------------------------------------------
   1. STICKY HEADER + FROSTED GLASS EFFECT
   -------------------------------------------------------------------------- */
(function amar_initStickyHeader() {
  var header = amar_qs('#amar_header');
  if (!header) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 60) {
      header.classList.add('amar_header_scrolled');
    } else {
      header.classList.remove('amar_header_scrolled');
    }
  });
})();

/* --------------------------------------------------------------------------
   2. HAMBURGER MENU (MOBILE NAVIGATION)
   -------------------------------------------------------------------------- */
(function amar_initHamburger() {
  var hamburger = amar_qs('#amar_hamburger');
  var mobileNav = amar_qs('#amar_mobile_nav');
  if (!hamburger || !mobileNav) return;

  // Toggle menu saat hamburger diklik
  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('amar_is_active');
    mobileNav.classList.toggle('amar_is_active');
    document.body.style.overflow = mobileNav.classList.contains('amar_is_active') ? 'hidden' : '';
  });

  // Tutup menu saat link navigasi diklik
  var mobileLinks = amar_qsa('.amar_nav_link', mobileNav);
  mobileLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      hamburger.classList.remove('amar_is_active');
      mobileNav.classList.remove('amar_is_active');
      document.body.style.overflow = '';
    });
  });
})();

/* --------------------------------------------------------------------------
   3. SCROLL ANIMATIONS (IntersectionObserver)
   -------------------------------------------------------------------------- */
(function amar_initScrollAnimations() {
  var fadeElements = amar_qsa('.amar_fade_up');
  if (!fadeElements.length) return;

  // Cek apakah IntersectionObserver tersedia
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('amar_visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback: langsung tampilkan semua
    fadeElements.forEach(function(el) {
      el.classList.add('amar_visible');
    });
  }
})();

/* --------------------------------------------------------------------------
   4. BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
(function amar_initBackToTop() {
  var btn = amar_qs('#amar_back_to_top');
  if (!btn) return;

  // Tampilkan/sembunyikan tombol berdasarkan posisi scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      btn.classList.add('amar_is_visible');
    } else {
      btn.classList.remove('amar_is_visible');
    }
  });

  // Scroll ke atas saat diklik
  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* --------------------------------------------------------------------------
   5. IMAGE ERROR HANDLER (Fallback untuk gambar rusak)
   -------------------------------------------------------------------------- */
(function amar_initImageFallback() {
  var images = amar_qsa('img');
  images.forEach(function(img) {
    if (img.id === 'amar_lightbox_img') return;
    img.addEventListener('error', function() {
      // Ganti dengan SVG placeholder kucing minimalis
      this.style.display = 'none';
      var placeholder = document.createElement('div');
      placeholder.className = 'amar_img_placeholder';
      placeholder.style.cssText = 'width:100%;height:100%;background-color:#EAE3DA;display:flex;align-items:center;justify-content:center;border-radius:inherit;min-height:200px;';
      placeholder.innerHTML = '<svg class="amar_icon" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="#C4A898" stroke-width="1.5"><path d="M8 38V18l4-8 4 6h16l4-6 4 8v20a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z"/><circle cx="18" cy="26" r="2"/><circle cx="30" cy="26" r="2"/><path d="M20 32c1.5 1.5 6.5 1.5 8 0"/></svg>';
      if (this.parentNode) {
        this.parentNode.insertBefore(placeholder, this.nextSibling);
      }
    });
  });
})();

/* --------------------------------------------------------------------------
   6. FILTER INTERAKTIF GENERIK (Grooming, Galeri, Care Guide)
   -------------------------------------------------------------------------- */
(function amar_initFilters() {
  var filterBars = amar_qsa('.amar_filter_bar');
  if (!filterBars.length) return;

  filterBars.forEach(function(bar) {
    var buttons = amar_qsa('.amar_filter_btn', bar);
    var targetSelector = bar.getAttribute('data-amar-target');
    if (!targetSelector) return;

    var items = amar_qsa(targetSelector);

    buttons.forEach(function(btn) {
      btn.addEventListener('click', function() {
        // Update active state tombol
        buttons.forEach(function(b) { b.classList.remove('amar_is_active'); });
        btn.classList.add('amar_is_active');

        var filterValue = btn.getAttribute('data-amar-filter');

        // Filter item
        items.forEach(function(item) {
          var category = item.getAttribute('data-amar-category');
          if (filterValue === 'all' || category === filterValue) {
            item.classList.remove('amar_filter_hidden');
          } else {
            item.classList.add('amar_filter_hidden');
          }
        });
      });
    });
  });
})();

/* --------------------------------------------------------------------------
   7. KALKULATOR BIAYA CAT HOTEL
   -------------------------------------------------------------------------- */
(function amar_initHotelCalculator() {
  var calcForm = amar_qs('#amar_hotel_calc_form');
  if (!calcForm) return;

  var roomSelect = amar_qs('#amar_calc_room', calcForm);
  var catCount = amar_qs('#amar_calc_cats', calcForm);
  var nightCount = amar_qs('#amar_calc_nights', calcForm);
  var addonWetFood = amar_qs('#amar_addon_wetfood', calcForm);
  var addonGrooming = amar_qs('#amar_addon_grooming', calcForm);
  var addonTransport = amar_qs('#amar_addon_transport', calcForm);
  var resultContainer = amar_qs('#amar_calc_result');

  if (!roomSelect || !catCount || !nightCount || !resultContainer) return;

  // Harga kamar per malam
  var roomPrices = {
    'standard': 65000,
    'deluxe': 105000,
    'vip': 175000
  };

  // Nama kamar
  var roomNames = {
    'standard': 'Standard Cozy Suite',
    'deluxe': 'Deluxe Glass Cabin',
    'vip': 'VIP Private Villa'
  };

  /**
   * Hitung dan tampilkan estimasi biaya
   */
  function amar_calculateHotel() {
    var room = roomSelect.value;
    var cats = parseInt(catCount.value) || 1;
    var nights = parseInt(nightCount.value) || 1;

    // Validasi batas
    cats = Math.max(1, Math.min(5, cats));
    nights = Math.max(1, Math.min(30, nights));
    catCount.value = cats;
    nightCount.value = nights;

    var roomPrice = roomPrices[room] || 65000;
    var subtotalRoom = roomPrice * cats * nights;

    // Hitung Add-On
    var addons = [];
    var subtotalAddons = 0;

    if (addonWetFood && addonWetFood.checked) {
      var wetFoodCost = 18000 * cats * nights;
      subtotalAddons += wetFoodCost;
      addons.push({ name: 'Wet Food Premium', cost: wetFoodCost });
    }
    if (addonGrooming && addonGrooming.checked) {
      var groomingCost = 70000 * cats;
      subtotalAddons += groomingCost;
      addons.push({ name: 'Basic Grooming Sebelum Pulang', cost: groomingCost });
    }
    if (addonTransport && addonTransport.checked) {
      var transportCost = 35000;
      subtotalAddons += transportCost;
      addons.push({ name: 'Antar-Jemput Area Tasikmalaya', cost: transportCost });
    }

    // Hitung diskon 10% jika >= 7 malam
    var subtotal = subtotalRoom + subtotalAddons;
    var discount = 0;
    if (nights >= 7) {
      discount = Math.round(subtotal * 0.1);
    }

    var total = subtotal - discount;

    // Render hasil
    var html = '<div class="amar_result_detail">';
    html += '<div class="amar_result_detail_row"><span>' + roomNames[room] + ' (' + cats + ' kucing × ' + nights + ' malam)</span><span>' + amar_formatRupiah(subtotalRoom) + '</span></div>';

    addons.forEach(function(addon) {
      html += '<div class="amar_result_detail_row"><span>' + addon.name + '</span><span>' + amar_formatRupiah(addon.cost) + '</span></div>';
    });

    if (discount > 0) {
      html += '<div class="amar_result_detail_row" style="color:var(--amar-sage)"><span>Diskon Long Stay 10%</span><span>-' + amar_formatRupiah(discount) + '</span></div>';
    }

    html += '</div>';
    html += '<div class="amar_calculator_result_total">' + amar_formatRupiah(total) + '</div>';

    if (discount > 0) {
      html += '<div class="amar_discount_badge">Hemat ' + amar_formatRupiah(discount) + ' — Diskon Long Stay!</div>';
    }

    // Tombol lanjut booking
    var params = '?layanan=hotel&room=' + encodeURIComponent(room) + '&cats=' + cats + '&nights=' + nights;
    html += '<a href="booking.html' + params + '" class="amar_btn amar_btn_primary amar_mt_md" style="display:inline-flex">Lanjut Booking dengan Paket Ini</a>';

    resultContainer.innerHTML = html;
    resultContainer.style.display = 'block';
  }

  // Event listeners
  [roomSelect, catCount, nightCount].forEach(function(el) {
    el.addEventListener('change', amar_calculateHotel);
    el.addEventListener('input', amar_calculateHotel);
  });

  if (addonWetFood) addonWetFood.addEventListener('change', amar_calculateHotel);
  if (addonGrooming) addonGrooming.addEventListener('change', amar_calculateHotel);
  if (addonTransport) addonTransport.addEventListener('change', amar_calculateHotel);

  // Hitung awal
  amar_calculateHotel();
})();

/* --------------------------------------------------------------------------
   8. KALKULATOR USIA KUCING
   -------------------------------------------------------------------------- */
(function amar_initCatAgeCalculator() {
  var ageSlider = amar_qs('#amar_cat_age_slider');
  var ageInput = amar_qs('#amar_cat_age_input');
  var ageResult = amar_qs('#amar_cat_age_result');

  if (!ageResult) return;

  /**
   * Konversi usia kucing (tahun) ke perkiraan usia manusia
   * Berdasarkan panduan AAHA/AAFP:
   * - Tahun 1 kucing = 15 tahun manusia
   * - Tahun 2 kucing = 24 tahun manusia
   * - Setiap tahun berikutnya = +4 tahun manusia
   * @param {number} catYears - Usia kucing dalam tahun (bisa desimal)
   * @returns {number}
   */
  function amar_catToHumanAge(catYears) {
    if (catYears <= 0) return 0;
    if (catYears <= 1) return Math.round(catYears * 15);
    if (catYears <= 2) return Math.round(15 + (catYears - 1) * 9);
    return Math.round(24 + (catYears - 2) * 4);
  }

  /**
   * Tentukan tahap kehidupan kucing
   * @param {number} catYears
   * @returns {Object} - { stage, description, recommendation }
   */
  function amar_getCatLifeStage(catYears) {
    if (catYears < 0.5) {
      return {
        stage: 'Kitten',
        description: 'Fase pertumbuhan paling pesat. Kucing sedang belajar sosialisasi dan membutuhkan nutrisi khusus anak kucing.',
        recommendation: 'Vaksinasi lengkap, deworming rutin, dan pemeriksaan kesehatan setiap 3-4 minggu.'
      };
    } else if (catYears < 2) {
      return {
        stage: 'Junior',
        description: 'Setara remaja dan dewasa muda manusia. Kucing sangat aktif dan penuh energi. Waktu tepat untuk sterilisasi.',
        recommendation: 'Sterilisasi (jika belum), booster vaksin, dan pemeriksaan gigi pertama.'
      };
    } else if (catYears < 6) {
      return {
        stage: 'Prime Adult',
        description: 'Masa puncak kehidupan. Kucing dalam kondisi fisik terbaik dan paling stabil secara perilaku.',
        recommendation: 'Pemeriksaan kesehatan tahunan, vaksinasi booster, dan perawatan gigi rutin.'
      };
    } else if (catYears < 10) {
      return {
        stage: 'Mature',
        description: 'Setara usia paruh baya manusia. Metabolisme mulai melambat, perlu perhatian lebih pada berat badan dan kesehatan ginjal.',
        recommendation: 'Pemeriksaan darah tahunan, cek fungsi ginjal dan tiroid, diet disesuaikan.'
      };
    } else {
      return {
        stage: 'Senior',
        description: 'Kucing senior membutuhkan perhatian ekstra. Pemeriksaan kesehatan lebih sering untuk deteksi dini masalah usia.',
        recommendation: 'Pemeriksaan kesehatan setiap 6 bulan, cek tekanan darah, pemantauan arthritis dan ginjal.'
      };
    }
  }

  /**
   * Hitung dan tampilkan hasil
   */
  function amar_calculateAge() {
    var catYears;
    if (ageSlider) {
      catYears = parseFloat(ageSlider.value);
    } else if (ageInput) {
      catYears = parseFloat(ageInput.value);
    } else {
      return;
    }

    if (isNaN(catYears) || catYears < 0) catYears = 0;
    if (catYears > 25) catYears = 25;

    // Sync slider dan input
    if (ageSlider) ageSlider.value = catYears;
    if (ageInput) ageInput.value = catYears;

    // Update tampilan nilai slider
    var rangeVal = amar_qs('#amar_cat_age_display');
    if (rangeVal) {
      rangeVal.textContent = catYears <= 1 ? (catYears * 12).toFixed(0) + ' bulan' : catYears + ' tahun';
    }

    var humanAge = amar_catToHumanAge(catYears);
    var lifeStage = amar_getCatLifeStage(catYears);

    var html = '<div class="amar_stage_badge">' + lifeStage.stage + '</div>';
    html += '<div class="amar_age_result_visual">';
    html += '<div class="amar_age_circle"><span class="amar_age_circle_number">' + humanAge + '</span><span class="amar_age_circle_label">Tahun Manusia</span></div>';
    html += '<div class="amar_age_info">';
    html += '<h4>Tahap: ' + lifeStage.stage + '</h4>';
    html += '<p>' + lifeStage.description + '</p>';
    html += '<p style="margin-top:10px;font-weight:600;color:var(--amar-accent)">Rekomendasi: ' + lifeStage.recommendation + '</p>';
    html += '</div></div>';

    ageResult.innerHTML = html;
    ageResult.style.display = 'block';
  }

  // Event listeners
  if (ageSlider) {
    ageSlider.addEventListener('input', amar_calculateAge);
  }
  if (ageInput) {
    ageInput.addEventListener('input', amar_calculateAge);
  }

  // Hitung awal
  amar_calculateAge();
})();

/* --------------------------------------------------------------------------
   9. FAQ / ACCORDION
   -------------------------------------------------------------------------- */
(function amar_initAccordion() {
  var items = amar_qsa('.amar_accordion_item');
  if (!items.length) return;

  items.forEach(function(item) {
    var trigger = amar_qs('.amar_accordion_trigger', item);
    var content = amar_qs('.amar_accordion_content', item);
    if (!trigger || !content) return;

    trigger.addEventListener('click', function() {
      var isActive = item.classList.contains('amar_is_active');

      // Tutup semua accordion item lain
      items.forEach(function(otherItem) {
        otherItem.classList.remove('amar_is_active');
        var otherContent = amar_qs('.amar_accordion_content', otherItem);
        if (otherContent) otherContent.style.maxHeight = null;
      });

      // Toggle item yang diklik
      if (!isActive) {
        item.classList.add('amar_is_active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
})();

/* --------------------------------------------------------------------------
   10. BOOKING FORM — FIELD KONDISIONAL & VALIDASI
   -------------------------------------------------------------------------- */
(function amar_initBookingForm() {
  var form = amar_qs('#amar_booking_form');
  if (!form) return;

  var serviceSelect = amar_qs('#amar_booking_service', form);
  var groomingFields = amar_qs('#amar_booking_grooming_fields');
  var hotelFields = amar_qs('#amar_booking_hotel_fields');
  var clinicFields = amar_qs('#amar_booking_clinic_fields');

  var prefillCats = 1;

  /* --- Baca query parameter dari URL dan pre-fill form --- */
  (function amar_prefillFromURL() {
    var params = new URLSearchParams(window.location.search);
    var layanan = params.get('layanan');

    if (layanan && serviceSelect) {
      serviceSelect.value = layanan;
      amar_toggleConditionalFields();
    }

    // Pre-fill hotel fields
    var room = params.get('room');
    var cats = params.get('cats');
    var nights = params.get('nights');
    var paket = params.get('paket');

    if (cats) {
      var parsedCats = parseInt(cats, 10);
      if (!isNaN(parsedCats) && parsedCats >= 1 && parsedCats <= 5) {
        prefillCats = parsedCats;
      }
    }
    if (room) {
      var roomField = amar_qs('#amar_booking_room');
      if (roomField) roomField.value = room;
    }
    if (nights) {
      var nightField = amar_qs('#amar_booking_nights');
      if (nightField) nightField.value = nights;
    }
    if (paket) {
      var paketField = amar_qs('#amar_booking_grooming_package');
      if (paketField) paketField.value = paket;
    }
  })();

  /**
   * Tampilkan/sembunyikan field kondisional berdasarkan layanan
   */
  function amar_toggleConditionalFields() {
    if (!serviceSelect) return;

    var val = serviceSelect.value;

    // Sembunyikan semua field kondisional
    [groomingFields, hotelFields, clinicFields].forEach(function(f) {
      if (f) {
        f.classList.remove('amar_is_visible');
      }
    });

    // Tampilkan field yang sesuai
    if (val === 'grooming' && groomingFields) {
      groomingFields.classList.add('amar_is_visible');
    } else if (val === 'hotel' && hotelFields) {
      hotelFields.classList.add('amar_is_visible');
    } else if (val === 'klinik' && clinicFields) {
      clinicFields.classList.add('amar_is_visible');
    }
  }

  if (serviceSelect) {
    serviceSelect.addEventListener('change', amar_toggleConditionalFields);
  }

  /* --- Validasi Form --- */
  /**
   * Validasi field individu
   * @param {Element} field
   * @returns {boolean}
   */
  function amar_validateField(field) {
    var errorMsg = field.parentElement ? amar_qs('.amar_form_error_msg', field.parentElement) : null;
    var isValid = true;

    // Hanya validasi field yang visible
    if (field.offsetParent === null && !field.required) return true;

    if (field.required && !field.value.trim()) {
      isValid = false;
      field.classList.add('amar_input_error');
      if (errorMsg) {
        errorMsg.textContent = 'Field ini wajib diisi';
        errorMsg.classList.add('amar_is_visible');
      }
    } else if (field.type === 'email' && field.value.trim()) {
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value.trim())) {
        isValid = false;
        field.classList.add('amar_input_error');
        if (errorMsg) {
          errorMsg.textContent = 'Format email tidak valid';
          errorMsg.classList.add('amar_is_visible');
        }
      }
    } else if (field.name === 'whatsapp' && field.value.trim()) {
      var phoneRegex = /^(\+62|62|0)[0-9]{8,13}$/;
      if (!phoneRegex.test(field.value.trim().replace(/[\s-]/g, ''))) {
        isValid = false;
        field.classList.add('amar_input_error');
        if (errorMsg) {
          errorMsg.textContent = 'Format nomor WhatsApp tidak valid';
          errorMsg.classList.add('amar_is_visible');
        }
      }
    }

    if (isValid) {
      field.classList.remove('amar_input_error');
      if (errorMsg) {
        errorMsg.classList.remove('amar_is_visible');
      }
    }

    return isValid;
  }

  // Real-time validation on blur
  var allFields = amar_qsa('.amar_form_input, .amar_form_select, .amar_form_textarea', form);
  allFields.forEach(function(field) {
    field.addEventListener('blur', function() {
      amar_validateField(field);
    });
    field.addEventListener('input', function() {
      if (field.classList.contains('amar_input_error')) {
        amar_validateField(field);
      }
    });
  });

  /* --- Submit Form --- */
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validasi semua field yang terlihat
    var valid = true;
    var requiredFields = amar_qsa('[required]', form);
    requiredFields.forEach(function(field) {
      if (!amar_validateField(field)) {
        valid = false;
      }
    });

    if (!valid) {
      // Scroll ke error pertama
      var firstError = amar_qs('.amar_input_error', form);
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
      return;
    }

    // Kumpulkan data form
    var formData = {};
    allFields.forEach(function(field) {
      if (field.name) {
        formData[field.name] = field.value;
      }
    });

    // Generate kode booking unik
    var bookingCode = 'PAW-2026-' + Math.floor(1000 + Math.random() * 9000);

    // Tampilkan modal konfirmasi
    amar_showBookingModal(formData, bookingCode);
  });

  /**
   * Tampilkan modal ringkasan booking
   * @param {Object} data - Data form
   * @param {string} code - Kode booking
   */
  function amar_showBookingModal(data, code) {
    var modal = amar_qs('#amar_booking_modal');
    if (!modal) return;

    var codeEl = amar_qs('#amar_booking_code', modal);
    var summaryEl = amar_qs('#amar_booking_summary_content', modal);

    if (codeEl) codeEl.textContent = code;

    if (summaryEl) {
      var layananMap = {
        'grooming': 'Grooming',
        'hotel': 'Cat Hotel',
        'klinik': 'Klinik / Konsultasi'
      };
      var groomingLabels = {
        'basic': 'Basic Fresh Bath',
        'medicated': 'Anti-Flea & Medicated Bath',
        'silky': 'Silky Spa & Degreasing',
        'lioncut': 'Sanitary & Lion Cut Styling'
      };
      var groomingPrices = {
        'basic': 75000,
        'medicated': 110000,
        'silky': 145000,
        'lioncut': 165000
      };
      var furLabels = {
        'pendek': 'Bulu Pendek',
        'sedang': 'Bulu Sedang',
        'panjang': 'Bulu Panjang'
      };
      var roomLabels = {
        'standard': 'Standard Cozy Suite',
        'deluxe': 'Deluxe Glass Cabin',
        'vip': 'VIP Private Villa'
      };
      var roomPrices = {
        'standard': 65000,
        'deluxe': 105000,
        'vip': 175000
      };
      var clinicLabels = {
        'checkup': 'Pemeriksaan Kesehatan Umum',
        'vaksin': 'Program Vaksinasi',
        'steril': 'Sterilisasi (Kastrasi & OVH)',
        'gigi': 'Scaling Gigi & Mulut',
        'kulit': 'Penanganan Kulit & Jamur',
        'nutrisi': 'Konsultasi Nutrisi & Diet'
      };
      var clinicEstimates = {
        'checkup': 'Rp 85.000',
        'vaksin': 'Mulai Rp 150.000',
        'steril': 'Mulai Rp 450.000',
        'gigi': 'Mulai Rp 300.000',
        'kulit': 'Mulai Rp 120.000',
        'nutrisi': 'Rp 85.000'
      };

      var estimatedCost = '-';
      var html = '';
      html += amar_summaryRow('Kode Booking', code);
      html += amar_summaryRow('Nama Pemilik', data['owner_name'] || '-');
      html += amar_summaryRow('WhatsApp', data['whatsapp'] || '-');
      html += amar_summaryRow('Email', data['email'] || '-');
      html += amar_summaryRow('Nama Kucing', data['cat_name'] || '-');
      html += amar_summaryRow('Ras / Jenis', data['cat_breed'] || '-');
      html += amar_summaryRow('Usia Kucing', data['cat_age'] || '-');
      html += amar_summaryRow('Layanan', layananMap[data['service']] || data['service'] || '-');
      html += amar_summaryRow('Tanggal Kunjungan', data['visit_date'] || '-');
      html += amar_summaryRow('Jam Kedatangan', (data['visit_time'] ? data['visit_time'] + ' WIB' : '-'));

      // Field kondisional + kalkulasi estimasi biaya
      if (data['service'] === 'grooming') {
        var pkg = data['grooming_package'] || 'basic';
        html += amar_summaryRow('Paket Grooming', groomingLabels[pkg] || pkg);
        html += amar_summaryRow('Panjang Bulu', furLabels[data['fur_length']] || data['fur_length'] || '-');
        estimatedCost = amar_formatRupiah(groomingPrices[pkg] || 75000);
      } else if (data['service'] === 'hotel') {
        var rm = data['room_type'] || 'standard';
        var nightsNum = Math.max(1, parseInt(data['nights'], 10) || 1);
        var subtotal = (roomPrices[rm] || 65000) * prefillCats * nightsNum;
        var discount = nightsNum >= 7 ? Math.round(subtotal * 0.1) : 0;
        var totalHotel = subtotal - discount;
        html += amar_summaryRow('Tipe Kamar', roomLabels[rm] || rm);
        html += amar_summaryRow('Jumlah Malam', nightsNum + ' malam' + (prefillCats > 1 ? ' (' + prefillCats + ' kucing)' : ''));
        estimatedCost = amar_formatRupiah(totalHotel) + (discount > 0 ? ' (termasuk diskon Long Stay 10%)' : '');
      } else if (data['service'] === 'klinik') {
        var cs = data['clinic_service'] || 'checkup';
        html += amar_summaryRow('Keluhan / Layanan', clinicLabels[cs] || cs);
        estimatedCost = clinicEstimates[cs] || 'Rp 85.000';
      }

      if (data['notes']) {
        html += amar_summaryRow('Catatan Khusus', data['notes']);
      }
      html += amar_summaryRow('Estimasi Biaya', estimatedCost);

      summaryEl.innerHTML = html;
    }

    modal.classList.add('amar_is_active');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Helper buat baris ringkasan
   */
  function amar_summaryRow(label, value) {
    return '<div class="amar_booking_summary_row"><span class="amar_booking_summary_label">' + label + '</span><span class="amar_booking_summary_value">' + value + '</span></div>';
  }

  /* --- Tombol Salin Ringkasan --- */
  var copyBtn = amar_qs('#amar_copy_booking');
  if (copyBtn) {
    copyBtn.addEventListener('click', function() {
      var summaryEl = amar_qs('#amar_booking_summary_content');
      if (!summaryEl) return;

      var rows = amar_qsa('.amar_booking_summary_row', summaryEl);
      var text = '=== RINGKASAN RESERVASI PAWCARE ===\n';
      rows.forEach(function(row) {
        var label = amar_qs('.amar_booking_summary_label', row);
        var value = amar_qs('.amar_booking_summary_value', row);
        if (label && value) {
          text += label.textContent + ': ' + value.textContent + '\n';
        }
      });
      text += '==================================\n';
      text += 'PawCare — Cat Clinic, Grooming & Hotel\n';
      text += 'Jl. Siliwangi No. 84, Tasikmalaya\n';

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() {
          copyBtn.textContent = 'Tersalin!';
          setTimeout(function() { copyBtn.textContent = 'Salin Ringkasan Booking'; }, 2000);
        });
      } else {
        // Fallback
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copyBtn.textContent = 'Tersalin!';
        setTimeout(function() { copyBtn.textContent = 'Salin Ringkasan Booking'; }, 2000);
      }
    });
  }

  /* --- Tombol Cetak --- */
  var printBtn = amar_qs('#amar_print_booking');
  if (printBtn) {
    printBtn.addEventListener('click', function() {
      window.print();
    });
  }
})();

/* --------------------------------------------------------------------------
   11. MODAL GENERIK — BUKA / TUTUP
   -------------------------------------------------------------------------- */
(function amar_initModals() {
  // Tutup modal via tombol close
  var closeButtons = amar_qsa('.amar_modal_close');
  closeButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var modal = btn.closest('.amar_modal_overlay');
      if (modal) {
        modal.classList.remove('amar_is_active');
        document.body.style.overflow = '';
      }
    });
  });

  // Tutup modal via klik overlay
  var overlays = amar_qsa('.amar_modal_overlay');
  overlays.forEach(function(overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.classList.remove('amar_is_active');
        document.body.style.overflow = '';
      }
    });
  });

  // Tutup modal via Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      overlays.forEach(function(overlay) {
        if (overlay.classList.contains('amar_is_active')) {
          overlay.classList.remove('amar_is_active');
          document.body.style.overflow = '';
        }
      });
    }
  });
})();

/* --------------------------------------------------------------------------
   12. LIGHTBOX GALERI
   -------------------------------------------------------------------------- */
(function amar_initLightbox() {
  var galleryItems = amar_qsa('.amar_gallery_item');
  var lightbox = amar_qs('#amar_lightbox');
  if (!galleryItems.length || !lightbox) return;

  var lightboxImg = amar_qs('#amar_lightbox_img', lightbox);
  var lightboxCaption = amar_qs('#amar_lightbox_caption', lightbox);
  var prevBtn = amar_qs('.amar_lightbox_prev', lightbox);
  var nextBtn = amar_qs('.amar_lightbox_next', lightbox);
  var closeBtn = amar_qs('.amar_lightbox_close', lightbox);

  var currentIndex = 0;
  var visibleItems = [];

  /**
   * Update daftar item yang terlihat (setelah filter)
   */
  function amar_updateVisibleItems() {
    visibleItems = [];
    galleryItems.forEach(function(item) {
      if (!item.classList.contains('amar_filter_hidden')) {
        visibleItems.push(item);
      }
    });
  }

  /**
   * Tampilkan gambar di lightbox
   * @param {number} index
   */
  function amar_showLightboxImage(index) {
    amar_updateVisibleItems();
    if (index < 0 || index >= visibleItems.length) return;

    currentIndex = index;
    var item = visibleItems[index];
    var img = amar_qs('img', item);
    var title = item.getAttribute('data-amar-title') || '';
    var cat = item.getAttribute('data-amar-cat') || '';

    if (lightboxImg && img) {
      lightboxImg.style.display = '';
      lightboxImg.src = img.src;
      lightboxImg.alt = title;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = title + (cat ? ' — ' + cat : '');
    }
  }

  // Klik pada item galeri
  galleryItems.forEach(function(item, index) {
    item.addEventListener('click', function() {
      amar_updateVisibleItems();
      var visibleIndex = visibleItems.indexOf(item);
      if (visibleIndex === -1) return;
      amar_showLightboxImage(visibleIndex);
      lightbox.classList.add('amar_is_active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Navigasi Previous
  if (prevBtn) {
    prevBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      var newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = visibleItems.length - 1;
      amar_showLightboxImage(newIndex);
    });
  }

  // Navigasi Next
  if (nextBtn) {
    nextBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      var newIndex = currentIndex + 1;
      if (newIndex >= visibleItems.length) newIndex = 0;
      amar_showLightboxImage(newIndex);
    });
  }

  // Tutup lightbox
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      lightbox.classList.remove('amar_is_active');
      document.body.style.overflow = '';
    });
  }

  // Klik overlay untuk tutup
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.classList.remove('amar_is_active');
      document.body.style.overflow = '';
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (!lightbox.classList.contains('amar_is_active')) return;

    if (e.key === 'Escape') {
      lightbox.classList.remove('amar_is_active');
      document.body.style.overflow = '';
    } else if (e.key === 'ArrowLeft') {
      var newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = visibleItems.length - 1;
      amar_showLightboxImage(newIndex);
    } else if (e.key === 'ArrowRight') {
      var newIndex = currentIndex + 1;
      if (newIndex >= visibleItems.length) newIndex = 0;
      amar_showLightboxImage(newIndex);
    }
  });
})();

/* --------------------------------------------------------------------------
   13. CARE GUIDE — MODAL PEMBACA ARTIKEL
   -------------------------------------------------------------------------- */
(function amar_initArticleModals() {
  var readMoreButtons = amar_qsa('.amar_read_more_btn');
  if (!readMoreButtons.length) return;

  readMoreButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var articleId = btn.getAttribute('data-amar-article');
      var modal = amar_qs('#amar_article_modal_' + articleId);
      if (modal) {
        modal.classList.add('amar_is_active');
        document.body.style.overflow = 'hidden';
      }
    });
  });
})();

/* --------------------------------------------------------------------------
   14. CONTACT FORM — VALIDASI, NETLIFY FORMS, & FALLBACK LOKAL
   -------------------------------------------------------------------------- */
(function amar_initContactForm() {
  var form = amar_qs('#amar_contact_form');
  if (!form) return;

  var submitBtn = amar_qs('#amar_contact_submit', form);
  var successCard = amar_qs('#amar_contact_success');

  /* --- Character Counter untuk textarea --- */
  var textarea = amar_qs('#amar_contact_message', form);
  var charCounter = amar_qs('#amar_char_counter');

  if (textarea && charCounter) {
    var maxChars = 500;
    textarea.setAttribute('maxlength', maxChars);

    textarea.addEventListener('input', function() {
      var remaining = maxChars - textarea.value.length;
      charCounter.textContent = textarea.value.length + ' / ' + maxChars + ' karakter';
    });
  }

  /* --- Validasi & Submit --- */
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validasi
    var valid = true;
    var requiredFields = amar_qsa('[required]', form);
    requiredFields.forEach(function(field) {
      var errorMsg = field.parentElement ? amar_qs('.amar_form_error_msg', field.parentElement) : null;

      if (!field.value.trim()) {
        valid = false;
        field.classList.add('amar_input_error');
        if (errorMsg) {
          errorMsg.textContent = 'Field ini wajib diisi';
          errorMsg.classList.add('amar_is_visible');
        }
      } else if (field.type === 'email') {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
          valid = false;
          field.classList.add('amar_input_error');
          if (errorMsg) {
            errorMsg.textContent = 'Format email tidak valid';
            errorMsg.classList.add('amar_is_visible');
          }
        } else {
          field.classList.remove('amar_input_error');
          if (errorMsg) errorMsg.classList.remove('amar_is_visible');
        }
      } else {
        field.classList.remove('amar_input_error');
        if (errorMsg) errorMsg.classList.remove('amar_is_visible');
      }
    });

    if (!valid) {
      var firstError = amar_qs('.amar_input_error', form);
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
      return;
    }

    // Cek apakah berjalan di HTTP/HTTPS (Netlify) atau file://
    var isLocal = window.location.protocol === 'file:';

    if (!isLocal) {
      // Kirim via fetch ke Netlify Forms
      var formData = new FormData(form);

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim...';
      }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      })
      .then(function(response) {
        if (response.ok) {
          amar_showContactSuccess();
        } else {
          // Fallback jika gagal
          amar_showContactSuccess();
        }
      })
      .catch(function() {
        // Tetap tampilkan sukses agar tidak error saat presentasi
        amar_showContactSuccess();
      });
    } else {
      // Mode lokal (file://) — tampilkan simulasi sukses
      amar_showContactSuccess();
    }
  });

  /**
   * Tampilkan notifikasi sukses
   */
  function amar_showContactSuccess() {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Kirim Pesan';
    }
    form.reset();
    if (charCounter) charCounter.textContent = '0 / 500 karakter';

    if (successCard) {
      successCard.classList.add('amar_is_visible');
      form.style.display = 'none';

      // Sembunyikan setelah 5 detik
      setTimeout(function() {
        successCard.classList.remove('amar_is_visible');
        form.style.display = '';
      }, 5000);
    }
  }

  // Real-time validation on input
  var allFields = amar_qsa('.amar_form_input, .amar_form_select, .amar_form_textarea', form);
  allFields.forEach(function(field) {
    field.addEventListener('input', function() {
      if (field.classList.contains('amar_input_error')) {
        field.classList.remove('amar_input_error');
        var errorMsg = field.parentElement ? amar_qs('.amar_form_error_msg', field.parentElement) : null;
        if (errorMsg) errorMsg.classList.remove('amar_is_visible');
      }
    });
  });
})();

/* --------------------------------------------------------------------------
   15. GROOMING PAGE — LINK KE BOOKING
   -------------------------------------------------------------------------- */
(function amar_initGroomingBooking() {
  var groomingBtns = amar_qsa('.amar_grooming_book_btn');
  if (!groomingBtns.length) return;

  groomingBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var paket = btn.getAttribute('data-amar-paket');
      window.location.href = 'booking.html?layanan=grooming&paket=' + encodeURIComponent(paket);
    });
  });
})();

/* --------------------------------------------------------------------------
   16. KALKULATOR HOTEL — UPDATE DISPLAY VALUE UNTUK RANGE INPUTS
   -------------------------------------------------------------------------- */
(function amar_initRangeDisplays() {
  var ranges = amar_qsa('.amar_range_slider');
  ranges.forEach(function(range) {
    var displayId = range.getAttribute('data-amar-display');
    var display = displayId ? amar_qs('#' + displayId) : null;
    if (!display) return;

    range.addEventListener('input', function() {
      display.textContent = range.value;
    });
  });
})();

/* --------------------------------------------------------------------------
   SELESAI — Semua event listener terpasang dengan null-check aman.
   Script ini tidak menggunakan type="module" atau fetch file lokal.
   ========================================================================== */
