"use client";
import React, { useState } from "react";
import SliderItem from "./SliderItem";
import { images } from "@/utils/constant";
import { imageItem } from "@/utils/types";
export default function Slider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const moveSliderItem = (type: "prev" | "next") => {
    if (type === "prev") {
      setActiveIndex((ind) => ind - 1);
    } else {
      setActiveIndex((ind) => ind + 1);
    }
  };
  return (
    <div>
      <div className="text-center m-2 font-semibold">Slider</div>
      <div className="mx-auto w-full sm:w-[80%] md:w-[60%] lg:w-[40%] shadow-md relative">
        {images.map((item: imageItem, index: number) => (
          <div
            className={`flex ${index !== activeIndex && "hidden"}`}
            key={item.title}
          >
            <SliderItem item={item} />
          </div>
        ))}
      </div>
      <div>
        <button
          disabled={activeIndex === 0}
          onClick={() => moveSliderItem("prev")}
          className="absolute top-[38%] left-[30%] p-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {"<"}
        </button>
        <button
          disabled={activeIndex === images.length - 1}
          onClick={() => moveSliderItem("next")}
          className="absolute top-[38%] right-[30%] p-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {">"}
        </button>
      </div>
      <div className="flex justify-center m-5 gap-3">
        <button
          className="bg-blue-500 text-white px-2 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={activeIndex === 0}
          onClick={() => moveSliderItem("prev")}
        >
          <span className="text-md font-bold">Prev</span>
        </button>
        <button
          disabled={activeIndex === images.length - 1}
          className="bg-blue-500 text-white px-2 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => moveSliderItem("next")}
        >
          <span className="text-md font-bold">Next</span>
        </button>
      </div>
    </div>
  );
}
