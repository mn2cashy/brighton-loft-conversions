"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const reasons = [
  {
    title: "Local Experts",
    desc: "We know Brighton & Hove inside out — from Hove's conservation areas to the Seven Dials terraces. No planning surprise catches us off guard.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Fixed-Price Guarantee",
    desc: "No hidden fees, no nasty surprises. We give you a clear, fixed price upfront so you know exactly where you stand from day one.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Full Project Management",
    desc: "One point of contact from survey to snagging. We coordinate architects, structural engineers, and builders so you don't have to.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Quality Craftsmanship",
    desc: "We don't cut corners. Every joinery detail, every finish, every fitting is done to a standard we're proud to put our name on.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "10-Year Guarantee",
    desc: "Every conversion we complete comes with a comprehensive 10-year structural guarantee. Your peace of mind is built in.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Free Consultation",
    desc: "Not sure what's possible? We'll visit your home, assess your loft, and talk through your options — completely free and with no obligation.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-4">
              Why Choose Us
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Built on{" "}
              <span className="gradient-text">Trust & Quality</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              We&apos;ve been transforming lofts across Brighton & Hove for over
              a decade. Every project is a partnership — we listen, we plan, and
              we deliver spaces that exceed expectations.
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="space-y-6"
            >
              {reasons.map((reason) => (
                <motion.div
                  key={reason.title}
                  variants={itemVariants}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">
                      {reason.title}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass rounded-3xl p-8 gradient-border">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-background flex items-center justify-center overflow-hidden relative">
                {/* Abstract 3D-ish building silhouette */}
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-full p-8 opacity-80"
                  fill="none"
                >
                  {/* Building 1 */}
                  <rect x="40" y="100" width="80" height="150" rx="4" className="fill-amber-500/20 stroke-amber-500/40" strokeWidth="1.5" />
                  <rect x="55" y="120" width="20" height="20" rx="2" className="fill-amber-500/30" />
                  <rect x="85" y="120" width="20" height="20" rx="2" className="fill-amber-500/30" />
                  <rect x="55" y="150" width="20" height="20" rx="2" className="fill-amber-500/20" />
                  <rect x="85" y="150" width="20" height="20" rx="2" className="fill-amber-500/20" />
                  {/* Roof */}
                  <polygon points="40,100 80,50 120,100" className="fill-amber-600/30 stroke-amber-500/40" strokeWidth="1.5" />

                  {/* Building 2 */}
                  <rect x="150" y="60" width="100" height="190" rx="4" className="fill-amber-500/15 stroke-amber-500/30" strokeWidth="1.5" />
                  <rect x="165" y="80" width="25" height="25" rx="2" className="fill-amber-500/25" />
                  <rect x="200" y="80" width="25" height="25" rx="2" className="fill-amber-500/25" />
                  <rect x="165" y="115" width="25" height="25" rx="2" className="fill-amber-500/20" />
                  <rect x="200" y="115" width="25" height="25" rx="2" className="fill-amber-500/20" />
                  <rect x="165" y="150" width="25" height="25" rx="2" className="fill-amber-500/15" />
                  <rect x="200" y="150" width="25" height="25" rx="2" className="fill-amber-500/15" />
                  {/* Dormer */}
                  <rect x="175" y="40" width="50" height="30" rx="3" className="fill-amber-600/20 stroke-amber-500/30" strokeWidth="1.5" />
                  <polygon points="175,40 200,25 225,40" className="fill-amber-600/25 stroke-amber-500/30" strokeWidth="1" />

                  {/* Building 3 */}
                  <rect x="280" y="120" width="80" height="130" rx="4" className="fill-amber-500/20 stroke-amber-500/40" strokeWidth="1.5" />
                  <rect x="295" y="140" width="20" height="20" rx="2" className="fill-amber-500/30" />
                  <rect x="325" y="140" width="20" height="20" rx="2" className="fill-amber-500/30" />
                  <polygon points="280,120 320,70 360,120" className="fill-amber-600/30 stroke-amber-500/40" strokeWidth="1.5" />

                  {/* Stars / particles */}
                  <circle cx="50" cy="30" r="2" className="fill-amber-400/60" />
                  <circle cx="200" cy="15" r="1.5" className="fill-amber-400/40" />
                  <circle cx="350" cy="40" r="2" className="fill-amber-400/60" />
                  <circle cx="100" cy="20" r="1" className="fill-amber-400/30" />
                  <circle cx="300" cy="25" r="1.5" className="fill-amber-400/50" />
                </svg>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-400">Client Rating</div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-amber-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-surface overflow-hidden">
                  <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-amber-600 to-amber-400" />
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>98% Client Satisfaction</span>
                  <span>12+ Years</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
