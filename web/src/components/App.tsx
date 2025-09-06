import React, { useState } from "react";
import { debugData } from "../utils/debugData";
import { fetchNui } from "../utils/fetchNui";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";


import blue from "../img/blue.png";
import red from "../img/red.png";
import yellow from "../img/yellow.jpg";

const images = [blue, red, yellow];

debugData([{ action: "setVisible", data: true }]);

const MENU = [
  { id: 1, label: "HOME" },
  { id: 2, label: "EVENT" },
  { id: 3, label: "EVENT" },
  { id: 4, label: "EVENT" },
  { id: 5, label: "EVENT" },
  { id: 6, label: "EVENT" },
];

const App: React.FC = () => {
  const [active, setActive] = useState(1);
  const [slide, setSlide] = useState(0);

  const nextSlide = () => setSlide((s) => (s + 1) % images.length);
  const prevSlide = () => setSlide((s) => (s - 1 + images.length) % images.length);
  const goTo = (i: number) => setSlide(i);

  return (
    <div className="flex items-center justify-center h-screen bg-black/50">
      <div className="w-[115vh] h-[88vh] flex flex-col">
        {/* ========== MENU BAR ========== */}
        <div className="grid grid-cols-6 gap-[1vh] mb-[1vh]">
          {MENU.map((item) => {
            const isActive = item.id === active;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={[
                  "group w-full h-[5.5vh] transition-colors duration-200 border-[0.3vh]",
                  isActive
                    ? "bg-[#4c3a1b]/70 border-[#ea9403]"
                    : "bg-black/30 border-transparent hover:bg-[#4c3a1b]/70 hover:border-[#ea9403]",
                ].join(" ")}
              >
                <span
                  className={[
                    "relative -top-[0.1vh] text-[2.3vh] font-bold leading-tight transition-colors duration-200",
                    isActive
                      ? "text-[#ea9403] underline decoration-[0.3vh] underline-offset-[0.6vh]"
                      : "text-white group-hover:text-[#ea9403] group-hover:underline group-hover:decoration-[0.3vh] group-hover:underline-offset-[0.6vh]",
                  ].join(" ")}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* ========== CONTENT AREA ========== */}
        <div className="w-full h-[81.5vh] border-[0.3vh] border-[#ea9403] bg-black/40 flex flex-col">
          {/* announcement bar */}
          <div className="w-full h-[7vh] text-white text-[2vh] flex items-center mx-[4vh]">
            <span className="font-bold text-[#ea9403] mr-2">Announcement:</span>
            <span>ข้อความประกาศ…</span>
          </div>

          {/* SLIDER */}
          <div className="flex-1 mx-[1.5vh] mb-[1.5vh] rounded-[0.3vh] relative overflow-hidden">

            <img
              src={images[slide]}
              alt={`slide-${slide}`}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            />


            <div className="absolute bottom-[8vh] left-1/2 -translate-x-1/2
                            flex flex-col items-center gap-[0.6vh]
                            px-[1.2vh] py-[0.6vh] backdrop-blur-sm rounded-lg">

              <div className="flex items-center gap-[1.2vh] text-white text-[1.6vh]">
                <button
                  onClick={prevSlide}
                  className="px-[0.5vh] py-[0.2vh] hover:text-[#ea9403] transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeftIcon className="w-[2.5vh] h-[2.5vh]" />
                </button>

                <span>Page {slide + 1} of {images.length}</span>

                <button
                  onClick={nextSlide}
                  className="px-[0.5vh] py-[0.2vh] hover:text-[#ea9403] transition-colors"
                  aria-label="Next"
                >
                  <ChevronRightIcon className="w-[2.5vh] h-[2.5vh]" />
                </button>
              </div>


              <div className="flex gap-[0.6vh]">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className="w-[3vh] h-[0.8vh] rounded-full  overflow-hidden ring-1 ring-white/20"
                    aria-label={`Go to slide ${i + 1}`}
                  >
                    <div
                      className={[
                        "h-full rounded-full transition-all duration-300 pointer-events-none",
                        i === slide ? "w-full bg-[#ea9403]" : "w-0 bg-transparent",
                      ].join(" ")}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
          {/* /SLIDER */}
        </div>
      </div>
    </div>
  );
};

export default App;
