/* ==========================================================================
   MUHAMMAD DIL ARSH — MAIN INTERACTION SCRIPT
   Handles Navbar, Mobile Drawer, Dynamic Project Rendering, Filters, Form Validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileDrawer();
  initFormValidation();
  initModalListeners();
});

/* Sticky Navbar Scroll Effect */
function initNavbar() {
  const navbar = document.querySelector('.navbar-sticky');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* Mobile Hamburger Menu Toggle */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('#mobile-toggle');
  const drawer = document.querySelector('#mobile-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
    const isOpen = drawer.classList.contains('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
  });

  // Close drawer on link click
  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  });
}

/* Contact Form Validation */
function initFormValidation() {
  const contactForm = document.querySelector('#contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.querySelector('#form-name');
    const emailInput = document.querySelector('#form-email');
    const messageInput = document.querySelector('#form-message');
    const projectTypeSelect = document.querySelector('#form-project-type');
    const statusBox = document.querySelector('#form-status');

    let errors = [];

    if (!nameInput.value.trim()) {
      errors.push("Full Name is required");
      nameInput.style.borderColor = '#EF4444';
    } else {
      nameInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
    }

    if (!emailInput.value.trim() || !/\S+@\S+\.\S+/.test(emailInput.value)) {
      errors.push("Valid Email Address is required");
      emailInput.style.borderColor = '#EF4444';
    } else {
      emailInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
    }

    if (!messageInput.value.trim()) {
      errors.push("Message details are required");
      messageInput.style.borderColor = '#EF4444';
    } else {
      messageInput.style.borderColor = 'rgba(139, 92, 246, 0.3)';
    }

    if (errors.length > 0) {
      statusBox.innerHTML = `<div style="color: #F87171; font-size: 0.8rem; margin-top: 0.5rem;">⚠️ ${errors.join(', ')}</div>`;
      return;
    }

    // Success State
    const subject = encodeURIComponent(`${projectTypeSelect.value} Inquiry from ${nameInput.value}`);
    const body = encodeURIComponent(messageInput.value);

    statusBox.innerHTML = `
      <div style="background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.3); color: #34D399; padding: 1rem; border-radius: 0.75rem; font-size: 0.85rem; margin-top: 1rem;">
        ✅ Thank you ${nameInput.value}! Click below to dispatch your message via your email app:
        <br/><br/>
        <a href="mailto:${profileData.email}?subject=${subject}&body=${body}" class="btn-purple" style="display: inline-flex; font-size: 0.8rem; padding: 0.5rem 1rem;">
          Send Email Direct
        </a>
      </div>
    `;

    contactForm.reset();
  });
}

/* Modal Case Study Popup Handlers */
function openProjectModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modalBackdrop = document.querySelector('#modal-backdrop');
  const modalContainer = document.querySelector('#modal-container');
  if (!modalBackdrop || !modalContainer) return;

  modalContainer.innerHTML = `
    <button class="modal-close" onclick="closeProjectModal()">✕</button>

    ${project.isPlaceholder ? `
      <div style="background: rgba(139, 92, 246, 0.15); border: 1px solid rgba(139, 92, 246, 0.3); color: #C4B5FD; padding: 0.6rem 1rem; border-radius: 0.75rem; font-size: 0.75rem; margin-bottom: 1.25rem;">
        📌 <strong>Demo Case Study:</strong> Illustrates structured project strategy. Replaceable in <code>assets/js/data.js</code>.
      </div>
    ` : ''}

    <div style="margin-bottom: 1rem;">
      <span class="badge-purple">${project.category}</span>
      <span style="font-size: 0.8rem; color: #94A3B8; margin-left: 0.5rem;">${project.year}</span>
    </div>

    <h2 style="font-size: 1.8rem; font-weight: 800; color: #FFF; margin-bottom: 0.75rem;">${project.title}</h2>
    <p style="font-size: 0.9rem; color: #CBD5E1; margin-bottom: 1.5rem;">${project.fullDescription || project.shortDescription}</p>

    <div style="border-radius: 1rem; overflow: hidden; margin-bottom: 1.5rem; border: 1px solid rgba(139, 92, 246, 0.2);">
      <img src="${project.thumbnail}" alt="${project.title}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;" />
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; background: rgba(139, 92, 246, 0.08); padding: 1rem; border-radius: 0.75rem; margin-bottom: 1.5rem;">
      <div>
        <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #A78BFA;">Role</span>
        <div style="font-size: 0.85rem; font-weight: 600; color: #FFF;">${project.role}</div>
      </div>
      <div>
        <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #A78BFA;">Platform</span>
        <div style="font-size: 0.85rem; font-weight: 600; color: #FFF;">${project.platform}</div>
      </div>
      <div>
        <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #A78BFA;">Tools</span>
        <div style="font-size: 0.8rem; color: #CBD5E1;">${project.tools.join(', ')}</div>
      </div>
    </div>

    <div style="display: flex; justify-content: flex-end;">
      <button class="btn-purple" onclick="closeProjectModal()" style="font-size: 0.85rem; padding: 0.6rem 1.5rem;">Close Case Study</button>
    </div>
  `;

  modalBackdrop.classList.add('active');
}

function closeProjectModal() {
  const modalBackdrop = document.querySelector('#modal-backdrop');
  if (modalBackdrop) modalBackdrop.classList.remove('active');
}

function initModalListeners() {
  const modalBackdrop = document.querySelector('#modal-backdrop');
  if (!modalBackdrop) return;

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });
}
