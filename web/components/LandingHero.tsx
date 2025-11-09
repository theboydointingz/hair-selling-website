"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CrowdCanvas from "./CrowdCanvas";
import LandingHeader from "./LandingHeader";

const LandingHero = () => {
  return (
    <div className="relative min-h-screen w-full bg-white text-black overflow-hidden">
      <LandingHeader />
      {/* Crowd Canvas Background */}
      <div className="absolute bottom-0 h-full w-full z-0">
        <CrowdCanvas src="/images/peeps/all-peeps.png" rows={15} cols={7} />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block"
          >
            <span className="relative text-xs uppercase leading-tight opacity-60 tracking-wider">
              Premium Hair & Wigs
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight"
          >
            <span className="block">Discover Your</span>
            <span className="block bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent">
              Perfect Style
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Premium quality wigs and hair extensions. Made with 100% human hair
            for the most natural look and feel.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link
              href="/shop"
              className="group relative px-8 py-4 bg-black text-white rounded-lg font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10">Shop Now</span>
              <motion.div
                className="absolute inset-0 bg-gray-900"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Link>
            <Link
              href="/shop"
              className="px-8 py-4 bg-white border-2 border-black text-black rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-gray-50 hover:scale-105"
            >
              Browse Collection
            </Link>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">100% Human Hair</div>
              <div className="text-sm text-gray-600">Premium quality materials</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">Free Shipping</div>
              <div className="text-sm text-gray-600">On orders over R500</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">Easy Returns</div>
              <div className="text-sm text-gray-600">30-day return policy</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-gray-400 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LandingHero;

