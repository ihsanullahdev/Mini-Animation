// gsap.from(".page1 .box", {
//   //   opacity: 0,
//   scale: 1,
//   duration: 2,
//   delay: 1,
//   rotate: 360,
// });
// gsap.from(".page2 .box", {
//   //   opacity: 0,
//   scale: 0,
//   duration: 2,
//   delay: 1,
//   rotate: 360,
//   scrollTrigger: {
//     trigger: ".page2 ",
//     markers: true,
//     start: "top 60%",
//     end: "top 30%",
//     scrub: 5,
//   },
// });
// gsap.from(".page3 .box", {
//   //   opacity: 0,
//   scale: 1,
//   duration: 2,
//   delay: 1,
//   rotate: 360,
// });
let intialPath = "M 10 100 Q 500 100 1230 100";
let finalPath = "M 10 100 Q 500 100 1230 100";

let string = document.querySelector(".string");

string.addEventListener("mousemove", function (dets) {
  Path = `M 10 100 Q 500 ${dets.x} 1230 100`;
  gsap.to("svg path", {
    attr: { d: Path },
    duration: 0.3,
    ease: "power3.out",
  });
});
string.addEventListener("mouseleave", function (dets) {
  gsap.to("svg Path", {
    attr: { d: finalPath },
    duration: 1.5,
    ease: "elastic.out(1,0.2)",
  });
});

gsap.from("h1", {
  opacity: 0,
  duration: 2,
  delay: 1,
  scale: 0,
  color: "read",
});
