/* ============================================================
   MAIN.JS — all section scripts (each in its own scope)
   Load order: lucide (CDN, deferred) -> main.js (deferred)
   ============================================================ */

/* ===== ICONS (Lucide) — header + hero ===== */
(function () {
  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }
  renderIcons();
  window.addEventListener('load', renderIcons);
})();

/* ===== HEADER ===== */
    (function() {
      // Initialize Lucide icons
      

      // DOM elements
      const hamburger = document.getElementById('hamburgerBtn');
      const closeBtn = document.getElementById('closeDrawerBtn');
      const drawer = document.getElementById('mobileDrawer');
      const overlay = document.getElementById('drawerOverlay');
      const body = document.body;
      const drawerLinks = document.querySelectorAll('.drawer-link');

      // Helper: open drawer
      function openDrawer() {
        drawer.classList.add('open');
        overlay.classList.add('active');
        body.classList.add('drawer-open');
        hamburger.setAttribute('aria-expanded', 'true');
        // focus the close button for accessibility
        setTimeout(() => closeBtn.focus(), 100);
      }

      // Helper: close drawer
      function closeDrawer() {
        drawer.classList.remove('open');
        overlay.classList.remove('active');
        body.classList.remove('drawer-open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
      }

      // Event listeners
      hamburger.addEventListener('click', openDrawer);
      closeBtn.addEventListener('click', closeDrawer);
      overlay.addEventListener('click', closeDrawer);

      // close when any drawer navigation link is clicked
      drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
      });

      // Keyboard: close drawer on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          closeDrawer();
        }
      });

      // Trap focus inside drawer (simple but effective for this component)
      drawer.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        if (!drawer.classList.contains('open')) return;

        const focusable = drawer.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      });

      // Prevent click on drawer background from closing via overlay (avoid double)
      drawer.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    })();
  

/* ===== PORTFOLIO ===== */
    (function () {
      'use strict';

      var tabButtons = document.querySelectorAll('.tab-btn');
      var panels = document.querySelectorAll('.tab-panel');

      function activateTab(tabId) {
        tabButtons.forEach(function (btn) {
          var isActive = btn.getAttribute('data-tab') === tabId;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        panels.forEach(function (panel) {
          var isActive = panel.id === 'panel-' + tabId;
          panel.classList.toggle('active', isActive);
        });
      }

      tabButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activateTab(btn.getAttribute('data-tab'));
        });
      });

      // Keyboard arrow navigation on tabs
      tabButtons.forEach(function (btn, index) {
        btn.addEventListener('keydown', function (e) {
          var newIndex = null;
          if (e.key === 'ArrowRight') {
            newIndex = (index + 1) % tabButtons.length;
          } else if (e.key === 'ArrowLeft') {
            newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
          } else if (e.key === 'Home') {
            newIndex = 0;
          } else if (e.key === 'End') {
            newIndex = tabButtons.length - 1;
          }

          if (newIndex !== null) {
            e.preventDefault();
            tabButtons[newIndex].focus();
            activateTab(tabButtons[newIndex].getAttribute('data-tab'));
          }
        });
      });

      // Default: SEO active
      activateTab('seo');
    })();
  

