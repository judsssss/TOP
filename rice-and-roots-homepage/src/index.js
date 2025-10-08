const loadHome = require('./components/home');

function init() {
  const content = document.getElementById("content");
  loadHome();

  const navButtons = document.querySelectorAll('nav button');
  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      content.innerHTML = ""; // Clear current content
      if (button.id === 'home') {
        loadHome();
      }
      // Additional logic for other tabs can be added here
    });
  });
}

document.addEventListener('DOMContentLoaded', init);