// When page scrolls, run this function
window.addEventListener("scroll", function () {
  
  let navbar = document.getElementById("navbar");

  // If scroll is more than 50px → add shadow
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } 
  else {
    navbar.classList.remove("scrolled");
  }
});
