import { auth } from "../firebase/firebase-config.js";

import {
    onAuthStateChanged,
    EmailAuthProvider,
    reauthenticateWithCredential,
    updatePassword,
    sendPasswordResetEmail,
    signOut
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

import {
    db
} from "../firebase/firebase-config.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";


await window.navbarReady;


/* ==========================================
   PROFILE
========================================== */

const profileBtn =
    document.getElementById("profileBtn");

const mobileProfileBtn =
    document.getElementById("mobileProfileBtn");

const profileModal =
    document.getElementById("profileModal");

const closeProfile =
    document.getElementById("closeProfile");

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");

const profilePhone =
    document.getElementById("profilePhone");

const passwordModal =
    document.getElementById("passwordModal");

const changePasswordBtn =
    document.getElementById("changePasswordBtn");

const mobilePasswordBtn =
    document.getElementById("mobilePasswordBtn");

const closePassword =
    document.getElementById("closePassword");

const closePasswordBtn =
    document.getElementById("closePasswordBtn");

const updatePasswordBtn =
    document.getElementById("updatePasswordBtn");

const forgotPasswordLink =
    document.getElementById("forgotPasswordLink");

const closeProfileBtn =
    document.getElementById("closeProfileBtn");

const saveProfileBtn =
    document.getElementById("saveProfileBtn");


/* ==========================================
   LOGIN CHECK
========================================== */

onAuthStateChanged(auth, async (user) => {

    if (user) {

        /* =========================
           LOGGED IN
           ========================= */

        localStorage.setItem(
            "fixoservAuthState",
            "logged-in"
        );

        if (window.setNavbarAuthState) {

            window.setNavbarAuthState(
                "logged-in"
            );

        }


        /* =========================
           LOAD USER PROFILE
           ========================= */

        const snap =
            await getDoc(
                doc(
                    db,
                    "users",
                    user.uid
                )
            );


        if (snap.exists()) {

            const data =
                snap.data();


            if (profileName) {

                profileName.value =
                    data.name ||
                    data.fullName ||
                    "";

            }


            if (profileEmail) {

                profileEmail.value =
                    data.email || "";

            }


            if (profilePhone) {

                profilePhone.value =
                    data.phone || "";

            }

        }


    } else {

        /* =========================
           LOGGED OUT
           ========================= */

        localStorage.setItem(
            "fixoservAuthState",
            "logged-out"
        );


        if (window.setNavbarAuthState) {

            window.setNavbarAuthState(
                "logged-out"
            );

        }

    }

});



/* ==========================================
   PROFILE
========================================== */

if (profileBtn) {

    profileBtn.addEventListener(
        "click",
        (e) => {

            e.preventDefault();


            if (
                typeof window.closeNavbarMenus ===
                "function"
            ) {

                window.closeNavbarMenus();

            }


            if (profileModal) {

                profileModal.style.display =
                    "flex";

            }

        }
    );

}


if (mobileProfileBtn) {

    mobileProfileBtn.addEventListener(
        "click",
        (e) => {

            e.preventDefault();


            const mobileNav =
                document.getElementById(
                    "mobileNav"
                );


            if (mobileNav) {

                mobileNav.classList.remove(
                    "show"
                );

            }


            if (profileModal) {

                profileModal.style.display =
                    "flex";

            }

        }
    );

}


/* ==========================================
   CHANGE PASSWORD POPUP
========================================== */

if (changePasswordBtn) {

    changePasswordBtn.addEventListener(
        "click",
        (e) => {

            e.preventDefault();


            if (
                typeof window.closeNavbarMenus ===
                "function"
            ) {

                window.closeNavbarMenus();

            }


            if (passwordModal) {

                passwordModal.style.display =
                    "flex";

            }

        }
    );

}


if (mobilePasswordBtn) {

    mobilePasswordBtn.addEventListener(
        "click",
        (e) => {

            e.preventDefault();


            const mobileNav =
                document.getElementById(
                    "mobileNav"
                );


            if (mobileNav) {

                mobileNav.classList.remove(
                    "show"
                );

            }


            if (passwordModal) {

                passwordModal.style.display =
                    "flex";

            }

        }
    );

}


if (closePassword) {

    closePassword.addEventListener(
        "click",
        () => {

            if (passwordModal) {

                passwordModal.style.display =
                    "none";

            }

        }
    );

}


if (closePasswordBtn) {

    closePasswordBtn.addEventListener(
        "click",
        () => {

            if (passwordModal) {

                passwordModal.style.display =
                    "none";

            }

        }
    );

}


if (closeProfile) {

    closeProfile.addEventListener(
        "click",
        () => {

            if (profileModal) {

                profileModal.style.display =
                    "none";

            }

        }
    );

}


if (closeProfileBtn) {

    closeProfileBtn.addEventListener(
        "click",
        () => {

            if (profileModal) {

                profileModal.style.display =
                    "none";

            }

        }
    );

}


/* ==========================================
   SAVE PROFILE
========================================== */

if (saveProfileBtn) {

    saveProfileBtn.addEventListener(
        "click",
        async () => {

            const user =
                auth.currentUser;


            if (!user) {
                return;
            }


            try {

                await updateDoc(

                    doc(
                        db,
                        "users",
                        user.uid
                    ),

                    {

                        name:
                            document.getElementById(
                                "profileName"
                            ).value,

                        phone:
                            document.getElementById(
                                "profilePhone"
                            ).value

                    }

                );


                showToast(
                    "Profile Updated Successfully."
                );


                if (profileModal) {

                    profileModal.style.display =
                        "none";

                }

            }

            catch (error) {

                console.error(error);


                showToast(
                    "Unable to update profile.",
                    "error"
                );

            }

        }
    );

}


/* ==========================================
   CHANGE PASSWORD
========================================== */

if (updatePasswordBtn) {

    updatePasswordBtn.addEventListener(
        "click",
        async () => {

            const currentPassword =
                document.getElementById(
                    "currentPassword"
                ).value;


            const newPassword =
                document.getElementById(
                    "newPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "confirmNewPassword"
                ).value;


            if (
                newPassword !==
                confirmPassword
            ) {

                showToast(
                    "Passwords do not match."
                );

                return;

            }


            try {

                const user =
                    auth.currentUser;


                const credential =
                    EmailAuthProvider.credential(

                        user.email,

                        currentPassword

                    );


                await reauthenticateWithCredential(

                    user,

                    credential

                );


                await updatePassword(

                    user,

                    newPassword

                );


                showToast(
                    "Password Updated Successfully."
                );


                if (passwordModal) {

                    passwordModal.style.display =
                        "none";

                }

            }

            catch (error) {

                showToast(
                    error.message
                );

            }

        }
    );

}


/* ==========================================
   FORGOT PASSWORD
========================================== */

if (forgotPasswordLink) {

    forgotPasswordLink.addEventListener(
        "click",
        async (e) => {

            e.preventDefault();


            const user =
                auth.currentUser;


            if (!user) {

                showToast(
                    "No logged-in user found.",
                    "error"
                );

                return;

            }


            try {

                await sendPasswordResetEmail(

                    auth,

                    user.email

                );


                showToast(
                    "Password reset email sent."
                );

            }

            catch (error) {

                showToast(
                    error.message,
                    "error"
                );

            }

        }
    );

}


/* ==========================================
   SHOW / HIDE PASSWORDS
========================================== */

function togglePassword(
    inputId,
    iconId
) {

    const input =
        document.getElementById(
            inputId
        );


    const icon =
        document.getElementById(
            iconId
        );


    if (!input || !icon) {
        return;
    }


    icon.addEventListener(
        "click",
        () => {

            if (
                input.type ===
                "password"
            ) {

                input.type =
                    "text";


                icon.classList.remove(
                    "fa-eye"
                );


                icon.classList.add(
                    "fa-eye-slash"
                );

            }

            else {

                input.type =
                    "password";


                icon.classList.remove(
                    "fa-eye-slash"
                );


                icon.classList.add(
                    "fa-eye"
                );

            }

        }
    );

}


togglePassword(
    "currentPassword",
    "toggleCurrentPassword"
);


togglePassword(
    "newPassword",
    "toggleNewPassword"
);


togglePassword(
    "confirmNewPassword",
    "toggleConfirmPassword"
);


/* ==========================================
   LOGOUT
========================================== */

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


const mobileLogoutBtn =
    document.getElementById(
        "mobileLogoutBtn"
    );


if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        async (e) => {

            e.preventDefault();


            const result =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (!result) {
                return;
            }


            try {

                localStorage.setItem(
                    "fixoservAuthState",
                    "logged-out"
                );


                if (
                    window.setNavbarAuthState
                ) {

                    window.setNavbarAuthState(
                        "logged-out"
                    );

                }


                await signOut(auth);


                window.location.href =
                    "login.html";

            }

            catch (error) {

                console.error(error);


                showToast(
                    "Logout Failed.",
                    "error"
                );

            }

        }
    );

}


if (mobileLogoutBtn) {

    mobileLogoutBtn.addEventListener(
        "click",
        async (e) => {

            e.preventDefault();


            const result =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (!result) {
                return;
            }


            try {

                localStorage.setItem(
                    "fixoservAuthState",
                    "logged-out"
                );


                if (
                    window.setNavbarAuthState
                ) {

                    window.setNavbarAuthState(
                        "logged-out"
                    );

                }


                await signOut(auth);


                window.location.href =
                    "login.html";

            }

            catch (error) {

                console.error(error);


                showToast(
                    "Logout Failed.",
                    "error"
                );

            }

        }
    );

}


/* ==========================================
   TOAST NOTIFICATION
========================================== */

function showToast(
    message,
    type = "success"
) {

    const toast =
        document.getElementById(
            "toast"
        );


    if (!toast) {
        return;
    }


    toast.className = "";


    toast.classList.add(
        type
    );


    if (
        type ===
        "success"
    ) {

        toast.innerHTML =
            `<i class="fa-solid fa-circle-check"></i> ${message}`;

    }

    else {

        toast.innerHTML =
            `<i class="fa-solid fa-circle-xmark"></i> ${message}`;

    }


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        3000
    );

}