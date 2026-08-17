/**
 * Shree Govinda Dahi Handi Mandal — Interactive Application Logic
 * Standard JavaScript with zero external runtime dependencies.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileDrawer();
  initScrollSpy();
  initCounterAnimation();
  initGovindaTable();
  initLiveDashboard();
  initGalleryFilterAndLightbox();
  initJoinModal();
  initContactForm();
});

/* ==========================================================================
   1. Navbar Scroll Effect
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   2. Mobile Drawer Navigation
   ========================================================================== */
function initMobileDrawer() {
  const mobileToggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileDrawerOverlay');
  const closeBtn = document.getElementById('mobileDrawerClose');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!mobileToggle || !drawer || !overlay) return;

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  mobileToggle.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   3. ScrollSpy Active Link Indicator
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   4. Animated Number Counters
   ========================================================================== */
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-counter'), 10);
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 1500;
          const stepTime = Math.abs(Math.floor(duration / target));

          const timer = setInterval(() => {
            count += Math.ceil(target / 40);
            if (count >= target) {
              counter.textContent = target + suffix;
              clearInterval(timer);
            } else {
              counter.textContent = count + suffix;
            }
          }, stepTime > 0 ? stepTime : 20);
        });
      }
    });
  }, { threshold: 0.3 });

  const aboutSection = document.getElementById('about');
  if (aboutSection) observer.observe(aboutSection);
}

/* ==========================================================================
   5. Govinda Pathaks Search & Filter Table
   ========================================================================== */
const govindaTeamsData = [
  { name: 'Shivaji Govinda Pathak', area: 'Kolhapur Central', members: '120+', status: 'Champion', rank: 'Tier 1' },
  { name: 'Yuva Shakti Govinda', area: 'Rajarampuri', members: '95+', status: 'Ready', rank: 'Tier 1' },
  { name: 'Kolhapur Warriors', area: 'Tarabai Park', members: '110+', status: 'Champion', rank: 'Tier 1' },
  { name: 'Mavla Govinda Pathak', area: 'Bindu Chowk', members: '85+', status: 'Ready', rank: 'Tier 2' },
  { name: 'Jai Maharashtra Govinda', area: 'Mangalwar Peth', members: '100+', status: 'Ready', rank: 'Tier 1' },
  { name: 'Om Sai Govinda Pathak', area: 'Ichalkaranji', members: '80+', status: 'Registered', rank: 'Tier 2' },
  { name: 'Sahyadri Govinda Pathak', area: 'Panhala', members: '90+', status: 'Ready', rank: 'Tier 2' },
  { name: 'Tarun Bharat Govinda', area: 'Shahupuri', members: '105+', status: 'Champion', rank: 'Tier 1' },
  { name: 'Veer Sambhaji Pathak', area: 'Laxmipuri', members: '75+', status: 'Registered', rank: 'Tier 3' }
];

