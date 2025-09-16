const navLinks = document.querySelectorAll('header nav a');
const logolink = document.querySelector('.logo');
const sections = document.querySelectorAll('section');
const manuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('header nav');


manuIcon.addEventListener('click', () => {
    manuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

 const activePage = () => {
  

    navLinks.forEach(link => {
        link.classList.remove('active');

    });

   

    sections.forEach(section => {
        section.classList.remove('active');

    });
    manuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

}

navLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
        if (!link.classList.contains('active')){
            activePage();

            link.classList.add('active');

         
        }

    });
}); 

logolink.addEventListener('click', () => {
    if (!navLinks[0].classList.contains('active')){
        activePage();

        navLinks[0].classList.add('active');

      
    }
});

const resumeBtns = document.querySelectorAll('.resume-btn');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {

        const resumeDetails = document.querySelectorAll('.resume-detail');
        resumeBtns.forEach(btn => {
            btn.classList.remove('active');
        });
        btn.classList.add('active');

        resumeDetails.forEach(detail => {
            detail.classList.remove('active');
        });
        resumeDetails[idx].classList.add('active');
    });
});



const arrowRight = document.querySelector('.protofolio-box .navigation .arrow-right');
const arrowLeft = document.querySelector('.protofolio-box .navigation .arrow-left');

let index = 0;

const activePortfolio = () => {
    const imgSlide = document.querySelector('.protofolio-carsoul .img-slide');
    const portfolioDetails = document.querySelectorAll('.protofolio-detail');
    imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

    portfolioDetails.forEach(detail => {
        detail.classList.remove('active');
    });
    portfolioDetails[index].classList.add('active');
}

arrowRight.addEventListener('click', () => { 
     if (index < 4) {
        index++;
        arrowLeft.classList.remove('disabled');
     }
     else{
        index = 5;
        arrowRight.classList.add('disabled');
     }

     activePortfolio();
});

arrowLeft.addEventListener('click', () => { 
    if (index > 1) {
       index--;
       arrowRight.classList.remove('disabled');
    }
    else{
       index = 0;
       arrowLeft.classList.add('disabled');
    }

    activePortfolio();
});