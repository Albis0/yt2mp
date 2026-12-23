import {VERSION, REPO_URL, LICENSE_URL, ISSUES_URL} from "@/lib/site";

export default function Footer() {
    return (
        <footer className="foot">
            <div className="foot-in wrap">
                <span>yt2mp {VERSION} &middot; &copy; 2026 yt2mp contributors</span>
                <nav className="foot-links" aria-label="Project">
                    <a href={LICENSE_URL} target="_blank" rel="noreferrer">
                        GPL-3.0-or-later
                    </a>
                    <a href="/terms">Terms</a>
                    <a href="mailto:yt2mp@proton.me">Contact</a>
                    <a href="/#privacy">Privacy</a>
                    <a href={REPO_URL} target="_blank" rel="noreferrer">
                        Source
                    </a>
                    <a href={ISSUES_URL} target="_blank" rel="noreferrer">
                        Issues
                    </a>
                </nav>
                <p className="foot-note">
                    Free software, licensed under the GPL-3.0-or-later. yt2mp is not affiliated with or endorsed by YouTube, Spotify, TikTok, Instagram, X or Twitch. Those names belong to their owners.
                </p>
            </div>
        </footer>
    );
}
