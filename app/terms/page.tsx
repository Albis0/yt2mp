import type {Metadata} from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import {ISSUES_URL, LICENSE_URL, SITE_URL} from "@/lib/site";

export const metadata: Metadata = {
    title: "Terms of use",
    description: "The terms for using yt2mp: you are responsible for what you download, and the software comes without warranty or liability.",
    alternates: {canonical: `${SITE_URL}/terms`},
};

export default function Terms() {
    return (
        <div className="page">
            <header className="nav">
                <div className="nav-in">
                    <a className="nav-id" href="/" aria-label="yt2mp, back to the home page">
                        <Image src="/icon.png" alt="" width={24} height={24} />
                        <span>yt2mp</span>
                    </a>
                    <nav className="nav-links" aria-label="Page">
                        <a href="/#privacy">Privacy</a>
                    </nav>
                    <a className="btn btn-solid btn-small" href="/#download">
                        Download
                    </a>
                </div>
            </header>

            <main className="wrap legal">
                <h1>Terms of use</h1>
                <p className="meta">Last updated 5 December 2026</p>

                <h2>1. Agreeing to these terms</h2>
                <p>
                    By downloading, installing or using yt2mp (the desktop app, the Android app or this website) you agree to these terms. If you do not agree, do not use it.
                </p>

                <h2>2. What yt2mp is</h2>
                <p>
                    yt2mp is free software under the <a href={LICENSE_URL}>GPL-3.0-or-later</a>. It runs on your own computer or phone. We do not host, store, proxy or index any video, audio or other content, and we do not decide what you fetch with it. Nothing in these terms takes away the rights the GPL gives you.
                </p>

                <h2>3. You are responsible for what you do with it</h2>
                <ul>
                    <li>You are solely responsible for every link you paste, every file you download or convert, and how you use those files.</li>
                    <li>Only download or convert content you have the right to keep: your own uploads, public domain, Creative Commons, or material you are otherwise permitted to save.</li>
                    <li>Downloading from a site can break that site&apos;s own terms of service. Following them is your job, not ours.</li>
                    <li>Respect copyright and other laws where you live. yt2mp is meant for personal use and is not meant to help anyone infringe copyright.</li>
                </ul>

                <h2>4. No warranty</h2>
                <p>
                    yt2mp is provided &ldquo;as is&rdquo;, without any warranty of any kind, express or implied, including fitness for a particular purpose and non-infringement. Sites change without notice and downloads can stop working at any time.
                </p>

                <h2>5. No liability</h2>
                <p>
                    To the maximum extent the law allows, the authors and contributors are not liable for any damage, loss or claim that comes from using or being unable to use yt2mp. That includes lost data, damaged files, restrictions or bans on your accounts with other services, and any legal consequence of what you downloaded. If the law does not allow a limit above, it applies only as far as the law permits.
                </p>

                <h2>6. Other services and names</h2>
                <p>
                    yt2mp is not affiliated with or endorsed by YouTube, Spotify, TikTok, Instagram, X, Twitch or Groq. Those names belong to their owners and are used only to say what the software works with. The optional AI features send the text described in the <a href="/#privacy">Privacy</a> section to a server that passes it to Groq, and you use them under Groq&apos;s own terms as well.
                </p>

                <h2>7. Changes</h2>
                <p>
                    These terms can change. The date at the top says when they last did, and every version is kept in the public history of this site&apos;s repository. Using yt2mp after a change means you accept the new terms.
                </p>

                <h2>8. Contact</h2>
                <p>
                    Questions or complaints, including a copyright concern: email <a href="mailto:yt2mp@proton.me">yt2mp@proton.me</a> or <a href={ISSUES_URL}>open an issue</a>.
                </p>
            </main>

            <Footer />
        </div>
    );
}
