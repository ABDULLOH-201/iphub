gsap.registerPlugin(ScrollTrigger,ScrollSmoother);

const navbarTimeline = gsap.timeline({ defaults: { duration: 0.8, opacity: 0 } })

navbarTimeline.from(".logo", {y: -150}) 
    .from(".navbar-text", {y: -150}, "-=0.5") 
    .from(".navbar-text1", {y: -150}, "-=0.5") 
    .from(".navbar-list1", {y: -150}, "-=0.5") 
    .from(".navbar-list2", {y: -150}, "-=0.5") 
    .from(".navbar-list3", {y: -150}, "-=0.5") 
    .from(".register-text1", {y: -150}, "-=0.5") 
    .from(".register-text2", {y: -150}, "-=0.5") 
    .from(".register-text3", {y: -150}, "-=0.5") 
    .from(".work", {y: -150}, "-=0.5") 
    .from(".work1", {y: -150}, "-=0.5") 
    .from(".img", {y: -150}, "-=0.5") 

ScrollSmoother.create({
    wrapper: ".wrapper",
    content: ".content",
    smooth: 1.5
})

gsap.fromTo(".register", {opacity: 1, scale:1 },{
    opacity: 0,
    scale:0.8,
    scrollTrigger: {
        trigger: ".register",
        start: "center",
        end: "900",
        scrub: true
    }
});


gsap.utils.toArray(".unveil").forEach(box =>{
    gsap.to(box, {
        opacity: 1,
        y: 0,
        duration: 1, 
        ease: "power2.inOut",
        scrollTrigger: {
            trigger: box,
            start: "top 90%",
            toggleActions: "play reverse play reverse"
            
        }
    });
});