




Shery.mouseFollower();
Shery.makeMagnet("#magnet");
Shery.imageMasker("#vd_con" /* Element to target.*/, {
  //Parameters are optional.
  mouseFollower: true,
  text: "Play",
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 1,
});





function canvas1(){
  const canvas = document.querySelector("#page1>canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


window.addEventListener("resize", function () {
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
render();
});

function files(index) {
var data = `./intro/intro00.png
./intro/intro01.png
./intro/intro02.png
./intro/intro03.png
./intro/intro04.png
./intro/intro05.png
./intro/intro06.png
./intro/intro07.png
./intro/intro08.png
./intro/intro09.png
./intro/intro10.png
./intro/intro11.png
./intro/intro12.png
./intro/intro13.png
./intro/intro14.png
./intro/intro15.png
./intro/intro16.png
./intro/intro17.png
./intro/intro18.png
./intro/intro19.png
./intro/intro20.png
./intro/intro21.png
./intro/intro22.png
./intro/intro23.png
./intro/intro24.png
./intro/intro25.png
./intro/intro26.png
./intro/intro27.png
./intro/intro28.png
./intro/intro29.png
./intro/intro30.png
./intro/intro31.png
./intro/intro32.png
./intro/intro33.png
./intro/intro34.png
./intro/intro35.png
./intro/intro36.png
./intro/intro37.png
./intro/intro38.png
./intro/intro39.png
./intro/intro40.png
./intro/intro41.png
./intro/intro42.png
./intro/intro43.png
./intro/intro44.png
./intro/intro45.png
./intro/intro46.png
./intro/intro47.png
./intro/intro48.png
./intro/intro49.png
./intro/intro50.png
./intro/intro51.png
./intro/intro52.png
./intro/intro53.png
./intro/intro54.png
./intro/intro55.png
./intro/intro56.png
./intro/intro57.png
./intro/intro58.png
./intro/intro59.png


`
;
return data.split("\n")[index];
}

const frameCount = 59;

const images = [];
const imageSeq = {
frame: 1,
};

for (let i = 0; i < frameCount; i++) {
const img = new Image();
img.src = files(i);
images.push(img);
}

gsap.to(imageSeq, {
frame: frameCount - 1,
snap: "frame",
ease: `none`,
scrollTrigger: {
  scrub:4,
  ease: Power2,
  
  pin:true,
  trigger: `#page1`,
  start: `1%  top`,
  end: `100% 100%`,
  
  // markers:true,
  scroller: `body`,
},
onUpdate: render,
});

images[1].onload = render;

function render() {
scaleImage(images[imageSeq.frame], context);
}

function scaleImage(img, ctx) {
var canvas = ctx.canvas;
var hRatio = canvas.width / img.width;
var vRatio = canvas.height / img.height;
var ratio = Math.max(hRatio, vRatio);
var centerShift_x = (canvas.width - img.width * ratio) / 2;
var centerShift_y = (canvas.height - img.height * ratio) / 2;
ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.drawImage(
  img,
  0,
  0,
  img.width,
  img.height,
  centerShift_x,
  centerShift_y,
  img.width * ratio,
  img.height * ratio
);
}
ScrollTrigger.create({

trigger: "#page1",
pin: true,
scroller: `body`,
start: `1% top`,
end: `bottom 100%`,
// markers:true
});
}
canvas1()


function canvas2(){
  const canvas = document.querySelector("#page2>canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


window.addEventListener("resize", function () {
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
render();
});

function files(index) {
var data = `./alpha/alphaintro000.png
./alpha/alphaintro001.png
./alpha/alphaintro002.png
./alpha/alphaintro003.png
./alpha/alphaintro004.png
./alpha/alphaintro005.png
./alpha/alphaintro006.png
./alpha/alphaintro007.png
./alpha/alphaintro008.png
./alpha/alphaintro009.png
./alpha/alphaintro010.png
./alpha/alphaintro011.png
./alpha/alphaintro012.png
./alpha/alphaintro013.png
./alpha/alphaintro014.png
./alpha/alphaintro015.png
./alpha/alphaintro016.png
./alpha/alphaintro017.png
./alpha/alphaintro018.png
./alpha/alphaintro019.png
./alpha/alphaintro020.png
./alpha/alphaintro021.png
./alpha/alphaintro022.png
./alpha/alphaintro023.png
./alpha/alphaintro024.png
./alpha/alphaintro025.png
./alpha/alphaintro026.png
./alpha/alphaintro027.png
./alpha/alphaintro028.png
./alpha/alphaintro029.png
./alpha/alphaintro030.png
./alpha/alphaintro031.png
./alpha/alphaintro032.png
./alpha/alphaintro033.png
./alpha/alphaintro034.png
./alpha/alphaintro035.png
./alpha/alphaintro036.png
./alpha/alphaintro037.png
./alpha/alphaintro038.png
./alpha/alphaintro039.png
./alpha/alphaintro040.png
./alpha/alphaintro041.png
./alpha/alphaintro042.png
./alpha/alphaintro043.png
./alpha/alphaintro044.png
./alpha/alphaintro045.png
./alpha/alphaintro046.png
./alpha/alphaintro047.png
./alpha/alphaintro048.png
./alpha/alphaintro049.png
./alpha/alphaintro050.png
./alpha/alphaintro051.png
./alpha/alphaintro052.png
./alpha/alphaintro053.png
./alpha/alphaintro054.png
./alpha/alphaintro055.png
./alpha/alphaintro056.png
./alpha/alphaintro057.png
./alpha/alphaintro058.png
./alpha/alphaintro059.png
./alpha/alphaintro060.png
./alpha/alphaintro061.png
./alpha/alphaintro062.png
./alpha/alphaintro063.png
./alpha/alphaintro064.png
./alpha/alphaintro065.png
./alpha/alphaintro066.png
./alpha/alphaintro067.png
./alpha/alphaintro068.png
./alpha/alphaintro069.png
./alpha/alphaintro070.png
./alpha/alphaintro071.png
./alpha/alphaintro072.png
./alpha/alphaintro073.png
./alpha/alphaintro074.png
./alpha/alphaintro075.png
./alpha/alphaintro076.png
./alpha/alphaintro077.png
./alpha/alphaintro078.png
./alpha/alphaintro079.png
./alpha/alphaintro080.png
./alpha/alphaintro081.png
./alpha/alphaintro082.png
./alpha/alphaintro083.png
./alpha/alphaintro084.png
./alpha/alphaintro085.png
./alpha/alphaintro086.png
./alpha/alphaintro087.png
./alpha/alphaintro088.png
./alpha/alphaintro089.png
./alpha/alphaintro090.png
./alpha/alphaintro091.png
./alpha/alphaintro092.png
./alpha/alphaintro093.png
./alpha/alphaintro094.png
./alpha/alphaintro095.png
./alpha/alphaintro096.png
./alpha/alphaintro097.png
./alpha/alphaintro098.png
./alpha/alphaintro099.png

`
;
return data.split("\n")[index];
}

const frameCount = 99;

const images = [];
const imageSeq = {
frame: 1,
};

for (let i = 0; i < frameCount; i++) {
const img = new Image();
img.src = files(i);
images.push(img);
}

gsap.to(imageSeq, {
frame: frameCount - 1,
snap: "frame",
ease: `none`,
scrollTrigger: {
  scrub:2,
  ease: Power1,
  duration:5,
  trigger: `#page2`,
  start: `top top`,
  end: `100% 100%`,
  
  // markers:true,
  scroller: `body`,
},
onUpdate: render,
});

images[1].onload = render;

function render() {
scaleImage(images[imageSeq.frame], context);
}

function scaleImage(img, ctx) {
var canvas = ctx.canvas;
var hRatio = canvas.width / img.width;
var vRatio = canvas.height / img.height;
var ratio = Math.max(hRatio, vRatio);
var centerShift_x = (canvas.width - img.width * ratio) / 2;
var centerShift_y = (canvas.height - img.height * ratio) / 2;
ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.drawImage(
  img,
  0,
  0,
  img.width,
  img.height,
  centerShift_x,
  centerShift_y,
  img.width * ratio,
  img.height * ratio
);
}
ScrollTrigger.create({

trigger: "#page2",
pin: true,
scroller: `body`,
start: `top top`,
end: `60% bottom`,
// markers:true
});
}
canvas2()







var tl = gsap.timeline()

tl.from(".pg2_con",{
  opacity:0,
  y:-20,
  duration:5,
  delay:2,
  scrollTrigger:{
    trigger:"#page2",
    scroller:"body",
    start: "top 50%",
    end: "bottom 100%",
    // markers:true ,
    scrub:true,
  },
 
  


})

tl.to("#elem1",{
   opacity:1,
   delay:0.5,
   scrollTrigger:{
    trigger:"#page3",
    scroller:"body",
    start: "top 50%",
    end: "bottom 100%",
    scrub:true,
  },
  


})

tl.to(".fleftelem",{
  scrollTrigger:{
      scroller:"body",
      trigger:"#page3",
      pin:true,
      start:"top top",
      end:"600% bottom",
      endTrigger:"#elem4",
      scrub:1,
      // markers:true

  },
 y:`-300%`,
 ease: Power1,






})

tl.to(".finalimages img",{
  scale:2,
  opacity:1,
  duration:5,
  delay:1,
  stagger:1.5,
  scrollTrigger:{
    trigger:"#page3",
    scroller:"body",
    start: "top 50%",
    end: "600% 100%",
    endTrigger:"#elem4",
    // markers:true ,
    scrub:true,
  },
  ease: Power1,






})


tl.to(".swiper-slide",{
 
  x:`-500%`,
  scrollTrigger:{
    scroller:"body",
    trigger:"#page3",
    pin:true,
    start:"0.1% top",
    end:"600% bottom",
    endTrigger:"#elem4",
    scrub:1,
    // markers:true
   
},


})





var vdcon = document.querySelector("#vd_con")
var ftved = document.querySelector("#vd_con video")

vdcon.addEventListener("mouseenter",function(){

   ftved.play();
   
})

vdcon.addEventListener("mouseleave",function(){
  ftved.pause();
  
})

function canvas3(){
  const canvas = document.querySelector("#page5 canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


window.addEventListener("resize", function () {
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
render();
});

function files(index) {
var data = `./EndScreen/EndScreen00.png
./EndScreen/EndScreen01.png
./EndScreen/EndScreen02.png
./EndScreen/EndScreen03.png
./EndScreen/EndScreen04.png
./EndScreen/EndScreen05.png
./EndScreen/EndScreen06.png
./EndScreen/EndScreen07.png
./EndScreen/EndScreen08.png
./EndScreen/EndScreen09.png
./EndScreen/EndScreen10.png
./EndScreen/EndScreen11.png
./EndScreen/EndScreen12.png
./EndScreen/EndScreen13.png
./EndScreen/EndScreen14.png
./EndScreen/EndScreen15.png
./EndScreen/EndScreen16.png
./EndScreen/EndScreen17.png
./EndScreen/EndScreen18.png
./EndScreen/EndScreen19.png
./EndScreen/EndScreen20.png
./EndScreen/EndScreen21.png
./EndScreen/EndScreen22.png
./EndScreen/EndScreen23.png
./EndScreen/EndScreen24.png
./EndScreen/EndScreen25.png
./EndScreen/EndScreen26.png
./EndScreen/EndScreen27.png
./EndScreen/EndScreen28.png
./EndScreen/EndScreen29.png
./EndScreen/EndScreen30.png
./EndScreen/EndScreen31.png
./EndScreen/EndScreen32.png
./EndScreen/EndScreen33.png
./EndScreen/EndScreen34.png
./EndScreen/EndScreen35.png
./EndScreen/EndScreen36.png
./EndScreen/EndScreen37.png
./EndScreen/EndScreen38.png
./EndScreen/EndScreen39.png
./EndScreen/EndScreen40.png
./EndScreen/EndScreen41.png
./EndScreen/EndScreen42.png
./EndScreen/EndScreen43.png
./EndScreen/EndScreen44.png
./EndScreen/EndScreen45.png
./EndScreen/EndScreen46.png
./EndScreen/EndScreen47.png
./EndScreen/EndScreen48.png
./EndScreen/EndScreen49.png
./EndScreen/EndScreen50.png
./EndScreen/EndScreen51.png
./EndScreen/EndScreen52.png
./EndScreen/EndScreen53.png
./EndScreen/EndScreen54.png
./EndScreen/EndScreen55.png
./EndScreen/EndScreen56.png
./EndScreen/EndScreen57.png
./EndScreen/EndScreen58.png
./EndScreen/EndScreen59.png
./EndScreen/EndScreen60.png
./EndScreen/EndScreen61.png
./EndScreen/EndScreen62.png
./EndScreen/EndScreen63.png
./EndScreen/EndScreen64.png
./EndScreen/EndScreen65.png
./EndScreen/EndScreen66.png
`
;
return data.split("\n")[index];
}

const frameCount = 66;

const images = [];
const imageSeq = {
frame: 1,
};

for (let i = 0; i < frameCount; i++) {
const img = new Image();
img.src = files(i);
images.push(img);
}

gsap.to(imageSeq, {
frame: frameCount - 1,
snap: "frame",
ease: `none`,
scrollTrigger: {
  scrub:4,
  ease: Power1,
  duration:5,
  trigger: `#page5`,
  start: `top top`,
  end: `120% 100%`,
  
  // markers:true,
  scroller: `body`,
},
onUpdate: render,
});

images[1].onload = render;

function render() {
scaleImage(images[imageSeq.frame], context);
}

function scaleImage(img, ctx) {
var canvas = ctx.canvas;
var hRatio = canvas.width / img.width;
var vRatio = canvas.height / img.height;
var ratio = Math.max(hRatio, vRatio);
var centerShift_x = (canvas.width - img.width * ratio) / 2;
var centerShift_y = (canvas.height - img.height * ratio) / 2;
ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.drawImage(
  img,
  0,
  0,
  img.width,
  img.height,
  centerShift_x,
  centerShift_y,
  img.width * ratio,
  img.height * ratio
);
}
ScrollTrigger.create({

trigger: "#page5",
pin: true,
scroller: `body`,
start: `top top`,
end: `100% bottom`,
// markers:true
});
}
canvas3()


var textcon5 = document.querySelector("#page5")


textcon5.addEventListener("mouseenter",function(){

  Shery.textAnimate(".pg5_con>h1" /* Element to target.*/, {
    //Parameters are optional.
    style: 2,
    y: 10,
    delay: 0.1,
    duration: 2,
    ease: "cubic-bezier(0.23, 1, 0.320, 1)",
    multiplier: 0.1,
  });
  
  
  
   
})

textcon5.addEventListener("mouseleave",function(){
  
  
})

var textcon6 = document.querySelector("#pricing")


textcon6.addEventListener("mouseenter",function(){

  Shery.textAnimate("#pricing>#mrp>h3" /* Element to target.*/, {
    //Parameters are optional.
    style: 1,
    y: 10,
    delay: 0.1,
    duration: 2,
    ease: "cubic-bezier(0.23, 1, 0.320, 1)",
    multiplier: 0.1,
  });
  
  
  
   
})

textcon6.addEventListener("mouseleave",function(){
  
  
})