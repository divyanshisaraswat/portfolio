import React from "react";
import { Link } from "react-router-dom";
// Use the same file name as in your Home page import
import profilePhoto from "../../assets/profile.jpg.jpeg";

export default function About() {
    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                <div>
                    <img
                        className="mx-auto aspect-[4/5] w-48 rounded-2xl object-cover object-top shadow-lg sm:w-72 md:w-80"
                        src={profilePhoto}
                        alt="Divyanshi Saraswat"
                    />
                </div>

                <div className="space-y-4 text-center md:text-left">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                        A little more about me
                    </h1>
                    <p className="text-lg text-gray-600">
                        I&rsquo;m Divyanshi, an engineering student who loves to learn and
                        is always up for trying something new.
                    </p>
                    <p className="text-gray-600">
                    I&rsquo;m a B.Tech Computer Science and Engineering student at ACET,
                    Aligarh. I like stepping out of my comfort zone and picking up new
                    skills. Right now I&rsquo;m exploring web development and building
                    projects with React.
                    </p>

                    <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center md:justify-start">
                        <Link
                            to="/contact"
                            className="inline-flex items-center rounded-lg bg-orange-700 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-orange-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                        >
                            Contact me
                        </Link>
                        <Link
                            to="/github"
                            className="inline-flex items-center rounded-lg border border-orange-700 px-6 py-3 font-medium text-orange-700 transition hover:bg-orange-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                        >
                            See my GitHub
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}