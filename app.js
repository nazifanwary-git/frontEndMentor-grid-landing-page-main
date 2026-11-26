const menuBtn = document.querySelector('.menu-button');
const closeBtn = document.querySelector('.close-button');
const menuContainer = document.querySelector('.menu-container');
const overlayEle = document.querySelector('.overlay')

window.addEventListener('DOMContentLoaded', closeNavMenu)

menuBtn.addEventListener('click', openNavMenu)

closeBtn.addEventListener('click', closeNavMenu)

function openNavMenu() {
    menuBtn.hidden = true;
    closeBtn.hidden = false;
    overlayEle.hidden = false;
    menuContainer.classList.add('show-container');
}

function closeNavMenu() {
    menuBtn.hidden = false;
    closeBtn.hidden = true;
    overlayEle.hidden = true;
    menuContainer.classList.remove('show-container');
}