/**
 * Prachi Sharad Bele - Portfolio Scripts
 * Pure Vanilla JavaScript implementation
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. SCROLL REVEAL ANIMATION OBSERVER
  // ==========================================================================
  const initScrollReveal = () => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.05,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    const observeAllReveals = () => {
      const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger'
      );
      revealElements.forEach((element) => {
        if (!element.classList.contains('active')) {
          revealObserver.observe(element);
        }
      });
    };

    observeAllReveals();
    setTimeout(observeAllReveals, 100);
  };

  // ==========================================================================
  // 2. NAVBAR SCROLL & ACTIVE SECTION SCROLLSPY
  // ==========================================================================
  const initNavbar = () => {
    const navbar = document.querySelector('.navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
      if (!navbar) return;

      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      const scrollPosition = window.scrollY + 140;
      const sections = document.querySelectorAll('section, header');
      let currentId = 'home';

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          currentId = section.getAttribute('id') || 'home';
        }
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 15) {
        currentId = 'contact';
      }

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        if (href === `#${currentId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Mobile Navigation Drawer Toggle
    if (mobileToggle && navLinksContainer) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = navLinksContainer.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

        // Toggle Hamburger vs Close Icon SVG
        mobileToggle.innerHTML = isOpen
          ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
             </svg>`
          : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
             </svg>`;
      });

      // Close mobile menu when clicking any nav link
      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          navLinksContainer.classList.remove('open');
          mobileToggle.setAttribute('aria-expanded', 'false');
          mobileToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
           </svg>`;
        });
      });
    }
  };

  // ==========================================================================
  // 3. IDE TERMINAL TYPEWRITER ANIMATION
  // ==========================================================================
  const initTypewriter = () => {
    const consoleTextElem = document.getElementById('typewriter-text');
    if (!consoleTextElem) return;

    const LOGS = [
      'Initialised developer environment...',
      'DYP-CET credentials verified.',
      'Connecting Firebase & Database services...',
      'UrbanEye AI assignment ready.',
      'LunaTrack Android modules loaded.',
      'RuralLink local directory synced.',
      'Status: Ready to collaborate!',
    ];

    let currentLogIdx = 0;
    let displayText = '';
    let isDeleting = false;

    const typeLoop = () => {
      const currentFullStr = LOGS[currentLogIdx];

      if (!isDeleting) {
        if (displayText !== currentFullStr) {
          displayText = currentFullStr.substring(0, displayText.length + 1);
          consoleTextElem.textContent = displayText;
          setTimeout(typeLoop, 40 + Math.random() * 30);
        } else {
          setTimeout(() => {
            isDeleting = true;
            typeLoop();
          }, 2400);
        }
      } else {
        if (displayText !== '') {
          displayText = currentFullStr.substring(0, displayText.length - 1);
          consoleTextElem.textContent = displayText;
          setTimeout(typeLoop, 20);
        } else {
          isDeleting = false;
          currentLogIdx = (currentLogIdx + 1) % LOGS.length;
          setTimeout(typeLoop, 20);
        }
      }
    };

    typeLoop();
  };

  // ==========================================================================
  // 4. SKILLS TAB FILTERING
  // ==========================================================================
  const initSkillsFilter = () => {
    const tabBtns = document.querySelectorAll('.skill-tab-btn');
    const skillItems = document.querySelectorAll('.skill-matrix-item');

    if (!tabBtns.length || !skillItems.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');

        // Update active tab button state
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter skills
        let visibleIdx = 0;
        skillItems.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          if (category === 'All' || itemCat === category) {
            item.style.display = 'flex';
            item.style.setProperty('--stagger-delay', `${(visibleIdx % 10) * 0.05}s`);
            item.classList.add('active');
            visibleIdx++;
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  };

  // ==========================================================================
  // 5. EXPERIENCE ACCORDION
  // ==========================================================================
  const initAccordion = () => {
    const accordionButtons = document.querySelectorAll('.exp-header-button');

    accordionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const card = button.closest('.exp-accordion-card');
        const isOpen = card.classList.contains('open');

        // Close all cards first (accordion style)
        document.querySelectorAll('.exp-accordion-card').forEach((c) => {
          c.classList.remove('open');
          const btn = c.querySelector('.exp-header-button');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        // Toggle clicked card
        if (!isOpen) {
          card.classList.add('open');
          button.setAttribute('aria-expanded', 'true');
        }
      });
    });
  };

  // ==========================================================================
  // 6. CERTIFICATE LIGHTBOX MODAL
  // ==========================================================================
  const initLightbox = () => {
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxOrg = document.getElementById('lightbox-org');
    const closeBtn = document.getElementById('lightbox-close');

    if (!lightboxModal) return;

    const openLightbox = (src, title, org) => {
      lightboxImg.src = src;
      lightboxImg.alt = title;
      lightboxTitle.textContent = title;
      lightboxOrg.textContent = org;
      lightboxModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightboxModal.style.display = 'none';
      lightboxImg.src = '';
      document.body.style.overflow = '';
    };

    // Attach click handlers to triggers
    document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const src = trigger.getAttribute('data-img');
        const title = trigger.getAttribute('data-title');
        const org = trigger.getAttribute('data-org');
        if (src) openLightbox(src, title, org);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.style.display === 'flex') {
        closeLightbox();
      }
    });
  };

  // ==========================================================================
  // 7. CONTACT FORM VALIDATION & SUBMISSION
  // ==========================================================================
  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const feedbackElem = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('submit-btn');

    if (!form) return;

    const validateEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    };

    const setFeedback = (message, type) => {
      if (!feedbackElem) return;
      feedbackElem.textContent = message;
      feedbackElem.className = `form-feedback ${type}`;
      feedbackElem.style.display = 'block';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name) {
        setFeedback('Please enter your full name.', 'error');
        return;
      }

      if (!email) {
        setFeedback('Please enter your email address.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        setFeedback('Please enter a valid email address.', 'error');
        return;
      }

      if (!message) {
        setFeedback('Please enter your message details.', 'error');
        return;
      }

      // Disable button & update label
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.querySelector('span').textContent = 'Sending Message...';
      }

      setFeedback('', '');

      // Check if browsing directly via local file:// protocol
      if (window.location.protocol === 'file:') {
        setFeedback(
          'Note: Web forms require running via a web server (e.g. VS Code Live Server, http://localhost:3000, or deployed at https://prachibele.vercel.app/). Please open this site via a web server to deliver messages directly to prachibele8@gmail.com.',
          'error'
        );
        console.warn('Contact Form Notice: Browsing as file:// protocol. Web form AJAX requests require an http:// or https:// web server context.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.querySelector('span').textContent = 'Send Message';
        }
        return;
      }

      try {
        const payload = {
          name: name,
          email: email,
          _subject: subject || `Portfolio Contact Message from ${name}`,
          message: message,
          _captcha: 'false',
          _template: 'table'
        };

        const response = await fetch('https://formsubmit.co/ajax/prachibele8@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (response.ok && (result.success === 'true' || result.success === true)) {
          setFeedback('Thank you! Your message has been sent successfully.', 'success');
          form.reset();
        } else if (result.message && result.message.toLowerCase().includes('activate')) {
          setFeedback(
            'Form submitted! FormSubmit sent a 1-time activation link to prachibele8@gmail.com. Please open your Gmail inbox and click "Activate Form" once to enable instant email delivery.',
            'success'
          );
          console.info('FormSubmit Activation Pending:', result);
          form.reset();
        } else {
          const errMsg = result.message || 'Failed to send message. Please try again or email prachibele8@gmail.com directly.';
          setFeedback(errMsg, 'error');
          console.error('Contact Form Submission Error:', result);
        }
      } catch (error) {
        setFeedback(
          'An unexpected network error occurred while sending your message. Please check your connection or email prachibele8@gmail.com directly.',
          'error'
        );
        console.error('Contact Form Network Exception:', error);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.querySelector('span').textContent = 'Send Message';
        }
      }
    });
  };

  // ==========================================================================
  // 8. BACK TO TOP SMOOTH SCROLL
  // ==========================================================================
  const initBackToTop = () => {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) return;

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  };

  // Initialize all module functions
  initScrollReveal();
  initNavbar();
  initTypewriter();
  initSkillsFilter();
  initAccordion();
  initLightbox();
  initContactForm();
  initBackToTop();
});
