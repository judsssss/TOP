export default function loadHome() {
  const content = document.getElementById("content");
  content.innerHTML = "";
  
  const home = document.createElement("div");
  const hero = document.createElement("div");
  
  const headingTitle = document.createElement('h1');
  headingTitle.textContent = "Welcome to Rice & Roots!";
  
  const heroImg = document.createElement("img");
  heroImg.src = "https://i.pinimg.com/736x/af/c3/a1/afc3a15f8c3132383ffa0f64d7afe599.jpg";
  heroImg.alt = "Delicious food on a table";
  
  const description = document.createElement('p');
  description.textContent = "At Rice & Roots, we celebrate the rich flavors and traditions of our culinary heritage. Join us for a delightful dining experience!";
  
  hero.appendChild(headingTitle);
  hero.appendChild(heroImg);
  hero.appendChild(description);
  
  home.appendChild(hero);
  content.appendChild(home);
}