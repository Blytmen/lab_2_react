
import React, { useState, useEffect } from 'react';
import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";

function App() {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        const hours = new Date().getHours();
        setTheme(hours > 7 && hours < 21 ? "light" : "dark");
    }, []);

    const toggleTheme = () => {
        setTheme(prev => (prev === "light" ? "dark" : "light"));
    };

    return (
        <div className={theme}>
            <style>{`
                .dark .bg-page-wrapper {
                    background-color: #020617 !important;
                    transition: 0.5s;
                }

                .dark header,
                .dark aside,
                .dark main,
                .dark section,
                .dark article,
                .dark .bg-white,
                .dark [class*="bg-slate-"] {
                    background-color: #0f172a !important;
                    color: #e2e8f0 !important;
                    border-color: #1e293b !important;
                }

                .dark h1,
                .dark h2,
                .dark h3,
                .dark h4 {
                    color: #2dd4bf !important;
                }

                .dark p,
                .dark li,
                .dark span {
                    color: #94a3b8 !important;
                }

                .dark [class*="bg-blue-"],
                .dark [class*="bg-slate-50"] {
                    background-color: #1e293b !important;
                }

                .theme-btn {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 1000;
                    padding: 10px 20px;
                    border-radius: 99px;
                    border: none;
                    background: #2563eb;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                }
            `}</style>

            <div className="min-h-screen p-4 md:p-8 bg-slate-100 bg-page-wrapper">

                <button
                    onClick={toggleTheme}
                    className="theme-btn"
                >
                    {theme === "light" ? "Темна тема" : "Світла тема"}
                </button>

                <div className="max-w-6xl mx-auto space-y-4">

                    <Header />

                    <div className="flex flex-col md:flex-row gap-6 items-start">

                        <div className="w-full md:w-1/3">
                            <Experience />
                        </div>

                        <div className="w-full md:w-2/3">
                            <Education />
                        </div>

                    </div>

                    <Footer />

                    <Reviews />

                    <ContactForm />

                </div>
            </div>
        </div>
    );
}

export default App;
