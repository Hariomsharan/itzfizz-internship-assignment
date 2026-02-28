import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import car from "../assets/McLaren 720S 2022 top view.png";
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const carRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2000", // Length of the scroll experience
          scrub: 1, // Links animation progress to scrollbar
          pin: true, // Keeps the section fixed while animating
          anticipatePin: 1,
        },
      });

      // 1. Move the car across the screen
      tl.to(carRef.current, { x: "95vw", ease: "none" }, 0);

      // 2. Expand the green trail background
      tl.to(trailRef.current, { width: "100%", ease: "none" }, 0);

      // 3. Reveal Stat Boxes sequentially during the scroll progress
      tl.to("#box1", { opacity: 1, y: 0, duration: 0.5 }, 0.1)
        .to("#box2", { opacity: 1, y: 0, duration: 0.5 }, 0.3)
        .to("#box3", { opacity: 1, y: 0, duration: 0.5 }, 0.5)
        .to("#box4", { opacity: 1, y: 0, duration: 0.5 }, 0.7);
    }, containerRef);

    return () => ctx.revert();
  }, []);


  return (
    <main className="bg-[#121212] font-sans overflow-hidden">
      {/* Animation Section */}
      <section
        ref={containerRef}
        className="relative h-screen w-full flex flex-col items-center justify-center bg-[#d1d1d1] overflow-hidden"
      >
        {/* Top Stat Boxes */}
        <div className="absolute top-[10%] w-full flex justify-end space-x-10 px-30 z-20">
          <StatBox
            id="box1"
            num="58%"
            text="Increase in pick up point use"
            bgColor="bg-[#def54f]"
          />
          <StatBox
            id="box3"
            num="27%"
            text="Increase in pick up point use"
            bgColor="bg-[#333] text-white"
          />
        </div>

        {/* The Road/Track Container */}
        <div className="relative w-full h-42 bg-[#1e1e1e] flex items-center shadow-2xl overflow-hidden">
          {/* Green Trail*/}
          <div
            ref={trailRef}
            className="absolute left-0 top-0 h-full bg-[#45db7d] w-0 z-0"
          />

          {/* Headline Container */}
          <div className="relative flex justify-center ml-10">
            <h1 className="text-9xl font-bold uppercase text-[#1e1e1e]">
              WELCOME ITZFIZZ
            </h1>
          </div>

          {/* The Car Asset */}
          <div
            ref={carRef}
            className="absolute -left-25 z-30 pointer-events-none"
          >
            <img
              src={car} // Ensure this image is in your public folder
              alt="car"
              className="h-42 object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Bottom Stat Boxes */}
        <div className="absolute bottom-[10%] w-full flex justify-end space-x-10 px-40 z-20">
          <StatBox
            id="box2"
            num="23%"
            text="Decreased in customer phone calls"
            bgColor="bg-[#6ac9ff]"
          />
          <StatBox
            id="box4"
            num="40%"
            text="Decreased in customer phone calls"
            bgColor="bg-[#fa7328]"
          />
        </div>
      </section>
    </main>
  );
};

const StatBox = ({ id, num, text, bgColor }) => (
  <div
    id={id}
    className={`opacity-0 translate-y-10 p-6 rounded-2xl flex flex-col shadow-xl w-64 ${bgColor}`}
  >
    <span className="text-5xl font-black italic leading-none">
      {num}
    </span>
    <span className="text-[10px] font-semibold uppercase tracking-widest mt-3 leading-tight opacity-80">
      {text}
    </span>
  </div>
);

export default Hero;
