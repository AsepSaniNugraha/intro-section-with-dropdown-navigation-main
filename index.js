'use strict';

const addEventOnElements = function(elements, eventType, callback){
    for(let i = 0, len = elements.length; i < len; i++){
        elements[i].addEventListener(eventType, callback);
    }
};

const navbar = document.querySelector("[data-navbar]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");
const menus = document.querySelectorAll("[data-menu]");
const subMenus = document.querySelectorAll("[data-sub-menu]");
const arrows = document.querySelectorAll("[data-arrow]")

const closeAllSubMenus = () => {
  subMenus.forEach(sm => sm.classList.remove("active"));
  arrows.forEach(ar => ar.classList.remove("active"));
};

const toggleNav = function(){
  const isOpen = navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  if (!isOpen) closeAllSubMenus();
};

const toggleSubMenu = function (event) {
  event.preventDefault();
  const targetSubmenu = event.currentTarget.nextElementSibling;
  if (targetSubmenu && targetSubmenu.matches("[data-sub-menu]")) {
    const isAlreadyOpen = targetSubmenu.classList.contains("active");
    closeAllSubMenus();
    if (!isAlreadyOpen) {
      targetSubmenu.classList.add("active");
      const arrows = event.currentTarget.querySelectorAll("[data-arrow]");
      arrows.forEach(ar => ar.classList.add("active"));
    }
  }
};

addEventOnElements(navLinks, "click", function(){
  if (navbar.classList.contains("active")) {
    toggleNav();
  }
  closeAllSubMenus();
});

addEventOnElements(navTogglers, "click", toggleNav);
addEventOnElements(navLinks, "click", function(){
  if (navbar.classList.contains("active")) {
    toggleNav();
  }
  closeAllSubMenus();
});

addEventOnElements(menus, "click", toggleSubMenu);
document.addEventListener("click", function (event) {
  const clickedInsideMenu = event.target.closest("[data-menu]") 
                         || event.target.closest("[data-sub-menu]");

  if (!clickedInsideMenu) {
    closeAllSubMenus();
  }
});

