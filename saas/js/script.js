
/* js bar menu page home nav */

const bars = document.querySelector(".bare"),
close = document.querySelector(".close"),
menu = document.querySelector(".menu");

bars.addEventListener("click", () => {
    menu.classList.add("active");
    gsap.from(".menu", {
        opacity:0,
        duration:.3
    })
    gsap.from(".menu ul", {
        opacity:0,
        x:-400
    })
})

close.addEventListener("click", () => {
    menu.classList.remove("active")
})

/* js animated all page */
function animateContent(selector){
    selector.forEach((selector) => {
        gsap.to(selector, {
            y: 30,
            duration: 0.1,
            opacity:  1,
            delay: 0.2,
            stagger: 0.2,
            ease: "power2.out",
        });
    });
}

function scrollTirggerAnimation(triggerSelector, boxSelectors) {
    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: triggerSelector,
            start: "top 50%",
            end: "top 80%",
            scrub: 1,
        },
    });

    boxSelectors.forEach((boxSelector) => {
        timeline.to(boxSelector, {
            y: 0,
            duration: 0.5,
            opacity: 1,
        });
    });
}

function swipeAnimation(triggerSelector, boxSelectors) {
    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger:triggerSelector,
            start: "top 50%",
            end: "top 100%",
            scrub: 1,
        },
    });

    boxSelectors.forEach((boxSelector) => {
        timeline.to(boxSelector, {
            x: 0,
            duration: 0.5,
            opacity: 1,
        });
    });
}

function galleryAnimation(triggerSelector, boxSelectors){
    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: triggerSelector,
            start: "top 100%",
            end: "bottom 100%",
            scrub: 1,
        },
    });

    boxSelectors.forEach((boxSelector) =>{
        timeline.to(boxSelector, {
            y: 0,
            duration: 0.5,
            opacity: 1,

        });
    });
}

animateContent([".home .content h5, .home .content h1, .home .content p, .home .content .search, .home .img-content"]);

animateContent([".travel .boxe1, .travel .boxe2, .travel .boxe3"]);

/* scrollTirggerAnimation(".travel", [".travel .boxe1",".travel .boxe2",".travel .boxe3"]); */

scrollTirggerAnimation(".feadback .container", [".feadback .label",".feadback .heading",".feadback .paragraph"]);

scrollTirggerAnimation(".article", [".article .label",".article .heading"]);

swipeAnimation(".destination", [".destination .heading", ".destination .content"]);

swipeAnimation(".article", [".article .latest-article", ".article .box01", ".article .box02", ".article .box03", ".article .box04", ".article .box05"]);

galleryAnimation(".destination .gallery", [".destination .gallery .box01",".destination .gallery .box02",".destination .gallery .box03",".destination .gallery .box04",".destination .gallery .box05"]);

galleryAnimation(".featured .gallery", [".featured .gallery .box01",".featured .gallery .box02",".featured .gallery .box03",".featured .gallery .box04"]);

galleryAnimation(".feadback .voices", [".feadback .voices .box01",".feadback .voices .box02",".feadback .voices .box03",".feadback .voices .box04"]);