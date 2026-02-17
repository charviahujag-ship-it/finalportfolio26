
/**
 * Charvi Ahuja — Portfolio Controller (Vanilla JS)
 */

// Data Store for Detailed Case Studies
const projectArchive = {
  "loom-study": {
    title: "The Loom Study",
    description: "A rhythmic exploration of hand-loom geometry translated into a generative identity system.",
    longDescription: "The Loom Study is an experimental typographic project that bridges the gap between traditional textile weaving and modern generative design. By analyzing the mathematical patterns found in traditional Indian looms, we developed a variable typeface that shifts its weight and width based on grid-based 'weaving' parameters.",
    image: "https://i.ibb.co/bgx89BHP/spider-typo-3-final.png",
    process: [
      { image: "https://i.ibb.co/bgx89BHP/spider-typo-3-final.png", caption: "Deconstruction of the modular geometric system." },
      { image: "https://i.ibb.co/nq2hYK0b/spider-typo-1-1.png", caption: "Grid systems derived from loom mechanics." },
      { image: "https://i.ibb.co/jvBNrrrS/o1.jpg", caption: "Testing variable font interpolation." }
    ]
  },
  "void-identity": {
    title: "Void Identity",
    description: "Visualizing silence through subtractive design and weightless motion principles.",
    longDescription: "Void is a conceptual brand identity for a contemporary art space focused on minimalism. The design language uses negative space as a primary communicative tool. The motion design focuses on 'weightless' transitions, where elements emerge from nothingness and dissolve back into the canvas.",
    image: "https://i.ibb.co/pjMYbwqw/image-1-2.jpg",
    process: [
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Organic texture mapping and silhouette study." },
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Kinetic behavior based on natural forms." }
    ]
  },
  "system-24": {
    title: "System 24",
    description: "A high-precision interface designed for complex creative workflows and technical mastery.",
    longDescription: "System 24 is a comprehensive design system for a high-performance creative tool. It emphasizes clarity, density, and modularity. Every pixel was scrutinized to ensure that the interface supports, rather than distracts from, the creative process of the user.",
    image: "https://i.ibb.co/bgpXXMyt/image1-3.jpg",
    process: [
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Information architecture mapping." },
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Component library and state management." }
    ]
  },
  "eco-pack": {
    title: "Eco Pack",
    description: "Sustainable packaging architecture using modular bio-composites.",
    longDescription: "Eco Pack challenges the industry standard of disposable packaging. By utilizing mushroom-based bio-materials, we created a modular system that can be reused or safely composted. The graphic design uses soy-based inks and minimal surface coverage to ensure maximum recyclability.",
    image: "https://i.ibb.co/Gfg7TRGK/image1-4.jpg",
    process: [
      { image: "https://i.ibb.co/MdQzcb0/Screenshot-2025-11-27-150022.png", caption: "Sustainable structural mapping and prototype analysis." }
    ]
  }
};

// DOM Selectors
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const overlay = document.getElementById('project-overlay');
const overlayContent = document.getElementById('overlay-content');
const closeOverlayBtn = document.getElementById('close-overlay');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

/**
 * Handle Mobile Menu Toggle
 */
function toggleMobileMenu() {
  const isOpen = mobileMenu?.classList.toggle('active');
  mobileMenuBtn?.classList.toggle('menu-open');
  document.body.style.overflow = isOpen ? 'hidden' : 'auto';
}

function closeMobileMenu() {
  mobileMenu?.classList.remove('active');
  mobileMenuBtn?.classList.remove('menu-open');
  document.body.style.overflow = 'auto';
}

/**
 * Handle Smooth Navigation
 */
