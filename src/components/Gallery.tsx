"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    title: "Hove Regency Townhouse",
    type: "Dormer Loft",
    desc: "A stunning two-bedroom dormer conversion with en-suite, built into a Grade II listed Regency townhouse in Hove's conservation area.",
    color: "from-amber-500/20 to-amber-600/10",
  },
  {
    title: "Seven Dials Family Home",
    type: "Mansard Loft",
    desc: "Complete mansard conversion adding a master bedroom, walk-in wardrobe, and luxury bathroom to a Victorian terrace in central Brighton.",
    color: "from-amber-400/20 to-amber-500/10",
  },
  {
    title: "Kemp Town Seaview",
    type: "Velux Conversion",
    desc: "Bright, airy Velux loft conversion with panoramic sea views. Created a home office and guest bedroom with stunning natural light.",
    color: "from-amber-600/20 to-amber-700/10",
  },
  {
    title: "Hove Park Modern",
    type: "Hip-to-Gable",
    desc: "Hip-to-gable extension transforming a cramped 1930s semi-detached loft into a spacious master suite with en-suite bathroom.",
    color: "from-amber-500/20 to-amber-600/10",
  },
  {
    title: "Preston Park Victorian",
    type: "Dormer & Side Extension",
    desc: "Combined rear dormer and side extension creating a generous fifth bedroom and family bathroom in a large Victorian property.",
    color: "from-amber-400/20 to-amber-500/10",
  },
  {
    title: "Rottingdean Character Home",
    type: "Full Design & Build",
    desc: "Complete loft transformation with bespoke built-in storage, skylights, and a Juliet balcony overlooking the South Downs.",
    color: "from-amber-600/20 to-amber-700/10",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="gallery" ref={ref} className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-amber-950/5 to-background pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-4">
            Our Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Recent <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Every loft we transform tells a story. Here&apos;s a look at some of
            our favourite Brighton & Hove conversions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group card-3d glass rounded-2xl overflow-hidden gradient-border"
            >
              {/* Project Image Placeholder */}
              <div
                className={`aspect-[4/3] bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
              >
                {/* Animated pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 200 150" className="w-full h-full">
                    <rect x="30" y="30" width="50" height="80" rx="2" className="fill-amber-500/30" />
                    <rect x="90" y="40" width="40" height="70" rx="2" className="fill-amber-500/20" />
                    <rect x="140" y="50" width="30" height="60" rx="2" className="fill-amber-500/25" />
                    <polygon points="30,30 55,10 80,30" className="fill-amber-600/30" />
                    <polygon points="90,40 110,20 130,40" className="fill-amber-600/20" />
                    <polygon points="140,50 155,35 170,50" className="fill-amber-600/25" />
                  </svg>
                </div>

                <motion.div
                  animate={{
                    scale: hoveredIndex === i ? 1.1 : 1,
                    rotate: hoveredIndex === i ? 2 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-2">
                    <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="text-xs text-amber-300 font-medium">
                    Photo Coming Soon
                  </div>
                </motion.div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="text-xs text-amber-400 font-medium uppercase tracking-wider mb-2">
                  {project.type}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
