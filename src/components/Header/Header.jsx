import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV_LINKS = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
    { to: "/github", label: "Github" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 bg-white shadow">
            <nav className="border-gray-200 px-4 py-2.5 lg:px-6">
                <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between">
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="flex items-center gap-2 text-xl font-bold text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                    >
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-700 text-white">
                            DS
                        </span>
                        Divyanshi
                    </Link>

                    <div className="flex items-center gap-2 lg:order-2">
                        <Link
                            to="/contact"
                            onClick={closeMenu}
                            className="rounded-lg border border-orange-700 px-4 py-2 text-sm font-medium text-orange-700 transition hover:bg-orange-700 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 lg:px-5 lg:py-2.5"
                        >
                            Get in touch
                        </Link>

                        {/* Hamburger (mobile only) */}
                        <button
                            type="button"
                            onClick={() => setMenuOpen((open) => !open)}
                            className="ml-1 inline-flex items-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300 lg:hidden"
                            aria-controls="mobile-menu"
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                        >
                            {menuOpen ? (
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>

                    <div
                        id="mobile-menu"
                        className={`${menuOpen ? "block" : "hidden"} w-full items-center justify-between lg:order-1 lg:flex lg:w-auto`}
                    >
                        <ul className="mt-4 flex flex-col font-medium lg:mt-0 lg:flex-row lg:space-x-8">
                            {NAV_LINKS.map(({ to, label }) => (
                                <li key={to}>
                                    <NavLink
                                        to={to}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            `block border-b border-gray-100 py-2 pl-3 pr-4 duration-200 hover:bg-gray-50 hover:text-orange-700 lg:border-0 lg:p-0 lg:hover:bg-transparent ${
                                                isActive ? "text-orange-600" : "text-gray-600"
                                            }`
                                        }
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}