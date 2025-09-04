function locomotiveAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length 
        ? locoScroll.scrollTo(value, 0, 0) 
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
    },
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}
locomotiveAnimation();

gsap.to("#nav-part1 svg", {
  transform: "translateY(-100%)",
  scrollTrigger: {
    trigger: "#page1",
    scroller: "#main", 
    start: "top 0",
    end: "top -100%",
    scrub: true
  }
});
gsap.registerPlugin(ScrollTrigger);


gsap.to("#twogood", {
  y: -100,
  opacity: 0,
  scrollTrigger: {
    trigger: "#page1",
    scroller: "#main", 
    start: "top top",
    end: "top -50%",
    scrub: true
  }
});


gsap.to("#twogoodlogo", {
  y: 0,
  opacity: 1,
  scrollTrigger: {
    trigger: "#page1",
    scroller: "#main", // same as above
    start: "top top",
    end: "top -50%",
    scrub: true
  }
});


function videoconAnimation(){
    var videocon=document.querySelector("#video-container")
    var playbtn=document.querySelector("#play")
videocon.addEventListener("mouseenter",function(){
      gsap.to(playbtn,{
        scale:1,
        opacity:1
      })
})
videocon.addEventListener("mouseleave",function(){
      gsap.to(playbtn,{
        scale:0,
        opacity:0
      })
})
videocon.addEventListener("mousemove",function(dets){
     gsap.to(playbtn,{
        left:dets.x+10,
        top:dets.y-120
     })
})
}
videoconAnimation()

function loadinganimation(){gsap.from("#page1 h1",{
    y:100,
    opacity:0,
    delay:0.5,
    duration:0.9,
    stagger:0.3
 })
 gsap.from("#page1 #video-container",{
    scale:0.9,
    opacity:0,
    delay:1.3,
    duration:0.5,
 })
}
loadinganimation()

document.addEventListener("mousemove",function(dets){
      gsap.to("#cursor",{
          left:dets.x,
          top:dets.y
      })
})

var a=document.querySelectorAll(".child")
a.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        gsap.to("#cursor",{
        transform:'translate(-50%,-50%) scale(1)'
    });
    });
    elem.addEventListener("mouseleave",function(){
        gsap.to("#cursor",{
        transform:'translate(-50%,-50%) scale(0)'
    });
    });
});

