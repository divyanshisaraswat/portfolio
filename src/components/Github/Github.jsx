import React, { useEffect, useState } from "react";

const USERNAME = "divyanshisaraswat";

function Stat({ label, value }) {
    return (
        <div className="rounded-lg bg-gray-50 px-4 py-3 text-center">
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
        </div>
    );
}

function Github() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        fetch(`https://api.github.com/users/${USERNAME}`, {
            signal: controller.signal,
        })
            .then((response) => {
                if (response.status === 404) {
                    throw new Error("GitHub user not found. Check the username.");
                }
                if (response.status === 403) {
                    throw new Error(
                        "GitHub's request limit was reached. Try again in a while."
                    );
                }
                if (!response.ok) {
                    throw new Error("Something went wrong while loading GitHub data.");
                }
                return response.json();
            })
            .then((json) => {
                setData(json);
                setLoading(false);
            })
            .catch((err) => {
                if (err.name === "AbortError") return;
                setError(err.message);
                setLoading(false);
            });

        return () => controller.abort();
    }, []);

    return (
        <div className="mx-auto w-full max-w-md px-4 py-12 sm:py-20">
            {loading && (
                <div
                    className="animate-pulse rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                    role="status"
                    aria-label="Loading GitHub profile"
                >
                    <div className="mx-auto h-28 w-28 rounded-full bg-gray-200" />
                    <div className="mx-auto mt-4 h-5 w-40 rounded bg-gray-200" />
                    <div className="mt-6 grid grid-cols-3 gap-3">
                        <div className="h-16 rounded-lg bg-gray-200" />
                        <div className="h-16 rounded-lg bg-gray-200" />
                        <div className="h-16 rounded-lg bg-gray-200" />
                    </div>
                </div>
            )}

            {!loading && error && (
                <p
                    className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {!loading && data && (
                <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
                    <img
                        src={data.avatar_url}
                        alt={`${data.name || data.login} on GitHub`}
                        className="mx-auto h-28 w-28 rounded-full object-cover shadow"
                    />
                    <h1 className="mt-4 text-2xl font-bold text-gray-900">
                        {data.name || data.login}
                    </h1>
                    <p className="text-gray-600">@{data.login}</p>
                    {data.bio && <p className="mt-3 text-gray-700">{data.bio}</p>}

                    <div className="mt-6 grid grid-cols-3 gap-3">
                        <Stat label="Followers" value={data.followers} />
                        <Stat label="Following" value={data.following} />
                        <Stat label="Repos" value={data.public_repos} />
                    </div>

                    <a
                        href={data.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center rounded-lg bg-orange-700 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-orange-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                    >
                        View GitHub profile
                    </a>
                </div>
            )}
        </div>
    );
}

export default Github;