/* ===== TOOLS ===== */
    (function () {
      'use strict';

      /* ----------------------------------------------------------
         GROUP 1: Core Marketing & Analytics (8 tools)
         ---------------------------------------------------------- */
      var coreTools = [
        {
          name: 'Google Analytics 4',
          purpose: 'Website analytics',
          logo: 'https://cdn.simpleicons.org/googleanalytics/E37400'
        },
        {
          name: 'Google Search Console',
          purpose: 'SEO performance',
          logo: 'https://cdn.simpleicons.org/googlesearchconsole/458CF5'
        },
        {
          name: 'Google Ads',
          purpose: 'Paid advertising',
          logo: 'https://cdn.simpleicons.org/googleads/4285F4'
        },
        {
          name: 'Meta Ads Manager',
          purpose: 'Social media advertising',
          logo: 'https://cdn.simpleicons.org/meta/0866FF'
        },
        {
          name: 'Canva',
          purpose: 'Graphic design',
          logo: 'https://cdn.simpleicons.org/canva/00C4CC'
        },
        {
          name: 'WordPress',
          purpose: 'Website development',
          logo: 'https://cdn.simpleicons.org/wordpress/21759B'
        },
        {
          name: 'ChatGPT',
          purpose: 'AI content creation',
          logo: 'https://cdn.simpleicons.org/openai/10A37F'
        },
        {
          name: 'Claude AI',
          purpose: 'AI research & productivity',
          logo: 'https://cdn.simpleicons.org/anthropic/D97757'
        }
      ];

      /* ----------------------------------------------------------
         GROUP 2: AI & Productivity (8 tools)
         ---------------------------------------------------------- */
      var aiTools = [
        {
          name: 'Google Gemini',
          purpose: 'AI assistant',
          logo: 'https://cdn.simpleicons.org/googlegemini/8E75B2'
        },
        {
          name: 'Perplexity AI',
          purpose: 'AI search engine',
          logo: 'https://cdn.simpleicons.org/perplexity/1FB8CD'
        },
        {
          name: 'Midjourney',
          purpose: 'AI image generation',
          logo: 'https://cdn.simpleicons.org/midjourney/000000'
        },
        {
          name: 'Adobe Firefly',
          purpose: 'AI creative design',
          logo: 'https://cdn.simpleicons.org/adobefirefly/FF61F6'
        },
        {
          name: 'Copy.ai',
          purpose: 'AI copywriting',
          logo: 'https://cdn.simpleicons.org/copyai/4A90E2'
        },
        {
          name: 'Grammarly AI',
          purpose: 'AI writing assistant',
          logo: 'https://cdn.simpleicons.org/grammarly/15C39A'
        },
        {
          name: 'Notion AI',
          purpose: 'AI productivity',
          logo: 'https://cdn.simpleicons.org/notion/000000'
        },
        {
          name: 'Microsoft Copilot',
          purpose: 'AI assistant',
          logo: 'https://cdn.simpleicons.org/microsoftcopilot/0078D4'
        }
      ];

      /* ----------------------------------------------------------
         CARD FACTORY
         ---------------------------------------------------------- */
      function createCard(tool) {
        var card = document.createElement('div');
        card.className = 'tool-card';

        var logoWrap = document.createElement('div');
        logoWrap.className = 'tool-logo';

        var img = document.createElement('img');
        img.src = tool.logo;
        img.alt = tool.name + ' logo';
        img.loading = 'lazy';
        img.width = 56;
        img.height = 56;

        // Fallback if logo fails to load
        img.addEventListener('error', function () {
          logoWrap.innerHTML = '';
          var fallback = document.createElement('span');
          fallback.textContent = tool.name.charAt(0).toUpperCase();
          fallback.style.fontSize = '1.4rem';
          fallback.style.fontWeight = '800';
          fallback.style.color = '#800020';
          logoWrap.appendChild(fallback);
        });

        logoWrap.appendChild(img);

        var name = document.createElement('div');
        name.className = 'tool-name';
        name.textContent = tool.name;

        var purpose = document.createElement('div');
        purpose.className = 'tool-purpose';
        purpose.textContent = tool.purpose;

        card.appendChild(logoWrap);
        card.appendChild(name);
        card.appendChild(purpose);

        return card;
      }

      /* ----------------------------------------------------------
         BUILD A CAROUSEL (original + duplicate for seamless loop)
         ---------------------------------------------------------- */
      function buildCarousel(trackId, toolsArr) {
        var track = document.getElementById(trackId);
        if (!track) return;

        // Original set
        toolsArr.forEach(function (tool) {
          track.appendChild(createCard(tool));
        });

        // Duplicate set (aria-hidden) for seamless infinite loop
        toolsArr.forEach(function (tool) {
          var clone = createCard(tool);
          clone.setAttribute('aria-hidden', 'true');
          track.appendChild(clone);
        });
      }

      /* ----------------------------------------------------------
         INIT
         ---------------------------------------------------------- */
      buildCarousel('coreTrack', coreTools);
      buildCarousel('aiTrack', aiTools);

      /* Respect reduced motion: CSS handles disabling animation
         and enabling native horizontal scroll. No JS needed. */
    })();
  

