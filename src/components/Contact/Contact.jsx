import React, { useState } from "react";

const EMAIL = "divyasaraswat924@gmail.com";
const GITHUB_URL = "https://github.com/divyanshisaraswat";

const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-gray-800 focus:border-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-700/30";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    // Opens the visitor's email app with the message already filled in.
    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = `Message from ${form.name} via your website`;
        const body = `${form.message}\n\nFrom: ${form.name}\nReply to: ${form.email}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                <div className="space-y-6 rounded-2xl bg-gray-100 p-6 sm:p-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Get in touch
                        </h1>
                        <p className="mt-2 text-lg text-gray-600">
                            Send me a message about a project, an internship or an idea.
                        </p>
                    </div>

                    <ul className="space-y-4 text-gray-700">
                        <li className="flex items-center gap-3">
                            <svg
                                className="h-6 w-6 flex-none text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <a
                                href={`mailto:${EMAIL}`}
                                className="break-all font-medium hover:text-orange-700 hover:underline"
                            >
                                {EMAIL}
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <svg
                                className="h-6 w-6 flex-none text-gray-500"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10 .333A9.911 9.911 0 0 0 6.866 19.65c.5.092.678-.215.678-.477 0-.237-.01-1.017-.014-1.845-2.757.6-3.338-1.169-3.338-1.169a2.627 2.627 0 0 0-1.1-1.451c-.9-.615.07-.6.07-.6a2.084 2.084 0 0 1 1.518 1.021 2.11 2.11 0 0 0 2.884.823c.044-.503.268-.973.63-1.325-2.2-.25-4.516-1.1-4.516-4.9A3.832 3.832 0 0 1 4.7 7.068a3.56 3.56 0 0 1 .095-2.623s.832-.266 2.726 1.016a9.409 9.409 0 0 1 4.962 0c1.89-1.282 2.717-1.016 2.717-1.016.366.83.402 1.768.1 2.623a3.827 3.827 0 0 1 1.02 2.659c0 3.807-2.319 4.644-4.525 4.889a2.366 2.366 0 0 1 .673 1.834c0 1.326-.012 2.394-.012 2.72 0 .263.18.572.681.475A9.911 9.911 0 0 0 10 .333Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <a
                                href={GITHUB_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium hover:text-orange-700 hover:underline"
                            >
                                github.com/divyanshisaraswat
                            </a>
                        </li>
                    </ul>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label htmlFor="name" className="font-medium text-gray-800">
                            Full name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="font-medium text-gray-800">
                            Your email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="font-medium text-gray-800">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            required
                            value={form.message}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </div>

                    <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center rounded-lg bg-orange-700 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-orange-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 sm:w-40"
                    >
                        Send message
                    </button>
                    <p className="text-sm text-gray-500">
                        This opens your email app with the message ready to send.
                    </p>
                </form>
            </div>
        </div>
    );
}