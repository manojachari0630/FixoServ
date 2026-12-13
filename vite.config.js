import { defineConfig } from "vite";
import { resolve } from "path";
import fs from "fs";

const navbarPath = resolve(__dirname, "components/navbar.html");
const navbarHTML = fs.readFileSync(navbarPath, "utf-8");

function sharedNavbarPlugin() {
    return {
        name: "fixoserv-shared-navbar",

        transformIndexHtml(html) {
            return html.replace(
                /<div\s+id=["']navbar["']\s*><\/div>/g,
                navbarHTML
            );
        }
    };
}

export default defineConfig({
    plugins: [
        sharedNavbarPlugin()
    ],

    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),

                about: resolve(__dirname, "about.html"),
                services: resolve(__dirname, "services.html"),
                booking: resolve(__dirname, "booking.html"),
                contact: resolve(__dirname, "contact.html"),
                login: resolve(__dirname, "login.html"),
                register: resolve(__dirname, "register.html"),
                myBookings: resolve(__dirname, "my-bookings.html"),

                adminDashboard: resolve(
                    __dirname,
                    "admin/dashboard/dashboard.html"
                ),

                adminBooking: resolve(
                    __dirname,
                    "admin/pages/booking.html"
                ),

                adminCustomer: resolve(
                    __dirname,
                    "admin/pages/customer.html"
                ),

                adminServices: resolve(
                    __dirname,
                    "admin/pages/services.html"
                ),

                adminSettings: resolve(
                    __dirname,
                    "admin/pages/settings.html"
                )
            }
        }
    }
});