/* ===== TESTIMONIALS ===== */
    (function () {
      'use strict';

      // ===== DATA =====
      var reviews = [
        { name: 'Rahul Menon', role: 'Business Owner', rating: 5,
          text: 'Working with Akhil was a great experience. His SEO strategies helped improve our website visibility and online presence.',
          img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face&auto=format&q=80' },
        { name: 'Anjali Nair', role: 'Entrepreneur', rating: 5,
          text: 'Creative ideas, professional approach, and excellent communication. The social media content was exactly what we needed.',
          img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face&auto=format&q=80' },
        { name: 'Arjun Kumar', role: 'Startup Founder', rating: 5,
          text: 'Akhil understands digital marketing and knows how to approach the right audience. Highly satisfied with the overall experience.',
          img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face&auto=format&q=80' },
        { name: 'Sneha Thomas', role: 'Business Professional', rating: 5,
          text: 'The promotional designs were attractive and professional. The attention to detail made a real difference.',
          img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format&q=80' },
        { name: 'Vishnu Raj', role: 'Marketing Client', rating: 5,
          text: 'Excellent understanding of SEO and digital marketing. The suggestions were practical, clear, and useful.',
          img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format&q=80' },
        { name: 'Meera Joseph', role: 'Business Owner', rating: 5,
          text: 'A creative and dedicated digital marketer. I appreciated the communication, fresh ideas, and professional work.',
          img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face&auto=format&q=80' }
      ];

      // ===== DOM =====
      var track   = document.getElementById('carouselTrack');
      var wrapper = document.getElementById('carouselWrapper');
      var prevBtn = document.getElementById('prevBtn');
      var nextBtn = document.getElementById('nextBtn');
      var dotsEl  = document.getElementById('carouselDots');

      var AUTOPLAY_DELAY = 4500;
      var timer = null;
      var isTransitioning = false;

      var visibleCount = 3;
      var totalSlides  = 0;
      var currentSlide = 0;

      // ===== HELPERS =====
      function getVisibleCount() {
        var w = window.innerWidth;
        if (w <= 680) return 1;
        if (w <= 1024) return 2;
        return 3;
      }

      function chunk(arr, size) {
        var out = [];
        for (var i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
        return out;
      }

      function starsHTML(rating) {
        var html = '';
        for (var i = 0; i < 5; i++) {
          var cls = i < rating ? 'star' : 'star empty';
          html += '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
        }
        return html;
      }

      function createCard(r) {
        var a = document.createElement('article');
        a.className = 'testimonial-card';
        a.innerHTML =
          '<span class="quote-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.5A1.67 1.67 0 0 1 7.17 9.5V6zm10 0A5.17 5.17 0 0 0 12 11.17V18h6.83v-6.83H15.5a1.67 1.67 0 0 1 1.67-1.67V6z"/></svg></span>' +
          '<div class="stars" aria-label="' + r.rating + ' out of 5 stars">' + starsHTML(r.rating) + '</div>' +
          '<p class="testimonial-text">' + r.text + '</p>' +
          '<div class="reviewer">' +
            '<img class="reviewer-img" src="' + r.img + '" alt="' + r.name + '" width="50" height="50" loading="lazy">' +
            '<div class="reviewer-info">' +
              '<div class="reviewer-name">' + r.name + '</div>' +
              '<div class="reviewer-role">' + r.role + '</div>' +
            '</div>' +
          '</div>';
        return a;
      }

      function createSlide(group) {
        var s = document.createElement('div');
        s.className = 'carousel-slide';
        s.style.gridTemplateColumns = 'repeat(' + visibleCount + ', 1fr)';
        group.forEach(function (r) { s.appendChild(createCard(r)); });
        return s;
      }

      // ===== BUILD (init + resize) =====
      function build(keepSlide) {
        stopAutoplay();
        isTransitioning = false;
        track.classList.add('no-transition');

        visibleCount = getVisibleCount();
        var slidesData = chunk(reviews, visibleCount);
        totalSlides = slidesData.length;

        if (typeof keepSlide === 'number') {
          currentSlide = Math.max(0, Math.min(keepSlide, totalSlides - 1));
        } else {
          currentSlide = Math.max(0, Math.min(currentSlide, totalSlides - 1));
        }

        track.innerHTML = '';

        // Real slides
        slidesData.forEach(function (g) { track.appendChild(createSlide(g)); });

        // Clones for seamless loop
        var firstClone = createSlide(slidesData[0]);
        var lastClone  = createSlide(slidesData[totalSlides - 1]);
        firstClone.setAttribute('aria-hidden', 'true');
        lastClone.setAttribute('aria-hidden', 'true');
        track.insertBefore(lastClone, track.firstChild);
        track.appendChild(firstClone);

        // Dots
        dotsEl.innerHTML = '';
        for (var i = 0; i < totalSlides; i++) {
          (function (idx) {
            var d = document.createElement('button');
            d.className = 'dot' + (idx === currentSlide ? ' active' : '');
            d.setAttribute('role', 'tab');
            d.setAttribute('aria-label', 'Go to slide ' + (idx + 1));
            d.setAttribute('aria-selected', idx === currentSlide ? 'true' : 'false');
            d.addEventListener('click', function () {
              goTo(idx);
              restartAutoplay();
            });
            dotsEl.appendChild(d);
          })(i);
        }

        // Position instantly (physical index = logical + 1)
        track.style.transform = 'translateX(-' + ((currentSlide + 1) * 100) + '%)';
        updateDots(currentSlide);

        // Re-enable transitions and start autoplay
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            track.classList.remove('no-transition');
            isTransitioning = false;
            startAutoplay();
          });
        });
      }

      function updateDots(idx) {
        var dots = dotsEl.querySelectorAll('.dot');
        for (var i = 0; i < dots.length; i++) {
          var active = (i === idx);
          dots[i].classList.toggle('active', active);
          dots[i].setAttribute('aria-selected', active ? 'true' : 'false');
        }
      }

      // ===== SLIDE TO (with wrap handling) =====
      function goTo(target, isManual) {
        if (isTransitioning) return;
        isTransitioning = true;

        // Normalize
        if (target < 0) target = totalSlides - 1;
        if (target >= totalSlides) target = 0;

        // Detect direction for clone-snap
        var forwardPastEnd  = (target === 0 && currentSlide === totalSlides - 1);
        var backwardPastStart = (target === totalSlides - 1 && currentSlide === 0);

        currentSlide = target;
        track.classList.remove('no-transition');
        track.style.transform = 'translateX(-' + ((target + 1) * 100) + '%)';
        updateDots(target);

        setTimeout(function () {
          // After animation, snap if we landed on a clone
          if (forwardPastEnd) {
            track.classList.add('no-transition');
            track.style.transform = 'translateX(-100%)';
            void track.offsetWidth;
            track.classList.remove('no-transition');
          } else if (backwardPastStart) {
            track.classList.add('no-transition');
            track.style.transform = 'translateX(-' + (totalSlides * 100) + '%)';
            void track.offsetWidth;
            track.classList.remove('no-transition');
          }
          isTransitioning = false;
        }, 580);
      }

      // ===== NEXT / PREV =====
      function next() {
        if (isTransitioning) return;
        isTransitioning = true;

        // If on last real slide, animate to first clone then snap
        if (currentSlide === totalSlides - 1) {
          track.classList.remove('no-transition');
          track.style.transform = 'translateX(-' + ((totalSlides + 1) * 100) + '%)';

          setTimeout(function () {
            track.classList.add('no-transition');
            track.style.transform = 'translateX(-100%)';
            void track.offsetWidth;
            track.classList.remove('no-transition');
            currentSlide = 0;
            updateDots(0);
            isTransitioning = false;
          }, 580);
        } else {
          currentSlide++;
          track.classList.remove('no-transition');
          track.style.transform = 'translateX(-' + ((currentSlide + 1) * 100) + '%)';
          updateDots(currentSlide);
          setTimeout(function () { isTransitioning = false; }, 580);
        }
      }

      function prev() {
        if (isTransitioning) return;
        isTransitioning = true;

        // If on first real slide, animate to last clone then snap
        if (currentSlide === 0) {
          track.classList.remove('no-transition');
          track.style.transform = 'translateX(0%)';

          setTimeout(function () {
            track.classList.add('no-transition');
            track.style.transform = 'translateX(-' + (totalSlides * 100) + '%)';
            void track.offsetWidth;
            track.classList.remove('no-transition');
            currentSlide = totalSlides - 1;
            updateDots(currentSlide);
            isTransitioning = false;
          }, 580);
        } else {
          currentSlide--;
          track.classList.remove('no-transition');
          track.style.transform = 'translateX(-' + ((currentSlide + 1) * 100) + '%)';
          updateDots(currentSlide);
          setTimeout(function () { isTransitioning = false; }, 580);
        }
      }

      // ===== AUTOPLAY =====
      function startAutoplay() {
        stopAutoplay();
        timer = setInterval(function () {
          if (!isTransitioning) next();
        }, AUTOPLAY_DELAY);
      }

      function stopAutoplay() {
        if (timer) { clearInterval(timer); timer = null; }
      }

      function restartAutoplay() {
        stopAutoplay();
        startAutoplay();
      }

      // ===== EVENTS =====
      prevBtn.addEventListener('click', function () { prev(); restartAutoplay(); });
      nextBtn.addEventListener('click', function () { next(); restartAutoplay(); });

      wrapper.addEventListener('mouseenter', stopAutoplay);
      wrapper.addEventListener('mouseleave', startAutoplay);
      wrapper.addEventListener('touchstart', stopAutoplay, { passive: true });
      wrapper.addEventListener('touchend', startAutoplay, { passive: true });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stopAutoplay(); else startAutoplay();
      });

      // Resize rebuild
      var lastCount = getVisibleCount();
      var resizeTimer = null;
      window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          var newCount = getVisibleCount();
          if (newCount !== lastCount) {
            lastCount = newCount;
            var firstReview = currentSlide * visibleCount;
            var newSlide = Math.floor(firstReview / newCount);
            build(newSlide);
          }
        }, 180);
      });

      // ===== INIT =====
      function init() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          build(0);
          stopAutoplay();
        } else {
          build(0);
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
      } else {
        init();
      }
    })();
  

