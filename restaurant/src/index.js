import './styles.css';
import loadHome from './components/home.js';
import loadMenu from './components/menu.js';
import loadContact from './components/contact.js';

// Function to clear content
function clearContent() {
    const content = document.getElementById('content');
    content.innerHTML = '';
}

// Function to set active button
function setActiveButton(buttonId) {
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    document.getElementById(buttonId).classList.add('active');
}

// Initialize page
function init() {
    // Load home page by default
    loadHome();

    // Add event listeners to nav buttons
    const homeBtn = document.getElementById('home-btn');
    const menuBtn = document.getElementById('menu-btn');
    const contactBtn = document.getElementById('contact-btn');

    homeBtn.addEventListener('click', () => {
        clearContent();
        loadHome();
        setActiveButton('home-btn');
    });

    menuBtn.addEventListener('click', () => {
        clearContent();
        loadMenu();
        setActiveButton('menu-btn');
    });

    contactBtn.addEventListener('click', () => {
        clearContent();
        loadContact();
        setActiveButton('contact-btn');
    });
}

// Run when DOM is loaded
document.addEventListener('DOMContentLoaded', init);