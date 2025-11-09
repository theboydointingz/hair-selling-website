"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";

const STAGGER = 0.035;

const TextRoll: React.FC<{
  children: string;
  className?: string;
  center?: boolean;
}> = ({ children, className, center = false }) => {
  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className={cn("relative block overflow-hidden", className)}
      style={{
        lineHeight: 0.75,
      }}
    >
      <div>
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: {
                  y: 0,
                },
                hovered: {
                  y: "-100%",
                },
              }}
              transition={{
                ease: "easeInOut",
                delay,
              }}
              className="inline-block"
              key={i}
            >
              {l}
            </motion.span>
          );
        })}
      </div>
      <div className="absolute inset-0">
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: {
                  y: "100%",
                },
                hovered: {
                  y: 0,
                },
              }}
              transition={{
                ease: "easeInOut",
                delay,
              }}
              className="inline-block"
              key={i}
            >
              {l}
            </motion.span>
          );
        })}
      </div>
    </motion.span>
  );
};

export const Skiper58: React.FC<{
  navigationItems: Array<{
    name: string;
    href: string;
    description?: string;
    badge?: React.ReactNode;
  }>;
  orientation?: "horizontal" | "vertical";
}> = ({ navigationItems, orientation = "vertical" }) => {
  const isHorizontal = orientation === "horizontal";
  
  return (
    <ul className={cn(
      "bs flex flex-1 items-center gap-1.5 rounded-2xl px-7 py-3 backdrop-blur-sm",
      isHorizontal ? "flex-row" : "min-h-full w-full flex-col justify-center"
    )}>
      {navigationItems.map((item, index) => (
        <li
          className="relative flex cursor-pointer flex-col items-center overflow-visible"
          key={index}
        >
          <Link href={item.href} className="relative flex items-start">
            <TextRoll
              center
              className={cn(
                "font-extrabold uppercase leading-[0.8] tracking-[-0.03em] transition-colors",
                isHorizontal 
                  ? "text-xl lg:text-2xl" 
                  : "text-4xl lg:text-5xl"
              )}
            >
              {item.name}
            </TextRoll>
            {item.badge && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export { TextRoll };

