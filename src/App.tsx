// src/App.tsx
import React, { useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import Navbar from './pages/Navbar';
import ScrollToTop from "./ScrollToTop";

function App() {
    useEffect(() => {
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, []);



    return (
        <>
            <ScrollToTop />
            <Navbar />
            <LandingPage />
        </>
    );
}

export default App;
