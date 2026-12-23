"use client";

import {useEffect} from "react";

// A link like /#privacy points at a collapsed <details>; open it so the
// visitor lands on the text, not on a closed row.
export default function OpenOnHash() {
    useEffect(() => {
        const open = () => {
            const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
            if (el instanceof HTMLDetailsElement) {
                el.open = true;
                el.scrollIntoView();
            }
        };
        open();
        window.addEventListener("hashchange", open);
        return () => window.removeEventListener("hashchange", open);
    }, []);
    return null;
}
