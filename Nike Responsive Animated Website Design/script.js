
// for clicking shoes
function slider(anything){
    document.querySelector('.one').src = anything;
};

// for toolbar
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('open')
}