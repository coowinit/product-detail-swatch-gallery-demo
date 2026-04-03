(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('productGalleryApp');
    if (!app) return;

    var data = window.ProductGalleryData;
    if (!data || !data.defaultGallery || !data.colorCollections) {
      console.warn('[Gallery Demo] Missing ProductGalleryData.');
      return;
    }

    var mainWrapper = document.getElementById('mainWrapper');
    var thumbWrapper = document.getElementById('thumbWrapper');
    var swatchList = document.getElementById('swatchList');
    var selectedColorLabel = document.getElementById('selectedColorLabel');
    var attributeLabel = document.getElementById('attributeLabel');
    var productTitleEl = document.getElementById('productTitle');
    var resetGalleryBtn = document.getElementById('resetGalleryBtn');
    var inquiryTitle = document.getElementById('inqTitle');

    if (!mainWrapper || !thumbWrapper || !swatchList || !selectedColorLabel || !inquiryTitle) {
      console.warn('[Gallery Demo] Required DOM nodes not found.');
      return;
    }

    var mainEl = document.querySelector('.js-product-main');
    var thumbsEl = document.querySelector('.js-product-thumbs');
    if (!mainEl || !thumbsEl || typeof window.Swiper === 'undefined') {
      console.warn('[Gallery Demo] Swiper elements or library not found.');
      return;
    }

    var productTitle = data.product && data.product.title
      ? data.product.title
      : app.dataset.productTitle || 'Product Gallery Demo';

    var attributeName = data.attribute && data.attribute.name
      ? data.attribute.name
      : app.dataset.attributeName || 'Color';

    var defaultLabel = data.attribute && data.attribute.defaultLabel
      ? data.attribute.defaultLabel
      : app.dataset.defaultLabel || 'Default Gallery';

    if (productTitleEl) {
      productTitleEl.textContent = productTitle + ': Default Images + Swatch-Based Gallery Switching + Lightbox Zoom';
    }

    if (attributeLabel) {
      attributeLabel.textContent = attributeName;
    }

    var state = {
      mode: 'default',
      colorSlug: null
    };

    function buildCaption(label, index, total) {
      return productTitle + ' - ' + label + ' (' + (index + 1) + '/' + total + ')';
    }

    function createMainSlide(url, label, index, total) {
      var slide = document.createElement('div');
      slide.className = 'swiper-slide';

      var wrap = document.createElement('div');
      wrap.className = 'main-image-wrap';

      var link = document.createElement('a');
      link.className = 'main-image-link';
      link.href = url;
      link.setAttribute('data-fancybox', 'product-gallery');
      link.setAttribute('data-caption', buildCaption(label, index, total));

      var image = document.createElement('img');
      image.className = 'main-img';
      image.src = url;
      image.alt = buildCaption(label, index, total);

      link.appendChild(image);
      wrap.appendChild(link);
      slide.appendChild(wrap);

      return slide;
    }

    function createThumbSlide(url, label, index) {
      var slide = document.createElement('div');
      slide.className = 'swiper-slide';

      var box = document.createElement('div');
      box.className = 'thumb-box';

      var image = document.createElement('img');
      image.src = url;
      image.alt = label + ' thumbnail ' + (index + 1);

      box.appendChild(image);
      slide.appendChild(box);

      return slide;
    }

    function createSlidesForCollection(label, urls) {
      var mainSlides = [];
      var thumbSlides = [];

      urls.forEach(function (url, index) {
        mainSlides.push(createMainSlide(url, label, index, urls.length));
        thumbSlides.push(createThumbSlide(url, label, index));
      });

      return {
        mainSlides: mainSlides,
        thumbSlides: thumbSlides
      };
    }

    function syncInquiryTitle() {
      var titleSuffix = state.mode === 'color' && state.colorSlug
        ? data.colorCollections[state.colorSlug].label
        : defaultLabel;

      inquiryTitle.value = productTitle + ' - ' + titleSuffix;
    }

    function initFancybox() {
      if (!window.jQuery || !window.jQuery.fancybox) return;

      window.jQuery('[data-fancybox="product-gallery"]')
        .off('click.fb-start')
        .fancybox({
          loop: true,
          arrows: true,
          infobar: true,
          buttons: ['zoom', 'slideShow', 'fullScreen', 'thumbs', 'close'],
          animationEffect: 'zoom-in-out',
          transitionEffect: 'fade'
        });
    }

    var thumbsSwiper = thumbsEl.swiper || new Swiper(thumbsEl, {
      slidesPerView: 5,
      spaceBetween: 12,
      freeMode: true,
      watchSlidesProgress: true,
      breakpoints: {
        0: {
          slidesPerView: 4,
          spaceBetween: 10
        },
        576: {
          slidesPerView: 5,
          spaceBetween: 12
        }
      }
    });

    var mainSwiper = mainEl.swiper || new Swiper(mainEl, {
      spaceBetween: 12,
      navigation: {
        nextEl: mainEl.querySelector('.swiper-button-next'),
        prevEl: mainEl.querySelector('.swiper-button-prev')
      },
      thumbs: {
        swiper: thumbsSwiper
      }
    });

    function setActiveSwatch(activeSlug) {
      var buttons = swatchList.querySelectorAll('.swatch-btn');
      buttons.forEach(function (button) {
        var isActive = button.dataset.colorSlug === activeSlug;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    }

    function renderCollection(label, urls) {
      var slides = createSlidesForCollection(label, urls);

      mainSwiper.removeAllSlides();
      thumbsSwiper.removeAllSlides();

      mainSwiper.appendSlide(slides.mainSlides);
      thumbsSwiper.appendSlide(slides.thumbSlides);

      mainSwiper.slideTo(0, 0);
      thumbsSwiper.slideTo(0, 0);

      mainSwiper.update();
      thumbsSwiper.update();
      if (mainSwiper.thumbs) {
        mainSwiper.thumbs.update();
      }

      initFancybox();
    }

    function applyDefaultGallery() {
      state.mode = 'default';
      state.colorSlug = null;
      selectedColorLabel.textContent = defaultLabel;
      setActiveSwatch(null);
      renderCollection(defaultLabel, data.defaultGallery.images);
      syncInquiryTitle();
    }

    function applyColorGallery(slug) {
      var collection = data.colorCollections[slug];
      if (!collection) return;

      state.mode = 'color';
      state.colorSlug = slug;
      selectedColorLabel.textContent = collection.label;
      setActiveSwatch(slug);
      renderCollection(collection.label, collection.images);
      syncInquiryTitle();
    }

    function renderSwatches() {
      var fragment = document.createDocumentFragment();

      Object.keys(data.colorCollections).forEach(function (slug) {
        var item = data.colorCollections[slug];
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'swatch-btn';
        button.dataset.colorSlug = slug;
        button.setAttribute('aria-pressed', 'false');
        button.setAttribute('title', item.label);
        button.setAttribute('aria-label', 'Select ' + item.label);

        var image = document.createElement('img');
        image.src = item.swatch;
        image.alt = item.label + ' swatch';

        button.appendChild(image);
        fragment.appendChild(button);
      });

      swatchList.innerHTML = '';
      swatchList.appendChild(fragment);
    }

    renderSwatches();
    applyDefaultGallery();

    swatchList.addEventListener('click', function (event) {
      var button = event.target.closest('.swatch-btn');
      if (!button) return;

      var slug = button.dataset.colorSlug;
      if (!slug) return;

      applyColorGallery(slug);

      // WooCommerce integration idea:
      // 1. Find your variation select, for example: select[name="attribute_pa_color"]
      // 2. Set its value to the swatch slug
      // 3. Trigger change so WooCommerce can match the variation
    });

    if (resetGalleryBtn) {
      resetGalleryBtn.addEventListener('click', function () {
        applyDefaultGallery();
      });
    }

    var inquiryForm = document.getElementById('inquiryForm');
    var inquirySuccess = document.getElementById('inqSuccess');
    var inquiryModal = document.getElementById('inquiryModal');

    if (inquiryForm && inquirySuccess) {
      inquiryForm.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();

        inquirySuccess.classList.add('d-none');

        if (!inquiryForm.checkValidity()) {
          inquiryForm.classList.add('was-validated');
          return;
        }

        console.log('Inquiry payload:', {
          title: document.getElementById('inqTitle').value.trim(),
          email: document.getElementById('inqEmail').value.trim(),
          phone: document.getElementById('inqPhone').value.trim(),
          message: document.getElementById('inqMessage').value.trim(),
          galleryMode: state.mode,
          selectedColorSlug: state.colorSlug,
          selectedColorLabel: state.colorSlug ? data.colorCollections[state.colorSlug].label : defaultLabel,
          product: productTitle
        });

        inquirySuccess.classList.remove('d-none');
        inquiryForm.reset();
        inquiryForm.classList.remove('was-validated');
        syncInquiryTitle();
      });
    }

    if (inquiryModal) {
      inquiryModal.addEventListener('show.bs.modal', function () {
        if (inquirySuccess) {
          inquirySuccess.classList.add('d-none');
        }
        syncInquiryTitle();
      });
    }
  });
})();
