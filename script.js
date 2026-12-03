// ==================================
// ALAT PANCING BAROKAH
// JAVASCRIPT WEBSITE
// ==================================


// 1. MENU NAVIGASI HP

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("active");

        navToggle.setAttribute("aria-expanded", isOpen);
    });

    // Menutup menu setelah link diklik
    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 2. TOMBOL DETAIL PRODUK

const productButtons = document.querySelectorAll("[data-product]");

productButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const productName = button.dataset.product;
        const messageInput = document.querySelector("#pesan");

        if (messageInput) {
            messageInput.value =
                "Halo, saya ingin bertanya tentang " + productName;

            const contactSection = document.querySelector("#kontak");

            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

            messageInput.focus();
        }
    });
});


// 3. FORMULIR KONTAK

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const nama = document.querySelector("#nama").value.trim();
        const email = document.querySelector("#email").value.trim();
        const pesan = document.querySelector("#pesan").value.trim();

        if (!nama || !email || !pesan) {
            if (formStatus) {
                formStatus.textContent =
                    "Mohon lengkapi semua kolom.";
            }
            return;
        }

        // Ganti dengan email usaha yang benar
        const emailUsaha = "email-usaha@example.com";

        const subjek = encodeURIComponent(
            "Pesan dari website Alat Pancing Barokah"
        );

        const isiPesan = encodeURIComponent(
            "Nama: " + nama +
            "\nEmail: " + email +
            "\nPesan: " + pesan
        );

        const mailtoLink =
            "mailto:" + emailUsaha +
            "?subject=" + subjek +
            "&body=" + isiPesan;

        if (formStatus) {
            formStatus.textContent =
                "Membuka aplikasi email untuk mengirim pesan...";
        }

        window.location.href = mailtoLink;
    });
}


// 4. TAHUN OTOMATIS DI FOOTER

const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}