function initGovindaTable() {
  const tableBody = document.getElementById('teamsTableBody');
  const searchInput = document.getElementById('pathakSearchInput');
  const filterPills = document.querySelectorAll('.pathak-filter-pill');

  if (!tableBody) return;

  let currentCategory = 'all';

  function renderTable(filterText = '', category = 'all') {
    tableBody.innerHTML = '';

    const filtered = govindaTeamsData.filter(team => {
      const matchesText = team.name.toLowerCase().includes(filterText.toLowerCase()) ||
                          team.area.toLowerCase().includes(filterText.toLowerCase());
      
      let matchesCategory = true;
      if (category === 'champion') matchesCategory = team.status === 'Champion';
      if (category === 'tier1') matchesCategory = team.rank === 'Tier 1';
      if (category === 'ready') matchesCategory = team.status === 'Ready' || team.status === 'Champion';

      return matchesText && matchesCategory;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">
            No Govinda Pathak found matching your criteria.
          </td>
        </tr>
      `;
      return;
    }

    filtered.forEach(team => {
      const tr = document.createElement('tr');

      let badgeClass = 'registered';
      if (team.status === 'Champion') badgeClass = 'champion';
      if (team.status === 'Ready') badgeClass = 'ready';

      const initial = team.name.charAt(0);

      tr.innerHTML = `
        <td>
          <div class="team-name-cell">
            <div class="team-avatar">${initial}</div>
            <div>
              <div style="font-weight:700; color:var(--text-primary);">${team.name}</div>
              <div style="font-size:0.75rem; color:var(--text-muted);">${team.area}</div>
            </div>
          </div>
        </td>
        <td>${team.area}</td>
        <td><strong style="color:var(--text-primary);">${team.members}</strong> Govindas</td>
        <td>
          <span class="status-badge ${badgeClass}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="8"/>
            </svg>
            ${team.status}
          </span>
        </td>
        <td><span style="font-weight:600; color:var(--text-primary);">${team.rank}</span></td>
      `;
      tableBody.appendChild(tr);
    });
  }

  // Initial render
  renderTable();

  // Search input listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderTable(e.target.value, currentCategory);
    });
  }

  // Filter Pills listener
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-filter') || 'all';
      renderTable(searchInput ? searchInput.value : '', currentCategory);
    });
  });
}

/* ==========================================================================
   6. Live Event Dashboard Controller
   ========================================================================== */
function initLiveDashboard() {
  const registeredElem = document.getElementById('liveRegisteredCount');
  const handisElem = document.getElementById('liveHandisCount');
  const progressBar = document.getElementById('liveProgressBar');
  const progressText = document.getElementById('liveProgressText');
  const simBreakBtn = document.getElementById('simBreakBtn');

  if (!simBreakBtn || !handisElem) return;

  let handisCompleted = 8;
  const totalHandis = 12;

  simBreakBtn.addEventListener('click', () => {
    if (handisCompleted < totalHandis) {
      handisCompleted++;
      handisElem.textContent = handisCompleted;
      
      const percentage = Math.round((handisCompleted / totalHandis) * 100);
      if (progressBar) progressBar.style.width = `${percentage}%`;
      if (progressText) progressText.textContent = `${percentage}% (${handisCompleted}/${totalHandis})`;

      showToast(`🏆 Handi #${handisCompleted} broken by Govinda Pathak!`);
    } else {
      showToast(`🎉 All ${totalHandis} Handis for Dahi Handi 2026 completed!`);
    }
  });
}

/* ==========================================================================
   7. Gallery Filtering & Lightbox Modal
   ========================================================================== */
function initGalleryFilterAndLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const filterPills = document.querySelectorAll('.gallery-filter-pill');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxClose = document.getElementById('lightboxClose');

  if (!galleryItems.length) return;

  // Filter functionality
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const cat = pill.getAttribute('data-gallery-filter');

      galleryItems.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        if (cat === 'all' || itemCat === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox opening
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.getAttribute('data-caption') || 'Dahi Handi Mandal Celebration';
      const tag = item.getAttribute('data-tag') || 'Gallery';

      if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        if (lightboxTag) lightboxTag.textContent = tag;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close Lightbox
  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
}

/* ==========================================================================
   8. "Join Our Mandal" Modal Window
   ========================================================================== */
function initJoinModal() {
  const joinBtns = document.querySelectorAll('.trigger-join-modal');
  const modal = document.getElementById('joinModal');
  const modalClose = document.getElementById('joinModalClose');
  const modalTabs = document.querySelectorAll('.modal-tab');
  const modalForm = document.getElementById('joinModalForm');
  const roleInput = document.getElementById('modalRoleInput');

  if (!modal) return;

  joinBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const role = btn.getAttribute('data-role') || 'Govinda';
      setModalRole(role);
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function setModalRole(role) {
    modalTabs.forEach(tab => {
      if (tab.getAttribute('data-role-tab') === role) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
    if (roleInput) roleInput.value = role;
  }

  modalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const role = tab.getAttribute('data-role-tab');
      setModalRole(role);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const role = roleInput ? roleInput.value : 'Member';
      modal.classList.remove('open');
      document.body.style.overflow = '';
      showToast(`✅ Registration submitted successfully as ${role}!`);
      modalForm.reset();
    });
  }
}

/* ==========================================================================
   9. Contact Form Handling
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('mainContactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('📩 Message sent! Our Mandal representative will contact you soon.');
    contactForm.reset();
  });
}

/* ==========================================================================
   10. Toast Notification System
   ========================================================================== */
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 300ms ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
