// Editorial Tech Journal - Interactivity

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Scroll Progress & Sticky Header System
  // ==========================================
  const scrollProgress = document.getElementById('scroll-progress');
  const mainHeader = document.getElementById('main-header');
  
  const updateScrollAndHeader = () => {
    const scrollY = window.scrollY;
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    
    // 1. Progress Bar Update
    if (totalScroll > 0) {
      const scrollPercent = (scrollY / totalScroll) * 100;
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // 2. Sticky Class Toggle for Premium Shadows
    if (scrollY > 20) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateScrollAndHeader);
  updateScrollAndHeader(); // Initial run


  // ==========================================
  // 2. Sliding Nav Underline/Indicator System
  // ==========================================
  const navIndicator = document.getElementById('nav-indicator');
  const desktopNavLinks = document.querySelectorAll('.nav-links-wrapper .nav-link');
  let currentActiveLink = document.querySelector('.nav-links-wrapper .nav-link.active');

  const updateNavIndicator = (activeElement) => {
    if (!activeElement || !navIndicator) return;
    
    const offsetLeft = activeElement.offsetLeft;
    const width = activeElement.offsetWidth;
    
    // Set position and dimensions of sliding background
    navIndicator.style.left = `${offsetLeft}px`;
    navIndicator.style.width = `${width}px`;
  };

  // Bind click listeners for instant indicator slider movement
  desktopNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      desktopNavLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
      currentActiveLink = link;
      updateNavIndicator(link);
    });
  });

  // Handle Resize recalculation
  window.addEventListener('resize', () => {
    updateNavIndicator(currentActiveLink);
  });

  // Initial trigger delay to allow font widths to stabilize
  setTimeout(() => {
    updateNavIndicator(currentActiveLink);
  }, 100);


  // ==========================================
  // 3. Smooth Scrolling Logic
  // ==========================================
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, .logo');

  allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      
      // Only handle anchor elements targeting IDs
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          // Close mobile menu first if open
          closeMobileMenu();

          // Scroll to target element with custom offsets
          const headerOffset = 100;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });


  // ==========================================
  // 4. Active Section Tracker (Intersection Observer)
  // ==========================================
  const sections = document.querySelectorAll('section[id], div[id]');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-120px 0px -60% 0px',
    threshold: 0
  };

  const sectionObserverCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Find corresponding link in Desktop and Mobile
        desktopNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            currentActiveLink = link;
            updateNavIndicator(link);
          } else {
            link.classList.remove('active');
          }
        });

        mobileNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const sectionObserver = new IntersectionObserver(sectionObserverCallback, observerOptions);
  sections.forEach(section => sectionObserver.observe(section));


  // ==========================================
  // 5. Mobile Navigation Menu Toggle & Events
  // ==========================================
  const mobileToggleBtn = document.getElementById('mobile-toggle');
  const mobileDropdown = document.getElementById('mobile-dropdown');

  const toggleMobileMenu = () => {
    mobileToggleBtn.classList.toggle('open');
    mobileDropdown.classList.toggle('open');
  };

  const closeMobileMenu = () => {
    if (mobileToggleBtn) mobileToggleBtn.classList.remove('open');
    if (mobileDropdown) mobileDropdown.classList.remove('open');
  };

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', toggleMobileMenu);
  }

  // Close when window resized beyond mobile view
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });


  // ==========================================
  // 6. Interactive Spotlight & Parallax Reactions
  // ==========================================
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const spotlight = document.getElementById('editorial-spotlight');
  const parallaxElements = document.querySelectorAll('.parallax-element');

  if (isFinePointer && spotlight) {
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Move soft spotlight follower
      spotlight.style.left = `${mouseX}px`;
      spotlight.style.top = `${mouseY}px`;
      
      // Subtle Hero elements parallax shifts
      const percentX = (mouseX / window.innerWidth - 0.5);
      const percentY = (mouseY / window.innerHeight - 0.5);
      
      parallaxElements.forEach(element => {
        const speed = parseFloat(element.getAttribute('data-speed')) || 1;
        const shiftX = percentX * 30 * speed;
        const shiftY = percentY * 30 * speed;
        
        element.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
      });
    });
  }


  // ==========================================
  // 7. Dynamic Image Reveal & Section Scroll Reveal
  // ==========================================
  const imageRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal-mask').forEach(mask => {
    imageRevealObserver.observe(mask);
  });

  // Section Scroll reveal stagger setups
  const gridCards = document.querySelectorAll('#blog-posts-grid .post-card');
  gridCards.forEach((card, index) => {
    card.classList.add('reveal-on-scroll');
    card.classList.add(`stagger-${(index % 3) + 1}`);
  });

  const scrollRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal-on-scroll').forEach(element => {
    scrollRevealObserver.observe(element);
  });


  // ==========================================
  // 8. Expandable Editorial Timeline (Sidebar)
  // ==========================================
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  if (timelineItems.length > 0) {
    // Set first item active on load
    timelineItems[0].classList.add('active');
    
    timelineItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        timelineItems.forEach(t => t.classList.remove('active'));
        item.classList.add('active');
      });
    });
  }


  // ==========================================
  // 9. Subject Filtering (UI & Logic)
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sidebarCategoryLinks = document.querySelectorAll('.category-item');
  const blogPosts = document.querySelectorAll('.post-card');

  const filterCategory = (category) => {
    filterBtns.forEach(btn => {
      if (btn.getAttribute('data-category') === category) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    let visibleIndex = 0;
    blogPosts.forEach(post => {
      const postCategory = post.getAttribute('data-category');
      
      if (category === 'all' || postCategory === category) {
        post.style.display = 'flex';
        post.className = post.className.replace(/stagger-\d/g, '').trim();
        post.classList.add(`stagger-${(visibleIndex % 3) + 1}`);
        visibleIndex++;
        
        void post.offsetWidth;
        post.style.opacity = '1';
        post.style.transform = 'scale(1) translateY(0)';
      } else {
        post.style.opacity = '0';
        post.style.transform = 'scale(0.98) translateY(10px)';
        setTimeout(() => {
          if (post.style.opacity === '0') {
            post.style.display = 'none';
          }
        }, 300);
      }
    });
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedCat = btn.getAttribute('data-category');
      filterCategory(selectedCat);
    });
  });

  sidebarCategoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedCat = link.getAttribute('data-target-category');
      filterCategory(selectedCat);
      
      const filterSection = document.querySelector('.filter-section');
      if (filterSection) {
        filterSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ==========================================
  // 10. Featured Statistics Count-Up Timer
  // ==========================================
  const statsSection = document.getElementById('stats-section');
  const statNumbers = document.querySelectorAll('.stat-num');
  let countTriggered = false;

  const countUp = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target')) || 0;
      const duration = 1500; // 1.5 seconds count timer
      const frameRate = 1000 / 60; // 60fps
      const totalFrames = Math.round(duration / frameRate);
      let frame = 0;

      const increment = () => {
        frame++;
        const progress = frame / totalFrames;
        // Ease-out quad formula
        const easeVal = progress * (2 - progress);
        const currentVal = Math.round(easeVal * target);
        
        stat.textContent = currentVal;
        
        if (frame < totalFrames) {
          requestAnimationFrame(increment);
        } else {
          stat.textContent = target; // Ensure exact final value
        }
      };
      
      increment();
    });
  };

  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countTriggered) {
          countUp();
          countTriggered = true;
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    statsObserver.observe(statsSection);
  }


  // ==========================================
  // 11. Newsletter Signup Action
  // ==========================================
  const newsletterForm = document.getElementById('sidebar-newsletter');
  const newsletterStatus = document.getElementById('newsletter-status');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter-input');
      const email = input.value.trim();

      if (email) {
        const button = newsletterForm.querySelector('.newsletter-submit-btn');
        const originalText = button.textContent;
        button.textContent = 'Subscribing...';
        button.disabled = true;

        setTimeout(() => {
          button.textContent = 'Subscribed!';
          button.style.background = '#557A55';
          button.style.borderColor = '#557A55';
          
          newsletterStatus.textContent = 'Welcome aboard! Check your inbox soon.';
          newsletterStatus.className = 'newsletter-message success';
          
          input.value = '';
          
          setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.borderColor = '';
            button.disabled = false;
            newsletterStatus.style.opacity = '0';
          }, 4000);
          
        }, 1200);
      }
    });
  }

});
