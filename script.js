
const cover = document.querySelector(".cover");

const effects = document.createElement("div");
effects.className = "wedding-effects";
effects.setAttribute("aria-hidden", "true");

cover.appendChild(effects);

// Kelopak bunga
for (let i = 0; i < 12; i++) {
    const petal = document.createElement("span");

    petal.className = "falling-petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration =
        10 + Math.random() * 12 + "s";
    petal.style.animationDelay =
        -Math.random() * 20 + "s";

    effects.appendChild(petal);
}

// Partikel cahaya
for (let i = 0; i < 30; i++) {
    const light = document.createElement("span");

    light.className = "gold-light";
    light.style.left = Math.random() * 100 + "%";
    light.style.top = Math.random() * 100 + "%";
    light.style.animationDelay =
        -Math.random() * 8 + "s";
    light.style.animationDuration =
        3 + Math.random() * 5 + "s";

    effects.appendChild(light);
}

// NAMA TAMU OTOMATIS

const params = new URLSearchParams(
    window.location.search
);

const guestName = params.get("to");

if (guestName && guestName.trim()) {
    document.getElementById("guest-name")
        .textContent = guestName;
}


// Jadwal sesi tamu dari link; link lama tanpa sesi tetap berfungsi.
const weddingSessions = {"1": "09.00–10.00 WIB", "2": "10.00–11.00 WIB", "3": "12.30–13.30 WIB", "4": "13.30–14.30 WIB"};
const assignedSession = params.get("sesi");
const assignedTime = Object.prototype.hasOwnProperty.call(weddingSessions, assignedSession)
    ? "Sesi " + assignedSession + " — " + weddingSessions[assignedSession]
    : "";
if (assignedTime) {
    const coverSession = document.getElementById("cover-session");
    const guestSession = document.getElementById("guest-session");
    document.getElementById("guest-session-time").textContent = "InsyaAllah, " + assignedTime;
    coverSession.textContent = "Walimah • " + assignedTime;
    coverSession.hidden = false;
    guestSession.hidden = false;
}

// MEMBUKA HALAMAN UNDANGAN

const openButton = document.getElementById(
    "open-invitation"
);

const invitation = document.getElementById(
    "invitation"
);

openButton.addEventListener("click", function () {

    invitation.hidden = false;

    invitation.classList.add("is-open");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    invitation.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
    });

});

// ANIMASI SAAT HALAMAN DIGULIR

const revealElements = document.querySelectorAll(
    ".opening-content > *, " +
    ".couple-decoration, " +
    ".couple-subtitle, " +
    ".couple-title, " +
    ".couple-card, " +
    ".couple-card > *, " +
    ".couple-divider"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "reveal-visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.1
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal-ready");

        element.style.setProperty(
            "--reveal-delay",
            "0.15s"
        );

        revealObserver.observe(element);

    });

}

// ANIMASI HALAMAN ACARA

if ("IntersectionObserver" in window) {

    const eventObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "reveal-visible"
                    );

                    eventObserver.unobserve(
                        entry.target
                    );
                }

            });

        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(
        ".event-content > *, .event-card > *"
    ).forEach((element) => {

        element.classList.add("reveal-ready");
        eventObserver.observe(element);

    });

}

// COUNTDOWN MENUJU AKAD NIKAH

const weddingDate = new Date(
    "2027-01-01T08:00:00+07:00"
).getTime();

function updateCountdown() {

    const now = Date.now();

    const distance = Math.max(
        0, weddingDate - now
    );

    const days = Math.floor(
        distance / 86400000
    );

    const hours = Math.floor(
        (distance % 86400000) / 3600000
    );

    const minutes = Math.floor(
        (distance % 3600000) / 60000
    );

    const seconds = Math.floor(
        (distance % 60000) / 1000
    );

    document.getElementById("days")
        .textContent = String(days).padStart(2, "0");

    document.getElementById("hours")
        .textContent = String(hours).padStart(2, "0");

    document.getElementById("minutes")
        .textContent = String(minutes).padStart(2, "0");

    document.getElementById("seconds")
        .textContent = String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);

// SISTEM AUDIO NASHEED

const weddingAudio =
    document.getElementById("wedding-audio");

const audioToggle =
    document.getElementById("audio-toggle");

const audioIcon =
    document.getElementById("audio-icon");

weddingAudio.volume = 0.6;

function playNasheed() {
    weddingAudio.play().catch(() => {
        console.log("Audio belum dapat diputar.");
    });
}

document.getElementById("open-invitation")
    .addEventListener("click", function () {

        audioToggle.hidden = false;
        playNasheed();

    });

audioToggle.addEventListener("click", function () {

    if (weddingAudio.paused) {
        playNasheed();
    } else {
        weddingAudio.pause();
    }

});