function setupNavigation() {
  const navAnchors = document.querySelectorAll('.nav-anchor, .mobile-nav-link');
  navAnchors.forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const href = anchor.getAttribute('href');
      if (!href) return;
      
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      // Reset UI state before scrolling
      closeMobileMenu();
      if (!overlay?.classList.contains('hidden')) closeOverlay();

      if (targetElement) {
        const offset = 100; // Account for the fixed navbar
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  const backToTop = document.getElementById('back-to-top');
  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Handle Filtering Logic
 */
function setupFilters() {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      
      // Update Button Styles
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-primary', 'border-primary', 'text-paper');
        b.classList.add('border-ink/10', 'dark:border-paper/10', 'opacity-40');
      });
      btn.classList.add('active', 'bg-primary', 'border-primary', 'text-paper');
      btn.classList.remove('border-ink/10', 'dark:border-paper/10', 'opacity-40');

      // Filter Projects
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'All' || category === filter) {
          card.classList.remove('hidden-filter');
        } else {
          card.classList.add('hidden-filter');
        }
      });
    });
  });
}

/**
 * Case Study Overlay Handler
 */
function openOverlay(projectId) {
  const p = projectArchive[projectId];
  if (!p || !overlayContent || !overlay) return;

  overlayContent.innerHTML = `
    <header class="mb-48 grid lg:grid-cols-12 gap-12 items-end animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div class="lg:col-span-8">
        <h1 class="text-[10vw] font-sans font-extrabold tracking-tighter uppercase leading-[0.8] mb-12">${p.title}</h1>
        <div class="relative offset-border overflow-hidden bg-ink/5 dark:bg-paper/5 aspect-[16/9] group">
          <img src="${p.image}" class="w-full h-full object-cover grayscale" alt="${p.title}">
        </div>
      </div>
      <div class="lg:col-span-4 space-y-12 pb-4">
        <div class="space-y-4">
          <h4 class="text-[10px] font-black tracking-[0.4em] uppercase text-primary">The_Brief</h4>
          <p class="text-2xl font-medium leading-tight opacity-80 italic">${p.description}</p>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-[9px] font-mono opacity-30 tracking-widest uppercase">COORD_23.0225_N_72.5714_E</span>
        </div>
      </div>
    </header>
    <div class="grid lg:grid-cols-12 gap-24 py-24 border-t border-ink/5 dark:border-paper/5">
      <div class="lg:col-span-4">
        <h2 class="text-xs font-black uppercase tracking-[0.5em] text-primary mb-8">Process_Data</h2>
        <p class="text-sm font-bold uppercase opacity-60 leading-relaxed">${p.longDescription}</p>
      </div>
      <div class="lg:col-span-8 grid md:grid-cols-2 gap-12">
        ${p.process.map(step => `
          <div class="space-y-6 group">
            <div class="relative offset-border aspect-square overflow-hidden bg-ink/5">
              <img src="${step.image}" class="w-full h-full object-cover grayscale transition-all duration-700" />
            </div>
            <p class="text-[9px] font-black uppercase opacity-40">${step.caption}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  overlay.scrollTop = 0;
}

function closeOverlay() {
  overlay?.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

/**
 * Handle Theme Switching
 */
function setupDarkMode() {
  darkModeToggle?.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    document.getElementById('sun-icon')?.classList.toggle('hidden');
    document.getElementById('moon-icon')?.classList.toggle('hidden');
  });
}

/**
 * Application Entry
 */
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupFilters();
  setupDarkMode();

  mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
  closeOverlayBtn?.addEventListener('click', closeOverlay);

  // Link Static HTML Cards to Overlay Logic
  projectCards.forEach(card => {
    const btn = card.querySelector('.view-case');
    const projectId = card.getAttribute('data-id');
    
    if (btn && projectId) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openOverlay(projectId);
      });
    }

    // Also allow clicking the image/card itself
    card.addEventListener('click', () => {
      if (projectId) openOverlay(projectId);
    });
  });

  // Contact Form Mock Action
  const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm?.querySelector('button[type="submit"]');
    if (btn) {
      btn.innerHTML = 'Sent';
      btn.classList.add('bg-accent', 'text-ink');
      setTimeout(() => {
        btn.innerHTML = '↑';
        btn.classList.remove('bg-accent', 'text-ink');
        contactForm?.reset();
      }, 3000);
    }
  });
});
