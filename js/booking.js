import { auth, db } from "../firebase/firebase-config.js";

import {
    collection,
    addDoc,
    serverTimestamp,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";


import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";


const bookingsRef = collection(db, "bookings");

/*=========================================
LOGIN CHECK - FAST
=========================================*/

let currentUser = null;
let isAuthenticated = false;

function getAuthElements() {
    return {
        loader: document.getElementById("authCheckLoader"),
        form: document.getElementById("bookingForm"),
        message: document.getElementById("notAuthMessage")
    };
}

function showNotAuthenticatedState() {
    const { loader, form, message } = getAuthElements();
    if (loader) loader.style.display = "none";
    if (form) form.style.display = "none";
    if (message) message.style.display = "block";
    isAuthenticated = false;
}

function showAuthenticatedState() {
    const { loader, form, message } = getAuthElements();
    if (loader) loader.style.display = "none";
    if (message) message.style.display = "none";
    if (form) form.style.display = "block";
    isAuthenticated = true;
}

function requireAuth() {
    if (!isAuthenticated) {
        alert("Please login first to book a service.");
        return false;
    }
    return true;
}

// Check user authentication
onAuthStateChanged(auth, (user) => {
    currentUser = user;

    if (user) {
        showAuthenticatedState();
    } else {
        showNotAuthenticatedState();
    }
});

/*=========================================
FIXOSERV BOOKING SYSTEM
=========================================*/

const pages = document.querySelectorAll(".step-page");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");
const steps = document.querySelectorAll(".step");
const progressBar = document.getElementById("progressBar");
const form = document.getElementById("bookingForm");
const successPopup = document.getElementById("successPopup");

let current = 0;

/* Prevent multiple booking submissions */
let isSubmitting = false;

const confirmButton =
    form?.querySelector('button[type="submit"]');

/*=========================================
SHOW STEP
=========================================*/

function showStep(index) {

    pages.forEach(page => page.classList.remove("active"));
    pages[index].classList.add("active");

    steps.forEach((step, i) => {

        if (i <= index) {

            step.classList.add("active");

        } else {

            step.classList.remove("active");

        }

    });

    progressBar.style.width =
        ((index + 1) / pages.length) * 100 + "%";

    updateSummary();

}

/*=========================================
CURRENT LOCATION
=========================================*/

const useLocationBtn =
    document.getElementById("useLocationBtn");

const locationStatus =
    document.getElementById("locationStatus");

const locationMapLink =
    document.getElementById("locationMapLink");


let detectedLatitude = null;
let detectedLongitude = null;
let detectedLocationLink = "";


if (useLocationBtn) {

    useLocationBtn.addEventListener("click", function () {

        if (!navigator.geolocation) {

            locationStatus.textContent =
                "Location is not supported by this browser.";

            locationStatus.className =
                "location-status error";

            return;

        }


        locationStatus.textContent =
            "Getting your current location...";

        locationStatus.className =
            "location-status";

        useLocationBtn.disabled = true;

        useLocationBtn.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Getting Location...';


        navigator.geolocation.getCurrentPosition(

            async function (position) {

                detectedLatitude =
                    position.coords.latitude;

                detectedLongitude =
                    position.coords.longitude;


                /* ===============================
                   GOOGLE MAPS LOCATION LINK
                =============================== */

                detectedLocationLink =
                    `https://www.google.com/maps?q=${detectedLatitude},${detectedLongitude}`;


                if (locationMapLink) {

                    locationMapLink.href =
                        detectedLocationLink;

                    locationMapLink.classList.add("show");

                }


                /* ===============================
                   REVERSE GEOCODING
                =============================== */

                try {

                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${detectedLatitude}&lon=${detectedLongitude}`
                    );


                    if (!response.ok) {

                        throw new Error(
                            "Address lookup failed."
                        );

                    }


                    const data =
                        await response.json();

                    const address =
                        data.address || {};


                    /* STREET / COLONY */

                    const street =
                        address.road ||
                        address.neighbourhood ||
                        address.suburb ||
                        address.residential ||
                        address.village ||
                        "";


                    /* CITY */

                    const city =
                        address.city ||
                        address.town ||
                        address.municipality ||
                        address.county ||
                        address.village ||
                        "";


                    /* PINCODE */

                    const pincode =
                        address.postcode ||
                        "";


                    /* ===============================
                       FILL EXISTING ADDRESS FIELDS
                    =============================== */

                    const streetInput =
                        document.getElementById("street");

                    const cityInput =
                        document.getElementById("city");

                    const pincodeInput =
                        document.getElementById("pincode");


                    if (streetInput) {

                        streetInput.value =
                            street;

                    }


                    if (cityInput) {

                        cityInput.value =
                            city;

                    }


                    if (pincodeInput) {

                        pincodeInput.value =
                            pincode;

                    }


                    /* ===============================
                       SUCCESS MESSAGE
                    =============================== */

                    locationStatus.textContent =
                        "✓ Location detected and address filled successfully.";

                    locationStatus.className =
                        "location-status success";


                    /* Update booking summary */

                    updateSummary();


                }

                catch (error) {

                    console.error(
                        "LOCATION ADDRESS ERROR:",
                        error
                    );


                    locationStatus.textContent =
                        "Location detected, but address could not be found. Please enter the address manually.";

                    locationStatus.className =
                        "location-status error";

                }


                /* Restore button */

                useLocationBtn.disabled = false;

                useLocationBtn.innerHTML =
                    '<i class="fa-solid fa-location-crosshairs"></i> Use My Location';

            },


            function (error) {

                console.error(
                    "LOCATION ERROR:",
                    error
                );


                if (error.code === 1) {

                    locationStatus.textContent =
                        "Location permission denied. Please allow location access.";

                }

                else if (error.code === 2) {

                    locationStatus.textContent =
                        "Your location could not be determined.";

                }

                else if (error.code === 3) {

                    locationStatus.textContent =
                        "Location request timed out. Please try again.";

                }

                else {

                    locationStatus.textContent =
                        "Unable to get your location.";

                }


                locationStatus.className =
                    "location-status error";


                useLocationBtn.disabled =
                    false;


                useLocationBtn.innerHTML =
                    '<i class="fa-solid fa-location-crosshairs"></i> Use My Location';

            },


            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }

        );

    });

}



/*=========================================
VALIDATION
=========================================*/

function validateStep(step) {

    const required =
        pages[step].querySelectorAll("[required]");

    for (let input of required) {

       if (input.type === "checkbox") {

    const checked =
        pages[step].querySelectorAll('input[name="service"]:checked');

    if (checked.length === 0) {

        alert("Please select at least one service.");

        return false;

    }

}

        else if (input.value.trim() === "") {

            input.focus();

            alert("Please fill all required fields.");

            return false;

        }

    }

    return true;

}

/*=========================================
NEXT BUTTON
=========================================*/

nextBtns.forEach(button => {

    button.addEventListener("click", () => {

        if (!requireAuth()) return;
        if (!validateStep(current)) return;

        if (current < pages.length - 1) {

            current++;

            showStep(current);

        }

    });

});

/*=========================================
PREVIOUS BUTTON
=========================================*/

prevBtns.forEach(button => {

    button.addEventListener("click", () => {

        if (current > 0) {

            current--;

            showStep(current);

        }

    });

});

/*=========================================
SUMMARY
=========================================*/

function updateSummary() {

    const name = document.getElementById("name").value;

    const services =
[...document.querySelectorAll('input[name="service"]:checked')]
.map(service => service.value);

    const date =
        document.getElementById("date").value;

    const time =
        document.getElementById("time").value;

    document.getElementById("sumName").textContent =
        name || "-";

    document.getElementById("sumService").textContent =
services.length ? services.join(", ") : "-";

    document.getElementById("sumDate").textContent =
        date || "-";

    document.getElementById("sumTime").textContent =
        time || "-";

}

/*=========================================
LIVE UPDATE
=========================================*/

document.querySelectorAll("input,select").forEach(element => {

    element.addEventListener("change", updateSummary);

    element.addEventListener("keyup", updateSummary);

});

/*=========================================
PHONE VALIDATION
=========================================*/

const phone = document.getElementById("phone");

phone.addEventListener("input", function () {

    this.value =
        this.value.replace(/\D/g, "").slice(0, 10);

});

/*=========================================
EMAIL VALIDATION
=========================================*/

const email = document.getElementById("email");

email.addEventListener("blur", function () {

    if (this.value === "") return;

    const pattern =
         /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(this.value)) {

        alert("Invalid Email Address");

        this.focus();

    }

});

/*=========================================
DATE VALIDATION
=========================================*/

const dateInput = document.getElementById("date");

const today =
    new Date().toISOString().split("T")[0];

dateInput.min = today;

/*=========================================
BOOKING ID
=========================================*/

async function generateBookingID() {

    const snapshot = await getDocs(bookingsRef);

    const bookingNumber = snapshot.size + 1;

    return "FXR" + String(bookingNumber).padStart(6, "0");

}

/*=========================================
FORM SUBMIT
=========================================*/

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    /* Prevent double click / repeated submission */
    if (isSubmitting) {
        return;
    }

    if (!requireAuth()) {
        return;
    }

    if (!validateStep(current)) {
        return;
    }

    const checked =
        document.querySelectorAll(
            'input[name="service"]:checked'
        );

    if (checked.length === 0) {

        alert("Please select at least one service.");

        return;
    }

    /* Lock submission */
    isSubmitting = true;

    if (confirmButton) {

        confirmButton.disabled = true;

        confirmButton.textContent =
            "Booking...";

    }

    try {

        const bookingId =
            await generateBookingID();

        const services =
            [...checked]
                .map(service => service.value);

        /* ===============================
           CREATE BOOKING
        =============================== */

        await addDoc(bookingsRef, {

            userId:
                currentUser.uid,

            userEmail:
                currentUser.email,

            bookingId:
                bookingId,

            customerName:
                document.getElementById("name").value,

            phone:
                document.getElementById("phone").value,

            whatsapp:
                document.getElementById("whatsapp").value,

            email:
                document.getElementById("email").value,

            services:
                services,

           house:
    document.getElementById("house").value,

street:
    document.getElementById("street").value,

city:
    document.getElementById("city").value,

pincode:
    document.getElementById("pincode").value,

latitude:
    detectedLatitude,

longitude:
    detectedLongitude,

locationLink:
    detectedLocationLink,

            preferredDate:
                document.getElementById("date").value,

            preferredTime:
                document.getElementById("time").value,

            problem:
                document.getElementById("problem").value,

            status:
                "Pending",

            createdAt:
                serverTimestamp()

        });

        /* ===============================
           NOTIFICATION
           =============================== */

        try {

            await addDoc(
                collection(db, "notifications"),
                {

                    type:
                        "booking",

                    bookingId:
                        bookingId,

                    customerName:
                        document.getElementById("name").value,

                    message:
                        document.getElementById("name").value +
                        " booked " +
                        services.join(", "),

                    read:
                        false,

                    createdAt:
                        serverTimestamp()

                }
            );

        }
        catch (notificationError) {

            /*
              The booking was already created.
              Do NOT tell the user the booking failed.
            */

            console.warn(
                "Notification creation failed:",
                notificationError
            );

        }

        /* ===============================
           SHOW SUCCESS
        =============================== */

        document.getElementById(
            "bookingId"
        ).textContent = bookingId;

        successPopup.style.display =
            "flex";

    }

    catch (error) {

        console.error(
            "BOOKING ERROR:",
            error
        );

        alert(
            "Booking failed. Please try again."
        );

        /* Allow retry only when booking
           itself failed */

        isSubmitting = false;

        if (confirmButton) {

            confirmButton.disabled = false;

            confirmButton.textContent =
                "Confirm Booking";

        }

    }

});
/*=========================================
RESET
=========================================*/

document.querySelector(".home-btn")
.addEventListener("click", function () {

    form.reset();

    current = 0;

    showStep(0);

});

/*=========================================
INITIAL LOAD
=========================================*/

showStep(0);