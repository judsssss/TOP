export default function loadContact() {
    const content = document.getElementById('content');

    const contactDiv = document.createElement('div');
    contactDiv.className = 'contact-container';

    // Contact header
    const header = document.createElement('div');
    header.className = 'contact-header';
    header.innerHTML = `
        <h1>Visit Us</h1>
        <p>We'd love to serve you!</p>
    `;

    // Contact grid
    const grid = document.createElement('div');
    grid.className = 'contact-grid';

    // Contact info
    const info = document.createElement('div');
    info.className = 'contact-info';
    info.innerHTML = `
        <div class="info-item">
            <div class="info-icon">📍</div>
            <div class="info-content">
                <h3>Location</h3>
                <p>123 Mabini Street<br>
                Poblacion, Danao City<br>
                Central Visayas, Philippines 6004</p>
            </div>
        </div>
        <div class="info-item">
            <div class="info-icon">🕒</div>
            <div class="info-content">
                <h3>Hours</h3>
                <p>Monday - Sunday<br>
                7:00 AM - 10:00 PM<br>
                <em>Open all year round!</em></p>
            </div>
        </div>
        <div class="info-item">
            <div class="info-icon">📞</div>
            <div class="info-content">
                <h3>Phone</h3>
                <p>(032) 123-4567<br>
                +63 917 123 4567</p>
            </div>
        </div>
        <div class="info-item">
            <div class="info-icon">✉️</div>
            <div class="info-content">
                <h3>Email</h3>
                <p>hello@riceandrootsph.com</p>
            </div>
        </div>
    `;

    // Contact form
    const formWrapper = document.createElement('div');
    formWrapper.className = 'contact-form-wrapper';
    formWrapper.innerHTML = `
        <h3>Send Us a Message</h3>
        <form class="contact-form">
            <div class="form-group">
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name" placeholder="Enter your name" required>
            </div>
            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="Enter your email" required>
            </div>
            <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="4" placeholder="Your message here..." required></textarea>
            </div>
            <button type="submit" class="submit-btn">Send Message</button>
        </form>
    `;

    // Social section
    const social = document.createElement('div');
    social.className = 'social-section';
    social.innerHTML = `
        <h3>Stay Connected</h3>
        <p>Follow us on social media for promos and updates!</p>
        <div class="social-buttons">
            <button class="social-btn">Facebook</button>
            <button class="social-btn">Instagram</button>
            <button class="social-btn">TikTok</button>
        </div>
    `;

    // Append sections
    grid.appendChild(info);
    grid.appendChild(formWrapper);
    contactDiv.appendChild(header);
    contactDiv.appendChild(grid);
    contactDiv.appendChild(social);

    content.appendChild(contactDiv);
}
