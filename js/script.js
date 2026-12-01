let tuerchenDaten = {};

fetch("data/tuerchen.json")
    .then((response) => response.json())
    .then((data) => {

        tuerchenDaten = data;

        console.log(
            "JSON erfolgreich geladen"
        );

        console.log(
            tuerchenDaten
        );

    });

const modal =
    document.getElementById("modal");

const modalVideo =
    document.getElementById("modal-video");

const modalVideoSource =
    document.getElementById("modal-video-source");

const modalImage =
    document.getElementById("modal-image");

const modalTitle =
    document.getElementById("modal-title");

const modalText =
    document.getElementById("modal-text");

const closeModal =
    document.getElementById("close-modal");

closeModal.addEventListener(
    "click",
    () => {

        modalVideo.pause();
        modalVideo.currentTime = 0;

        modal.classList.remove(
            "show"
        );

        setTimeout(() => {

            modal.style.display =
                "none";

        }, 400);

    }
);
//Nach dem Test entfernen

const TESTMODUS = true;

const heute = new Date();

const tag =
    TESTMODUS ? 24 : heute.getDate();

const monat =
    TESTMODUS ? 11 : heute.getMonth();


// nach dem test wieder hinzufügen

// const heute = new Date();

// const tag = heute.getDate();
// const monat = heute.getMonth();


const doors =
    document.querySelectorAll(".door");

doors.forEach((door) => {

    door.addEventListener("click", () => {

        const tuerNummer =
            Number(
                door.dataset.door
            );

        if (monat !== 11) {

            alert(
                "Derzeit wird noch am Kalender gearbeitet."
            );

            return;
        }

        if (tuerNummer > tag) {

            modalImage.style.display =
                "none";

            modalVideo.style.display =
                "block";

            modalVideoSource.src =
                "videos/VID-20260802-WA0015.mp4";

            modalVideo.load();
            modalVideo.play();

            modalTitle.textContent =
                "Nicht schummeln 😄";

            modalText.textContent =
                "Hallo Papa. Sei nicht so neugierig. Die Überraschung wartet noch auf ihren großen Tag. 🎄✨";

            modal.style.display =
                "block";

            setTimeout(() => {

                modal.classList.add(
                    "show"
                );

            }, 10);

            return;
        }

        const daten =
            tuerchenDaten[tuerNummer];

        if (!daten) {

            alert(
                "Für dieses Türchen wurden noch keine Inhalte hinterlegt."
            );

            return;
        }

        if (daten.typ === "video") {

            modalImage.style.display = "none";

            modalVideo.style.display = "block";

            modalVideoSource.src = daten.video;

            modalVideo.load();

            modalVideo.play();

        } else {

            modalVideo.pause();

            modalVideo.style.display = "none";

            modalImage.style.display = "block";

            modalImage.src = daten.bild;
        }

        modalTitle.textContent =
            daten.titel;

        modalText.textContent =
            daten.text;

        modal.style.display =
            "block";

        setTimeout(() => {

            modal.classList.add(
                "show"
            );

        }, 10);

    });

});