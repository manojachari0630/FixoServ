// ============================================================
// FIXOSERV - SHARED NAVBAR
// STABLE NAVBAR FOR ALL PAGES
// ============================================================

(() => {

    "use strict";

    const BREAKPOINT = 850;

    const NAVBAR_CACHE_KEY = "fixoserv-navbar-html";

    // Prevent double initialization
    if (window.__fixoservNavbarLoaded) {
        return;
    }

    window.__fixoservNavbarLoaded = true;


    // ============================================================
    // CREATE NAVBAR CONTAINER
    // ============================================================

    function getNavbarContainer() {

        let container = document.getElementById("navbar");

        if (!container) {

            container = document.createElement("div");
            container.id = "navbar";

            document.body.prepend(container);
        }

        return container;
    }


    // ============================================================
    // SET AUTH STATE
    // ============================================================

 function setNavbarAuthState(state) {

    const accountArea =
        document.querySelector(".account-area");

    const guestMenu =
        document.getElementById("guestMenu");

    const userMenu =
        document.getElementById("userMenu");

    const mobileGuestMenu =
        document.getElementById("mobileGuestMenu");

    const mobileUserMenu =
        document.getElementById("mobileUserMenu");


    if (!accountArea) {
        return;
    }


    // ============================================================
    // LOGGED IN
    // ============================================================

    if (state === "logged-in") {

        accountArea.classList.remove(
            "auth-pending",
            "auth-guest"
        );

        accountArea.classList.add("auth-user");


        if (guestMenu) {
            guestMenu.style.display = "none";
        }

        if (userMenu) {
            userMenu.style.display = "";
        }


        // MOBILE USER MENU
        if (mobileGuestMenu) {
            mobileGuestMenu.style.setProperty(
                "display",
                "none",
                "important"
            );
        }

        if (mobileUserMenu) {
            mobileUserMenu.style.setProperty(
                "display",
                "block",
                "important"
            );
        }

    }


    // ============================================================
    // LOGGED OUT
    // ============================================================

    else if (state === "logged-out") {

        accountArea.classList.remove(
            "auth-pending",
            "auth-user"
        );

        accountArea.classList.add("auth-guest");


        if (guestMenu) {
            guestMenu.style.display = "";
        }

        if (userMenu) {
            userMenu.style.display = "none";
        }


        // MOBILE GUEST MENU
        if (mobileGuestMenu) {
            mobileGuestMenu.style.setProperty(
                "display",
                "block",
                "important"
            );
        }

        if (mobileUserMenu) {
            mobileUserMenu.style.setProperty(
                "display",
                "none",
                "important"
            );
        }

    }

}

    // ============================================================
    // ACTIVE PAGE
    // ============================================================

    function setActivePage() {

        let currentPage =
            window.location.pathname
                .split("/")
                .pop()
                .toLowerCase();

        if (!currentPage) {
            currentPage = "index.html";
        }


        const links =
            document.querySelectorAll(
                ".fs-nav-links a[data-page], #mobileNav a[data-page]"
            );


        links.forEach(link => {

            const page =
                (
                    link.getAttribute("data-page") || ""
                ).toLowerCase();

            link.classList.toggle(
                "active",
                page === currentPage
            );
        });
    }


    // ============================================================
    // MOBILE MENU
    // ============================================================

    function closeMobileMenu() {

        const button =
            document.getElementById("mobileMenuBtn");

        const mobileNav =
            document.getElementById("mobileNav");


        if (mobileNav) {
            mobileNav.classList.remove("show");
        }

        if (button) {

            button.setAttribute(
                "aria-expanded",
                "false"
            );

            button.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

        document.body.classList.remove(
            "mobile-menu-open"
        );
    }


    function openMobileMenu() {

        const button =
            document.getElementById("mobileMenuBtn");

        const mobileNav =
            document.getElementById("mobileNav");


        if (!button || !mobileNav) {
            return;
        }


        mobileNav.classList.add("show");

        button.setAttribute(
            "aria-expanded",
            "true"
        );

        button.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        document.body.classList.add(
            "mobile-menu-open"
        );
    }


    function toggleMobileMenu() {

        const mobileNav =
            document.getElementById("mobileNav");

        if (!mobileNav) {
            return;
        }


        if (mobileNav.classList.contains("show")) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }


    // ============================================================
    // DESKTOP ACCOUNT MENU
    // ============================================================

function closeAccountMenu() {

    const button =
        document.getElementById("menuBtn");

    const dropdown =
        document.getElementById("menuDropdown");

    const userMenu =
        document.getElementById("userMenu");


    if (dropdown) {

        dropdown.classList.remove("show");

        dropdown.style.position = "";

        dropdown.style.top = "";

        dropdown.style.right = "";

        dropdown.style.left = "";

        dropdown.style.zIndex = "";


        /*
         * Put dropdown back inside userMenu
         * after closing.
         */

        if (
            userMenu &&
            dropdown.parentElement !== userMenu
        ) {

            userMenu.appendChild(dropdown);

        }

    }


    if (button) {

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        button.setAttribute(
            "aria-label",
            "Open account menu"
        );

    }

}


function openAccountMenu() {

    const button =
        document.getElementById("menuBtn");

    const dropdown =
        document.getElementById("menuDropdown");

    const accountArea =
        document.querySelector(".account-area");


    if (!button || !dropdown) {
        return;
    }


    if (
        accountArea &&
        !accountArea.classList.contains("auth-user")
    ) {
        return;
    }


    /* =====================================================
       MOVE DROPDOWN TO BODY
       This prevents the Home hero/video from covering it.
       ===================================================== */

    if (dropdown.parentElement !== document.body) {

        document.body.appendChild(dropdown);

    }


    /* =====================================================
       POSITION DROPDOWN BESIDE MENU BUTTON
       ===================================================== */

    const buttonRect =
        button.getBoundingClientRect();


    dropdown.style.position = "fixed";

    dropdown.style.top =
        `${buttonRect.bottom + 12}px`;

    dropdown.style.right =
        `${window.innerWidth - buttonRect.right}px`;

    dropdown.style.left = "auto";

    dropdown.style.zIndex = "999999";


    /* =====================================================
       SHOW MENU
       ===================================================== */

    dropdown.classList.add("show");


    button.setAttribute(
        "aria-expanded",
        "true"
    );

    button.setAttribute(
        "aria-label",
        "Close account menu"
    );

}


    function toggleAccountMenu() {

        const dropdown =
            document.getElementById("menuDropdown");

        if (!dropdown) {
            return;
        }


        if (dropdown.classList.contains("show")) {
            closeAccountMenu();
        } else {
            openAccountMenu();
        }
    }


    // ============================================================
    // CLOSE ALL MENUS
    // ============================================================

    function closeNavbarMenus() {

        closeMobileMenu();
        closeAccountMenu();
    }


    window.closeNavbarMenus =
        closeNavbarMenus;


    // ============================================================
    // EVENTS
    // ============================================================

    function setupNavbarEvents() {

        const mobileButton =
            document.getElementById("mobileMenuBtn");


        if (mobileButton) {

            mobileButton.addEventListener(
                "click",
                event => {

                    event.preventDefault();
                    event.stopPropagation();

                    toggleMobileMenu();
                }
            );
        }


        const accountButton =
            document.getElementById("menuBtn");


        if (accountButton) {

            accountButton.addEventListener(
                "click",
                event => {

                    event.preventDefault();
                    event.stopPropagation();

                    toggleAccountMenu();
                }
            );
        }


        const mobileNav =
            document.getElementById("mobileNav");


        if (mobileNav) {

            mobileNav.addEventListener(
                "click",
                event => {

                    const link =
                        event.target.closest("a");

                    if (!link) {
                        return;
                    }

                    closeMobileMenu();
                }
            );
        }


        // Close desktop account menu outside click
        document.addEventListener(
            "click",
            event => {

                const dropdown =
                    document.getElementById("menuDropdown");

                const button =
                    document.getElementById("menuBtn");


                if (
                    dropdown &&
                    button &&
                    !dropdown.contains(event.target) &&
                    !button.contains(event.target)
                ) {

                    closeAccountMenu();
                }
            }
        );


        // ESC
        document.addEventListener(
            "keydown",
            event => {

                if (event.key === "Escape") {
                    closeNavbarMenus();
                }
            }
        );


        // Resize
        window.addEventListener(
            "resize",
            () => {

                if (window.innerWidth > BREAKPOINT) {
                    closeMobileMenu();
                } else {
                    closeAccountMenu();
                }
            }
        );
    }


    // ============================================================
    // LOAD NAVBAR
    // ============================================================

    async function loadNavbar() {

        const container =
            getNavbarContainer();


        // Keep navbar invisible while it is being prepared
        


        try {

          let html =
    sessionStorage.getItem(
        NAVBAR_CACHE_KEY
    );

if (!html) {

    const response =
        await fetch(
            "/components/navbar.html",
            {
                 cache: "no-cache"
            }
        );

    if (!response.ok) {
        throw new Error(
            `Navbar could not be loaded: ${response.status}`
        );
    }

    html =
        await response.text();

    sessionStorage.setItem(
        NAVBAR_CACHE_KEY,
        html
    );
}

container.innerHTML = html;


            // IMPORTANT:
            // Keep authentication in pending state.
            // Do NOT show Login/Register temporarily.
            const accountArea =
                document.querySelector(".account-area");

            if (accountArea) {
                accountArea.classList.add("auth-pending");
            }


            const guestMenu =
                document.getElementById("guestMenu");

            const userMenu =
                document.getElementById("userMenu");

            const mobileGuestMenu =
                document.getElementById("mobileGuestMenu");

            const mobileUserMenu =
                document.getElementById("mobileUserMenu");


            if (guestMenu) {
                guestMenu.style.display = "none";
            }

            if (userMenu) {
                userMenu.style.display = "none";
            }

            if (mobileGuestMenu) {
                mobileGuestMenu.style.display = "none";
            }

            if (mobileUserMenu) {
                mobileUserMenu.style.display = "none";
            }


            setActivePage();

            setupNavbarEvents();


            window.navbarLoaded = true;


            // Reveal navbar only after everything above is ready
          
            return true;

        }

        catch (error) {

            console.error(
                "FixoServ Navbar Error:",
                error
            );

            container.innerHTML = "";

            window.navbarLoaded = false;

            return false;
        }
    }


    // ============================================================
    // PUBLIC AUTH FUNCTION
    // ============================================================

    window.setNavbarAuthState =
        setNavbarAuthState;


    // ============================================================
    // START
    // ============================================================

    window.navbarReady =
        loadNavbar();

})();