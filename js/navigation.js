/* =========================================================
   FIXOSERV
   SMOOTH PAGE NAVIGATION
   ========================================================= */

"use strict";

(() => {

    if (window.__fixoservNavigationLoaded) {
        return;
    }

    window.__fixoservNavigationLoaded = true;


    /* =========================================================
       SETTINGS
       ========================================================= */

    const NAVBAR_ID = "navbar";

    const INTERNAL_PAGES = [
        "index.html",
        "about.html",
        "services.html",
        "booking.html",
        "contact.html",
        "my-bookings.html"
    ];


    /* =========================================================
       CHECK INTERNAL LINK
       ========================================================= */

    function isInternalLink(link) {

        if (!link) {
            return false;
        }

        if (
            link.target === "_blank" ||
            link.hasAttribute("download")
        ) {
            return false;
        }

        const href =
            link.getAttribute("href");

        if (!href || href === "#") {
            return false;
        }

        if (
            href.startsWith("http://") ||
            href.startsWith("https://") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:")
        ) {
            return false;
        }

        let url;

        try {
            url = new URL(
                href,
                window.location.href
            );
        }
        catch {
            return false;
        }

        if (
            url.origin !==
            window.location.origin
        ) {
            return false;
        }

        const page =
            url.pathname
                .split("/")
                .pop()
                .toLowerCase();

        return INTERNAL_PAGES.includes(page);
    }


    /* =========================================================
       CLOSE NAVBAR
       ========================================================= */

    function closeMenus() {

        if (
            typeof window.closeNavbarMenus ===
            "function"
        ) {
            window.closeNavbarMenus();
        }

    }


    /* =========================================================
       FETCH PAGE
       ========================================================= */

    async function fetchPage(url) {

        const response =
            await fetch(
                url,
                {
                    cache: "no-store"
                }
            );

        if (!response.ok) {
            throw new Error(
                `Page load failed: ${response.status}`
            );
        }

        return await response.text();
    }


    /* =========================================================
       EXTRACT PAGE
       ========================================================= */

    function extractPage(html) {

        const parser =
            new DOMParser();

        const document =
            parser.parseFromString(
                html,
                "text/html"
            );

        return document;
    }


/* =========================================================
   UPDATE PAGE HEAD
   ========================================================= */

async function updateHead(newDocument) {

    /* -----------------------------------------------------
       UPDATE TITLE
    ----------------------------------------------------- */

    document.title =
        newDocument.title;


    /* -----------------------------------------------------
       GET STYLESHEETS FROM NEW PAGE
    ----------------------------------------------------- */

    const newStyles =
        Array.from(
            newDocument.head.querySelectorAll(
                'link[rel="stylesheet"]'
            )
        );


    const currentStyles =
        Array.from(
            document.head.querySelectorAll(
                'link[rel="stylesheet"]'
            )
        );


    /* -----------------------------------------------------
       LOAD MISSING STYLESHEETS
    ----------------------------------------------------- */

    for (
        const newStyle of newStyles
    ) {

        const href =
            newStyle.href;

        if (!href) {
            continue;
        }


        const alreadyLoaded =
            currentStyles.some(
                currentStyle =>
                    currentStyle.href === href
            );


        if (alreadyLoaded) {
            continue;
        }


        const style =
            document.createElement(
                "link"
            );


        style.rel =
            "stylesheet";

        style.href =
            href;


        document.head.appendChild(
            style
        );


        /*
         * Wait until the stylesheet
         * is actually loaded.
         */
        await new Promise(
            resolve => {

                style.addEventListener(
                    "load",
                    resolve,
                    {
                        once: true
                    }
                );

                style.addEventListener(
                    "error",
                    resolve,
                    {
                        once: true
                    }
                );

            }
        );

    }

}


    /* =========================================================
       REPLACE PAGE BODY
       ========================================================= */

    function replacePage(newDocument) {

        const currentNavbar =
            document.getElementById(
                NAVBAR_ID
            );

        const currentChildren =
            Array.from(
                document.body.children
            );

        /*
         * Remove everything except
         * the shared navbar.
         */
        currentChildren.forEach(
            element => {

                if (
                    element !==
                    currentNavbar
                ) {
                    element.remove();
                }

            }
        );


        /*
         * Copy the new page body.
         */
        const newChildren =
            Array.from(
                newDocument.body.children
            );


        newChildren.forEach(
            element => {

                /*
                 * Never copy another navbar.
                 */
                if (
                    element.id ===
                    NAVBAR_ID
                ) {
                    return;
                }

                document.body.appendChild(
                    element
                );

            }
        );

    }


    /* =========================================================
       RELOAD PAGE SCRIPTS
       ========================================================= */

    async function reloadScripts() {

        const scripts =
            Array.from(
                document.body.querySelectorAll(
                    "script"
                )
            );

        for (
            const oldScript of scripts
        ) {

            /*
             * Do not reload navigation.js.
             */
            if (
                oldScript.src.includes(
                    "navigation.js"
                )
            ) {
                continue;
            }


            /*
             * Do not reload navbar.js.
             * The navbar must stay alive.
             */
            if (
                oldScript.src.includes(
                    "navbar.js"
                )
            ) {
                continue;
            }


            const newScript =
                document.createElement(
                    "script"
                );


            /*
             * Copy attributes.
             */
            for (
                const attribute of
                oldScript.attributes
            ) {

                newScript.setAttribute(
                    attribute.name,
                    attribute.value
                );

            }


            /*
             * Inline script.
             */
            if (!oldScript.src) {

                newScript.textContent =
                    oldScript.textContent;

            }


            /*
             * Remove old script.
             */
            oldScript.remove();


            /*
             * Load replacement script.
             */
            document.body.appendChild(
                newScript
            );


            /*
             * Wait for external scripts.
             */
            if (
                newScript.src
            ) {

                await new Promise(
                    resolve => {

                        newScript.addEventListener(
                            "load",
                            resolve,
                            {
                                once: true
                            }
                        );

                        newScript.addEventListener(
                            "error",
                            resolve,
                            {
                                once: true
                            }
                        );

                    }
                );

            }

        }

    }


    /* =========================================================
       UPDATE NAVBAR
       ========================================================= */

    function updateNavbar() {

        /*
         * The navbar itself stays in the DOM.
         * Only active page needs updating.
         */

        const links =
            document.querySelectorAll(
                ".fs-nav-links a[data-page]," +
                " #mobileNav a[data-page]"
            );


        const currentPage =
            window.location.pathname
                .split("/")
                .pop()
                .toLowerCase() ||
                "index.html";


        links.forEach(
            link => {

                const page =
                    (
                        link.getAttribute(
                            "data-page"
                        ) || ""
                    ).toLowerCase();


                link.classList.toggle(
                    "active",
                    page === currentPage
                );

            }
        );

    }


    /* =========================================================
       SMOOTH NAVIGATION
       ========================================================= */

    async function navigate(
        url,
        pushState = true
    ) {

        closeMenus();


        /*
         * Prevent double clicks.
         */
        if (
            document.body.classList.contains(
                "fs-page-loading"
            )
        ) {
            return;
        }


        document.body.classList.add(
            "fs-page-loading"
        );


        try {

            const html =
                await fetchPage(url);


            const newDocument =
                extractPage(html);


            /*
             * Browser View Transition
             * when supported.
             */
            const changePage =
                async () => {

                    replacePage(
    newDocument
);

await updateHead(
    newDocument
);

                    if (pushState) {

                        window.history.pushState(
                            {
                                fixoserv: true
                            },
                            "",
                            url
                        );

                    }

                    updateNavbar();

                    await reloadScripts();

                    updateNavbar();

                };


            if (
                typeof document.startViewTransition ===
                "function"
            ) {

                await document
                    .startViewTransition(
                        changePage
                    )
                    .finished;

            }
            else {

                await changePage();

            }


            window.scrollTo(
                {
                    top: 0,
                    behavior: "instant"
                }
            );

        }
        catch (error) {

            console.error(
                "FixoServ Navigation Error:",
                error
            );

            /*
             * If anything fails, use normal
             * browser navigation instead of
             * leaving the page broken.
             */
            window.location.href = url;

        }
        finally {

            document.body.classList.remove(
                "fs-page-loading"
            );

        }

    }


    /* =========================================================
       CLICK LISTENER
       ========================================================= */

    document.addEventListener(
        "click",
        event => {

            const link =
                event.target.closest("a");


            if (
                !isInternalLink(link)
            ) {
                return;
            }


            /*
             * Allow Ctrl/Cmd click,
             * Shift click, etc.
             */
            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
            ) {
                return;
            }


            const url =
                new URL(
                    link.getAttribute("href"),
                    window.location.href
                );


            /*
             * Same page.
             */
            if (
                url.pathname ===
                window.location.pathname &&
                url.search ===
                window.location.search
            ) {
                return;
            }


            event.preventDefault();

            navigate(
                url.href
            );

        },
        true
    );


    /* =========================================================
       BACK / FORWARD
       ========================================================= */

    window.addEventListener(
        "popstate",
        () => {

            navigate(
                window.location.href,
                false
            );

        }
    );


    /* =========================================================
       PAGE SHOW
       ========================================================= */

    window.addEventListener(
        "pageshow",
        () => {

            closeMenus();

        }
    );


})();