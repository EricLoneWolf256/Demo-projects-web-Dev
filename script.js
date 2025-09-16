// // let menuIcon = document.querySelector('#menu-icon');
// // let navbar = document.querySelector('navbar');
// // let sections = document.querySelector('section');
// // let navlinks = document.querySelector('header nav a');


// // window.onscroll  = () => {
// //     sections.forEach(sec => {
// //         let top = window.scrollY;
// //         let offset = sec.offsetTop - 150;
// //         let height = sec.offsetHeight;
// //         let id = sec.getAttribute('id');

// //         if(top >= offset && top < offset + height){
// //             navlinks.forEach(links =>{
// //                 links.classList.remove('active');
// //                 document.querySelector('header nav a [href*=' + id +']').classList.add('active')
// //             })
// //         }
// //     })
// // }

// // menuIcon.onclick = () => {
// //     menuIcon.classList.toggle('bx-x');
// //     navbar.classList.toggle('active');
// // }
// let menuIcon = document.querySelector('#menu-icon');
// let navbar = document.querySelector('navbar');
// let sections = document.querySelectorAll('section');
// let navLinks = document.querySelectorAll('header nav a');

// window.onscroll = () => {
//     sections.forEach(sec => {
//         let top = window.scrollY;
//         let offset = sec.offsetTop -150;
//         let height = sec.offsetHeight;
//         let id = sec.getAttribute('id');

//         if(top >= offset && top < offset + height) {
//             navLinks.forEach(links => {
//                 links.classList.remove('active');
//                 document.querySelector('header nav a[href*="' + id + '"]').classList.add('active');
//             });
//         }
//     });
// };

// menuIcon.onclick = () => {
//     menuIcon.classList.toggle('bx-x');
//     navbar.classList.toggle('active');
// };
// Selecting DOM elements
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');
const sections = document.querySelectorAll('section');

// Toggle menu for mobile devices
menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

// Close menu when clicking a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
    });
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Text animation for the role/title
const roles = ['Frontend Developer', 'Web Designer', 'UI/UX Designer', 'Software Engineer'];
const textAnimation = document.querySelector('.text-animation span');
let roleIndex = 0;

function updateRole() {
    textAnimation.textContent = roles[roleIndex];
    roleIndex = (roleIndex + 1) % roles.length;
}

// Initial role
updateRole();

// Update role every 3 seconds
setInterval(updateRole, 3000);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Header style on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0,0,0, 0.9)';
    } else {
        header.style.background = 'rgba(0,0,0, 0.3)';
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Add your form submission logic here
    // For example: send data to server, show success message, etc.
    alert('Form submitted successfully!');
    contactForm.reset();
});