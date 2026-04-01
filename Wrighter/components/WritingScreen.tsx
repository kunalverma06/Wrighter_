"use client";
import { useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Music } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import WritingComp from "./WritingComp";
import { MusicComp } from "./Music";

export interface Notes {
  id: string;
  title: string;
  createdAt: string;
  sections: {
    id: string;
    title: string;
    content: string;
  }[];
}

const Writing = ({ content }: { content: Notes[] }) => {
  const [selected, setSelect] = useState<Notes>(content[0]);
  const [index, setIndex] = useState(0);
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = async (newIndex: number) => {
    if (newIndex < 0 || newIndex >= selected.sections.length) return;

    setIndex(newIndex);
    const offset = -newIndex * window.innerWidth;

    await controls.start({
      x: offset,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
    });
  };

  return (
    <div className="flex h-screen bg-gradient-to-t from-purple-300 to-slate-500 overflow-hidden relative">
     
     
      {/* Floating Add Button */}
      <button className="p-2 rounded-lg hover:bg-white/10 transition-all bg-black absolute bottom-6 right-6 z-20">
        <Plus className="w-6 h-6 text-white/70" />
      </button>

      {/* Main Content */}
      <div className="flex-1 relative flex flex-col items-center justify-center overflow-hidden">
        {/* Music Visual */}
        <div className="absolute top-0 left-0">
          <MusicComp />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between w-full px-8 py-4 border-b border-black bg-white/20 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Music className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-black font-medium">Writing Mode</span>
          </div>
          <span className="text-xs text-black">
            {new Date(selected.createdAt || Date.now()).toLocaleDateString()}
          </span>
        </div>

        {/* Scrollable Sections */}
        <motion.div
          ref={containerRef}
          className="flex w-max h-full justify-start cursor-grab active:cursor-grabbing "
          animate={controls}
          drag="x"
          dragConstraints={{
            left: -(selected.sections.length - 1) * window.innerWidth,
            right: 0,
          }}
          dragElastic={0.15}
          dragMomentum={true}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >
          {selected.sections.map((section) => (
            <div
              key={section.id}
              className="h-full   flex relative pr-[10rem] p-10"
            >
              <WritingComp content={section} />
            </div>
          ))}
        </motion.div>

        {/* Scroll Buttons */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center items-center gap-4 bg-transparent z-20">
          <button
            onClick={() => scrollToIndex(index - 1)}
            className="p-2 bg-white/30 rounded-full hover:bg-black/80 transition-all"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => scrollToIndex(index + 1)}
            className="p-2 bg-white/30 rounded-full hover:bg-green-500/80 transition-all"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Writing;
