import React from "react";
import { Link } from "react-router-dom";
import profilePhoto from "../../assets/profile.jpg.jpeg";

// TODO: replace with your own photo (put it in /src/assets and import it)
const PHOTO = profilePhoto;

const HIGHLIGHTS = [
    {
        title: "SafeSignal",
        text: "A privacy-focused web safety companion with a journey planner, AI safety checklists and trusted-contact check-ins. Built with React, Node.js, Express and MongoDB.",
        href: "https://github.com/divyanshisaraswat/safesignal",
    },
    {
        title: "Tic Tac Toe",
        text: "A classic Tic Tac Toe game with win and draw detection.",
        href: "https://github.com/divyanshisaraswat/tic-tac-toe-game",
    },
    {
        title: "Amazon clone",
        text: "A shopping site modeled on Amazon\u2019s layout and product browsing.",
    },
];

export default function Home() {
    return (
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Hero */}
            <section className="grid items-center gap-10 py-12 sm:py-20 md:grid-cols-2 md:gap-16">
                <div className="order-2 space-y-6 text-center md:order-1 md:text-left">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                        Hi, I&rsquo;m Divyanshi Saraswat
                    </h1>
                    <p className="mx-auto max-w-md text-lg text-gray-600 md:mx-0">
                        I&rsquo;m an engineering student learning web development and
                        building projects with React.
                    </p>
                    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
                        <Link
                            to="/github"
                            className="inline-flex items-center rounded-lg bg-orange-700 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-orange-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                        >
                            See my GitHub
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center rounded-lg border border-orange-700 px-6 py-3 font-medium text-orange-700 transition hover:bg-orange-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                        >
                            Contact me
                        </Link>
                    </div>
                </div>

                <div className="order-1 md:order-2">
                    <img
                        className="mx-auto aspect-[4/5] w-48 rounded-2xl object-cover shadow-lg sm:w-72 md:w-80"
                        src={PHOTO}
                        alt="Divyanshi Saraswat"
                    />
                </div>
            </section>

            {/* About me */}
            <section className="border-t border-gray-200 py-12 sm:py-20">
                <div className="mx-auto max-w-2xl space-y-4 text-center md:text-left">
                    <h2 className="text-2xl font-semibold text-gray-900 sm:text-4xl">
                        About me
                    </h2>
                    <p className="text-lg text-gray-600">
                        I&rsquo;m an engineering student who loves to learn and is always up
                        for trying something new. I enjoy stepping out of my comfort zone,
                        picking up new skills and collecting new experiences along the way.
                        Right now I&rsquo;m exploring web development, and I&rsquo;m looking
                        for chances to build, learn and grow.
                    </p>
                </div>
            </section>

            {/* Skills / projects */}
            <section className="border-t border-gray-200 py-12 sm:py-20">
                <h2 className="mb-8 text-center text-2xl font-semibold text-gray-900 sm:text-left sm:text-4xl">
                    Projects
                </h2>
                <ul className="grid gap-8 sm:grid-cols-3">
                    {HIGHLIGHTS.map(({ title, text, href }) => (
                        <li key={title} className="text-center sm:text-left">
                            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                            <p className="mt-2 text-gray-600">{text}</p>
                            {href && (
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-block font-medium text-orange-700 hover:text-orange-800 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                                >
                                    View on GitHub
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
            </section>

            {/* Closing call to action */}
            <section className="mb-12 rounded-2xl bg-orange-700 px-6 py-12 text-center text-white sm:mb-20 sm:py-16">
                <h2 className="text-2xl font-semibold sm:text-4xl">
                    Want to work together?
                </h2>
                <p className="mx-auto mt-3 max-w-md text-orange-100">
                    I&rsquo;m always happy to talk about projects, internships or ideas.
                </p>
                <Link
                    to="/contact"
                    className="mt-8 inline-flex items-center rounded-lg bg-white px-6 py-3 font-medium text-orange-700 transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-orange-700"
                >
                    Get in touch
                </Link>
            </section>
        </div>
    );
}