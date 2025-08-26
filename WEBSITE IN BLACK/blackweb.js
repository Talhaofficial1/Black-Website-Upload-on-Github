const scroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true
});

var main = document.querySelector(".main");
var cursur = document.querySelector(".cursurcircle");

function circlemove(xscale,yscale){
    window.addEventListener("mousemove",function(move){
cursur.style.left = move.clientX + "px";
cursur.style.top = move.clientY + "px";
cursur.style.transform = `translate(-50%, -50%) scale(${xscale} , ${yscale})`
})
}
circlemove();

function animation(){
    var anim = gsap.timeline();
    anim.from(".navbar",{
        y: "-10",
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut
    })
    .to(".boundingelem",{
        y: 0,
        duration: 1.5,
        delay: -1,
        stagger: .2,
        ease: Expo.easeInOut
    })
    .from(".texticon",{
        y: "-10",
        opacity: 0,
        delay: -1,
        duration: 1.5,
        ease: Expo.easeInOut
    })

}
animation();

// for changing the shape of the circle when cursor will move
var timerout;
function circleshapechange(){
    setInterval(timerout);
    var xscale = 1;
    var yscale = 1;
    var xprev = 0;
    var yprev = 0;
    window.addEventListener("mousemove",function(dets){
      var xdiff = dets.clientX - xprev;
     var ydiff = dets.clientY - yprev;
     
      xscale = gsap.utils.clamp(0.8,1.2,xdiff) 
      yscale = gsap.utils.clamp(0.8,1.2,ydiff)
      
       xprev = dets.clientX;
       yprev = dets.clientY

      circlemove(xscale,yscale);

      setTimeout(function(){
         cursur.style.transform = `translate(-50%, -50%) scale(1,1)`
      
      },100)

    })
}
circleshapechange();

// after hero section 

function animationimages() {

document.querySelectorAll(".elem").forEach(function(elem) {
  const image = elem.querySelector("img");

  var rotate = 0;
  var diffrotate = 0;

  elem.addEventListener("mousemove", function(dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrotate = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(image, {
      opacity: 1,
      ease: Power4,
      top: diff,
      left: dets.clientX,
      duration: 0.5,
      rotate: gsap.utils.clamp(-20,20,diffrotate)
    });
  });

  elem.addEventListener("mouseenter", function() {
    gsap.to(image, {
      opacity: 1
    });
  });

  elem.addEventListener("mouseleave", function() {
    gsap.to(image, {
      opacity: 0
    });
  });
});
  
}

animationimages();