/* ===== FAQ ===== */
    (function () {
      'use strict';

      var faqItems = document.querySelectorAll('.faq-item');

      function closeItem(item) {
        item.classList.remove('active');
        var btn = item.querySelector('.faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }

      function openItem(item) {
        item.classList.add('active');
        var btn = item.querySelector('.faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      }

      faqItems.forEach(function (item) {
        var btn = item.querySelector('.faq-question');
        if (!btn) return;

        btn.addEventListener('click', function () {
          var isActive = item.classList.contains('active');

          // Close all items first (only one open at a time)
          faqItems.forEach(function (other) {
            if (other !== item) closeItem(other);
          });

          // Toggle the clicked one
          if (isActive) {
            closeItem(item);
          } else {
            openItem(item);
          }
        });
      });
    })();
  

/* ===== CONTACT ===== */
    (function () {
      'use strict';

      /* ==========================================================
         CONFIGURATION — update these values
         ========================================================== */
      var WHATSAPP_NUMBER = '919089373128';        // Country code 91 + number, no + or spaces
      var INSTAGRAM_URL   = 'YOUR_INSTAGRAM_URL';  // e.g. 'https://instagram.com/yourhandle'
      var LINKEDIN_URL    = 'YOUR_LINKEDIN_URL';   // e.g. 'https://linkedin.com/in/yourhandle'
      var FACEBOOK_URL    = 'YOUR_FACEBOOK_URL';   // e.g. 'https://facebook.com/yourhandle'
      var X_URL           = 'YOUR_X_PROFILE_URL';  // e.g. 'https://x.com/yourhandle'

      /* ==========================================================
         APPLY SOCIAL LINKS from config
         ========================================================== */
      var instagramLink = document.getElementById('instagramLink');
      var linkedinLink  = document.getElementById('linkedinLink');
      var facebookLink  = document.getElementById('facebookLink');
      var xLink         = document.getElementById('xLink');

      if (instagramLink && INSTAGRAM_URL && INSTAGRAM_URL !== 'YOUR_INSTAGRAM_URL') {
        instagramLink.href = INSTAGRAM_URL;
      }
      if (linkedinLink && LINKEDIN_URL && LINKEDIN_URL !== 'YOUR_LINKEDIN_URL') {
        linkedinLink.href = LINKEDIN_URL;
      }
      if (facebookLink && FACEBOOK_URL && FACEBOOK_URL !== 'YOUR_FACEBOOK_URL') {
        facebookLink.href = FACEBOOK_URL;
      }
      if (xLink && X_URL && X_URL !== 'YOUR_X_PROFILE_URL') {
        xLink.href = X_URL;
      }

      /* ==========================================================
         FORM VALIDATION + WHATSAPP INTEGRATION
         ========================================================== */
      var form = document.getElementById('contactForm');
      var fullNameInput  = document.getElementById('fullName');
      var phoneInput     = document.getElementById('phoneNumber');
      var emailInput     = document.getElementById('emailAddress');

      var fullNameError  = document.getElementById('fullNameError');
      var phoneError     = document.getElementById('phoneNumberError');
      var emailError     = document.getElementById('emailAddressError');

      // Email regex
      var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      // Phone: digits, spaces, +, -, () and 7–20 chars
      var PHONE_REGEX = /^[\d\s\+\-\(\)]{7,20}$/;

      function showError(input, errorEl, message) {
        input.classList.add('error');
        errorEl.textContent = message;
        errorEl.classList.add('visible');
      }

      function clearError(input, errorEl) {
        input.classList.remove('error');
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
      }

      // Clear errors as user types
      fullNameInput.addEventListener('input', function () {
        clearError(fullNameInput, fullNameError);
      });
      phoneInput.addEventListener('input', function () {
        clearError(phoneInput, phoneError);
      });
      emailInput.addEventListener('input', function () {
        clearError(emailInput, emailError);
      });

      function validateForm() {
        var valid = true;

        // Name
        var name = fullNameInput.value.trim();
        if (name.length < 2) {
          showError(fullNameInput, fullNameError, 'Please enter your full name (at least 2 characters).');
          valid = false;
        } else {
          clearError(fullNameInput, fullNameError);
        }

        // Phone
        var phone = phoneInput.value.trim();
        if (!PHONE_REGEX.test(phone) || phone.replace(/\D/g, '').length < 7) {
          showError(phoneInput, phoneError, 'Please enter a valid phone number.');
          valid = false;
        } else {
          clearError(phoneInput, phoneError);
        }

        // Email
        var email = emailInput.value.trim();
        if (!EMAIL_REGEX.test(email)) {
          showError(emailInput, emailError, 'Please enter a valid email address.');
          valid = false;
        } else {
          clearError(emailInput, emailError);
        }

        return valid;
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();

        if (!validateForm()) {
          var firstError = form.querySelector('.form-input.error');
          if (firstError) firstError.focus();
          return;
        }

        // Collect values
        var name  = fullNameInput.value.trim();
        var phone = phoneInput.value.trim();
        var email = emailInput.value.trim();

        // Build WhatsApp message
        var message =
          'Hello Akhil! I would like to get in touch.\n\n' +
          'Name: ' + name + '\n' +
          'Phone: ' + phone + '\n' +
          'Email: ' + email + '\n\n' +
          "I'm interested in discussing a project with you.";

        // URL-encode
        var encodedMessage = encodeURIComponent(message);

        // Build WhatsApp URL
        var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodedMessage;

        // Open WhatsApp in a new tab
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    })();
  

/* ===== FOOTER ===== */
    (function () {
      'use strict';

      /* ==========================================================
         CONFIGURATION — update these social URLs
         ========================================================== */
      var INSTAGRAM_URL = 'YOUR_INSTAGRAM_URL';
      var LINKEDIN_URL  = 'YOUR_LINKEDIN_URL';
      var FACEBOOK_URL  = 'YOUR_FACEBOOK_URL';
      var X_URL         = 'YOUR_X_PROFILE_URL';

      /* Apply social links from config if provided */
      var ig = document.getElementById('footerInstagram');
      var li = document.getElementById('footerLinkedin');
      var fb = document.getElementById('footerFacebook');
      var x  = document.getElementById('footerX');

      if (ig && INSTAGRAM_URL && INSTAGRAM_URL !== 'YOUR_INSTAGRAM_URL') ig.href = INSTAGRAM_URL;
      if (li && LINKEDIN_URL && LINKEDIN_URL !== 'YOUR_LINKEDIN_URL') li.href = LINKEDIN_URL;
      if (fb && FACEBOOK_URL && FACEBOOK_URL !== 'YOUR_FACEBOOK_URL') fb.href = FACEBOOK_URL;
      if (x && X_URL && X_URL !== 'YOUR_X_PROFILE_URL') x.href = X_URL;

      /* ==========================================================
         SMOOTH SCROLL for quick links (respects reduced motion)
         ========================================================== */
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var scrollBehavior = reduceMotion ? 'auto' : 'smooth';

      document.querySelectorAll('.quick-link, .brand-logo').forEach(function (link) {
        link.addEventListener('click', function (e) {
          var href = this.getAttribute('href');
          if (!href || href.charAt(0) !== '#') return;

          var target = document.querySelector(href);
          if (!target) return;

          e.preventDefault();
          target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });

          // Update URL hash without jump
          if (history.pushState) {
            history.pushState(null, null, href);
          }
        });
      });

      /* ==========================================================
         BACK TO TOP button — show after scroll, smooth scroll
         ========================================================== */
      var backToTop = document.getElementById('backToTop');
      var scrollThreshold = 300;

      function updateBackToTop() {
        if (window.scrollY > scrollThreshold) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      }

      window.addEventListener('scroll', updateBackToTop, { passive: true });
      updateBackToTop(); // initial state

      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: scrollBehavior });
      });
    })();
  
