//selecting side navbar, MenuIcon, and close button

var sideNav = document.getElementById("side-navbar");
var menuIcon = document.getElementById("menuicon");
var closeBtn = document.getElementById("close-side-navbar");

// Open sidebar
menuIcon.addEventListener("click", function () {
    sideNav.style.right = 0;
});

// Close sidebar
closeBtn.addEventListener("click", function () {
    sideNav.style.right = "-250px";
});

// Close sidebar when clicking on a link
var navLinks = sideNav.querySelectorAll("a");
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        sideNav.style.right = "-250px";
    });
});