export default function loadHome() {
    const content = document.getElementById('content');

    const homeDiv = document.createElement('div');
    homeDiv.className = 'home-container';

    // Hero section
    const hero = document.createElement('div');
    hero.className = 'hero';
    hero.innerHTML = `
        <h1>🌿 Rice and Roots 🌿</h1>
        <p>Celebrating Filipino Heritage, One Meal at a Time</p>
    `;

    // Welcome section
    const welcome = document.createElement('div');
    welcome.className = 'welcome-section';
    welcome.innerHTML = `
        <h2>Welcome to Our Kusina</h2>
        <p>
            At Rice and Roots, we believe that every Filipino dish tells a story—of family gatherings, 
            childhood memories, and the warmth of home. Our kitchen honors the timeless recipes passed 
            down through generations while adding our own creative touch to make each meal unforgettable.
        </p>
        <p>
            From the sizzle of morning silog meals to the comforting aroma of Lola's kare-kare, 
            we serve authentic Filipino flavors that connect you to your roots. Whether you're 
            craving street food favorites or planning a boodle fight feast, we've got your table ready.
        </p>
    `;

    // Features section
    const features = document.createElement('div');
    features.className = 'features';
    features.innerHTML = `
        <div class="feature-card">
            <div class="feature-icon">🍚</div>
            <h3>Authentic Recipes</h3>
            <p>Traditional Filipino dishes made with love and the finest ingredients</p>
        </div>
        <div class="feature-card">
            <div class="feature-icon">👨‍👩‍👧‍👦</div>
            <h3>Family Atmosphere</h3>
            <p>A warm, welcoming space perfect for celebrations and casual dining</p>
        </div>
        <div class="feature-card">
            <div class="feature-icon">🌿</div>
            <h3>Fresh & Local</h3>
            <p>We source ingredients locally to support Filipino farmers and ensure quality</p>
        </div>
    `;

    // CTA section
    const cta = document.createElement('div');
    cta.className = 'cta-section';
    cta.innerHTML = `
        <h3>Visit Us Today!</h3>
        <p>Experience the taste of home at Rice and Roots</p>
        <p><strong>Kain na tayo! Let's eat together!</strong></p>
    `;

    homeDiv.appendChild(hero);
    homeDiv.appendChild(welcome);
    homeDiv.appendChild(features);
    homeDiv.appendChild(cta);

    content.appendChild(homeDiv);
}