document.addEventListener("DOMContentLoaded", () => {
    // --- COMMON ELEMENTS & STATE ---
    const body = document.body;
    // Check if a main element exists before trying to access its innerHTML
    const mainElement = document.querySelector('main');
    if (!mainElement) {
        console.error("No <main> tag found on this page. Cannot inject header/footer.");
        return;
    }
    const mainContent = mainElement.innerHTML;
    const activePageId = body.dataset.pageId;
    let isMobileMenuOpen = false;

    const navigationItems = [
        { id: 'index', label: 'Home' },
        { id: 'about', label: 'About Us' },
        { id: 'services', label: 'Services' },
        { id: 'why-choose-us', label: 'Why Choose Us' },
        { id: 'contact', label: 'Contact Us' },
    ];

    // --- TEMPLATES ---
    const getHeaderHTML = (activePage) => `
        <header class="header">
            <div class="container header-container">
                <a href="index.html" class="logo">
                    <i data-lucide="shield" class="icon"></i>
                    <span class="text">Shield Security Services</span>
                </a>
                <nav class="desktop-nav">
                    ${navigationItems.map(item => `<a href="${item.id}.html" class="${activePage === item.id ? 'active' : ''}">${item.label}</a>`).join('')}
                    <button class="btn btn-primary open-quote-modal">Request a Quote</button>
                </nav>
                <button class="mobile-menu-button" id="mobile-menu-button"><i data-lucide="menu"></i></button>
            </div>
            <nav class="mobile-nav" id="mobile-nav">
                 ${navigationItems.map(item => `<a href="${item.id}.html" class="${activePage === item.id ? 'active' : ''}">${item.label}</a>`).join('')}
                <div style="padding: 0.5rem 1rem;"><button class="btn btn-primary open-quote-modal" style="width: 100%;">Request a Quote</button></div>
            </nav>
        </header>`;

    const getFooterHTML = () => `
        <footer class="footer">
            <div class="container py-12">
                <div class="footer-grid">
                    <div>
                        <h3>Quick Links</h3>
                        <ul>
                            ${navigationItems.map(link => `<li><a href="${link.id}.html">${link.label}</a></li>`).join('')}
                        </ul>
                    </div>
                    <div>
                        <h3>Contact Information</h3>
                        <div class="space-y-4">
                            <div class="contact-item">
                                <i data-lucide="map-pin" class="icon"></i>
                                <p>Office no. 328, 3rd Floor, Shree Ganesh Galaxy,<br>Wadmukhwadi, Pune - Alandi Road,<br>Pune - 412105</p>
                            </div>
                            <div class="contact-item">
                                <i data-lucide="phone" class="icon"></i>
                                <div>
                                    <a href="tel:+919920714444">+91 9920714444</a> / <a href="tel:+917385390359">+91 7385390359</a>
                                </div>
                            </div>
                            <div class="contact-item">
                                <i data-lucide="mail" class="icon"></i>
                                <a href="mailto:shieldservices.official@gmail.com">shieldservices.official@gmail.com</a>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3>Legal Information</h3>
                         <div class="space-y-2" style="font-size: 0.875rem;">
                             <p>PSARA No.: PSA/L/18/MH/2024/MAY/3/4057</p>
                             <p>GST NO.: 27BASPP2833F1ZE</p>
                             <p>PF No.: PUPUN3297930000</p>
                         </div>
                         <div class="flex items-center gap-2" style="margin-top: 1.5rem;">
                            <i data-lucide="shield" class="icon" style="color: var(--primary);"></i>
                            <span style="font-weight: 600;">Shield Security Services</span>
                         </div>
                    </div>
                </div>
                <div class="footer-bottom"><p>© ${new Date().getFullYear()} Shield Security Services. All Rights Reserved.</p></div>
            </div>
        </footer>`;

    const getModalHTML = () => `
        <div class="modal-overlay" id="quote-modal-overlay">
            <div class="modal-content">
                <div class="text-center mb-6"><h2 style="font-size: 1.5rem; color: var(--primary);">Request a Quote</h2></div>
                <form id="quote-form" action="https://formspree.io/f/mblzagoy" method="POST">
                     <div class="form-group"><label for="fullName" class="form-label">Full Name *</label><input type="text" id="fullName" name="fullName" class="form-input" required /></div>
                     <div class="form-group"><label for="email" class="form-label">Email Address *</label><input type="email" id="email" name="email" class="form-input" required /></div>
                     <div class="form-group"><label for="phone" class="form-label">Phone Number *</label><input type="tel" id="phone" name="phone" class="form-input" required /></div>
                     <div class="form-group"><label for="service" class="form-label">Service Required *</label><select id="service" name="service" class="form-select" required><option value="">Select a service</option><option value="corporate">Corporate Security</option><option value="industrial">Industrial Security</option></select></div>
                     <div class="form-group"><label for="message" class="form-label">Your Message</label><textarea id="message" name="message" class="form-textarea" rows="3"></textarea></div>
                     <div class="form-buttons"><button type="button" class="btn btn-outline close-quote-modal">Cancel</button><button type="submit" class="btn btn-primary">Submit Request</button></div>
                </form>
            </div>
        </div>`;

    // --- INITIALIZE APP & EVENT LISTENERS ---
    const initializeApp = () => {
        body.innerHTML = `
            <div class="app-container">
                ${getHeaderHTML(activePageId)}
                <main>${mainContent}</main>
                ${getFooterHTML()}
            </div>
            ${getModalHTML()}
        `;
        attachEventListeners();
    };
    
    const attachEventListeners = () => {
        // Mobile Menu Toggle
        const mobileMenuButton = document.getElementById("mobile-menu-button");
        const mobileNav = document.getElementById("mobile-nav");
        if (mobileMenuButton) {
            mobileMenuButton.addEventListener("click", () => {
                isMobileMenuOpen = !isMobileMenuOpen;
                mobileNav.classList.toggle("open");
                mobileMenuButton.innerHTML = `<i data-lucide="${isMobileMenuOpen ? 'x' : 'menu'}"></i>`;
                lucide.createIcons();
            });
        }

        // Quote Form Modal
        const quoteModal = document.getElementById("quote-modal-overlay");
        document.querySelectorAll(".open-quote-modal").forEach(btn => btn.addEventListener("click", () => quoteModal.classList.add("open")));
        document.querySelectorAll(".close-quote-modal").forEach(btn => btn.addEventListener("click", () => quoteModal.classList.remove("open")));
        quoteModal.addEventListener("click", e => { if (e.target === quoteModal) quoteModal.classList.remove("open"); });

        // Formspree AJAX Submission
        async function handleFormSubmit(event) {
            event.preventDefault();
            const form = event.target;
            const data = new FormData(form);
            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: data,
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    alert("Thank you! Your submission has been received.");
                    form.reset();
                    if (quoteModal && quoteModal.classList.contains('open')) {
                        quoteModal.classList.remove('open');
                    }
                } else {
                    alert("Oops! There was a problem submitting your form.");
                }
            } catch (error) {
                alert("Oops! There was a problem submitting your form.");
            }
        }

        const quoteForm = document.getElementById('quote-form');
        if (quoteForm) {
            quoteForm.addEventListener("submit", handleFormSubmit);
        }
        const contactPageForm = document.getElementById('contact-page-form');
        if (contactPageForm) {
            contactPageForm.addEventListener("submit", handleFormSubmit);
        }
        
        lucide.createIcons();
    };

    initializeApp();
});