weddingAudio.addEventListener("play", function () {

    audioToggle.classList.add("is-playing");
    audioIcon.textContent = "Ⅱ";
    audioToggle.setAttribute(
        "aria-label", "Jeda nasheed"
    );

});

weddingAudio.addEventListener("pause", function () {

    audioToggle.classList.remove("is-playing");
    audioIcon.textContent = "♫";
    audioToggle.setAttribute(
        "aria-label", "Putar nasheed"
    );

});

// ANIMASI AYAT, DOA DAN PENUTUP

if ("IntersectionObserver" in window) {

    const closingObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "reveal-visible"
                    );

                    closingObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        { threshold: 0.1 }

    );

    document.querySelectorAll(
        ".spiritual-content > *, " +
        ".spiritual-card > *, " +
        ".closing-content > *"
    ).forEach((element) => {

        element.classList.add("reveal-ready");

        closingObserver.observe(element);

    });

}

// KONFIRMASI KEHADIRAN VIA WHATSAPP

const rsvpForm =
    document.getElementById("rsvp-form");

const rsvpName =
    document.getElementById("rsvp-name");

const rsvpStatus =
    document.getElementById("rsvp-status");

const rsvpCount =
    document.getElementById("rsvp-count");

const rsvpCountGroup =
    document.getElementById("rsvp-count-group");

const rsvpMessage =
    document.getElementById("rsvp-message");

// Mengisi nama tamu otomatis

const rsvpGuest = new URLSearchParams(
    window.location.search
).get("to");

if (rsvpGuest) {
    rsvpName.value = rsvpGuest;
}

// Menyesuaikan jumlah tamu

rsvpStatus.addEventListener("change", function () {

    rsvpCountGroup.hidden =
        rsvpStatus.value === "Tidak hadir";

});

// Membuka WhatsApp

rsvpForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = rsvpName.value.trim();
    const status = rsvpStatus.value;

    const count = status === "Hadir"
        ? rsvpCount.value
        : "0";

    const message = rsvpMessage.value.trim();

    if (!name) {
        rsvpName.focus();
        return;
    }

    const text =
        "Assalamu'alaikum warahmatullahi wabarakatuh.\n\n" +
        "Konfirmasi Kehadiran Pernikahan Saudah & Wahyu\n\n" +
        "Nama: " + name + "\n" +
        "Kehadiran: " + status + "\n" +
        (assignedTime ? "Sesi undangan: " + assignedTime + "\n" : "") +
        "Jumlah tamu: " + count + " orang\n\n" +
        "Ucapan dan doa:\n" +
        (message || "-") + "\n\n" +
        "Jazakumullahu khairan.";

    const whatsappURL =
        "https://wa.me/6281260092440?text=" +
        encodeURIComponent(text);

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

});

// MENCEGAH TOMBOL AUDIO MENUTUPI RSVP

if ("IntersectionObserver" in window) {

    const formArea =
        document.getElementById("rsvp-form");

    const floatingAudio =
        document.getElementById("audio-toggle");

    if (formArea && floatingAudio) {

        const audioPositionObserver =
            new IntersectionObserver((entries) => {

                entries.forEach((entry) => {

                    floatingAudio.classList.toggle(
                        "is-over-rsvp",
                        entry.isIntersecting
                    );

                });

            }, {
                threshold: 0
            });

        audioPositionObserver.observe(formArea);

    }

}

// MONOGRAM SVG DENGAN PUSAT PRESISI

async function createPremiumMonograms() {

    try {
        await document.fonts.load(
            '100px "Great Vibes"'
        );
    } catch {
        return;
    }

    document.querySelectorAll(
        ".couple-monogram"
    ).forEach((element) => {

        const letter = element.textContent.trim();

        if (!letter) return;

        const ns = "http://www.w3.org/2000/svg";

        const svg = document.createElementNS(ns, "svg");
        const text = document.createElementNS(ns, "text");

        text.textContent = letter;

        text.setAttribute("font-family", "Great Vibes");
        text.setAttribute("font-size", "100");
        text.setAttribute("font-weight", "400");

        text.setAttribute("fill", "#805b28");
        text.setAttribute("stroke", "#805b28");
        text.setAttribute("stroke-width", "1.6");
        text.setAttribute("stroke-linejoin", "round");

        svg.appendChild(text);

        svg.style.position = "absolute";
        svg.style.visibility = "hidden";

        document.body.appendChild(svg);

        const bounds = text.getBBox();

        if (!bounds.width || !bounds.height) {
            svg.remove();
            return;
        }

        svg.setAttribute(
            "viewBox",
            `${bounds.x - 3} ${bounds.y - 3}
             ${bounds.width + 6} ${bounds.height + 6}`
        );

        svg.setAttribute(
            "preserveAspectRatio",
            "xMidYMid meet"
        );

        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", letter);

        svg.removeAttribute("style");

        element.replaceChildren(svg);

    });
}

createPremiumMonograms();
