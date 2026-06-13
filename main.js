/* Madisons For Hair — shared interactions */
(function(){
  "use strict";

  // intro overlay
  var intro=document.getElementById("intro");
  if(intro){
    window.addEventListener("load",function(){
      setTimeout(function(){intro.classList.add("done");},1500);
    });
    // safety fallback
    setTimeout(function(){intro.classList.add("done");},2600);
  }

  // nav scroll state
  var nav=document.querySelector("header.nav");
  if(nav){
    var onScroll=function(){
      if(window.scrollY>40)nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
  }

  // mobile menu
  var menuBtn=document.querySelector(".menu-btn");
  var navLinks=document.querySelector(".nav-links");
  if(menuBtn&&navLinks){
    menuBtn.addEventListener("click",function(){navLinks.classList.toggle("open");});
    navLinks.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click",function(){navLinks.classList.remove("open");});
    });
  }

  // scroll reveal
  var reveals=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window && reveals.length){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}
      });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    reveals.forEach(function(el){io.observe(el);});
  }else{
    reveals.forEach(function(el){el.classList.add("in");});
  }

  // hero rolling slides
  var slides=document.querySelectorAll(".hero-slide");
  if(slides.length>1){
    var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!reduce){
      var i=0;
      setInterval(function(){
        slides[i].classList.remove("active");
        i=(i+1)%slides.length;
        slides[i].classList.add("active");
      },6000);
    }
  }
})();
