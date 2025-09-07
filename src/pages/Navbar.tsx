import React from 'react';
import logo from '../assets/logo.png'
import { motion } from "framer-motion";



function Navbar() {
    return (
        <div className="w-[100vw] relative container overflow-x-hidden">
            <a href="#landing" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white text-black px-3 py-2 rounded">Skip to content</a>
            <motion.div initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
                className="navbar w-full py-4 backdrop-blur-sm top-0 left-0 fixed z-50">
                <div className="w-full flex justify-between container items-center z-10 mx-auto border-b border-white/30 py-1">
                    <a href="#landing" className="w-[6rem]"><img className="object-scale-down" src={logo} alt="Ali Badvi logo" /></a>
                    <nav className="flex gap-1 sm:pr-12 text-white font-semibold">
                        <a href="#works" className="hover:text-gray-300">works,</a>
                        <a href="#about" className="hover:text-gray-300">about,</a>
                        <a href="#contact" className="hover:text-gray-300">contact</a>
                    </nav>
                </div>
            </motion.div>
        </div>
    );
}


export default Navbar;
