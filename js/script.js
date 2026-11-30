const modal =
    document.getElementById("modal");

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

        modal.style.display =
            "none";

    }
);

const heute = new Date();

// const tag = heute.getDate();
const tag =1;
// const monat = heute.getMonth(); 
const monat = 11;
const doors =
    document.querySelectorAll(".door");

doors.forEach((door) => {

    door.addEventListener("click", () => {

        const tuerNummer =
            Number(door.dataset.door);

        if (monat !== 11) {

            alert(
                "Der Adventskalender ist noch nicht gestartet."
            );

            return;
        }

        if (tuerNummer <= tag) {

            if (tuerNummer === 1) {

                modalImage.src =
                    "/images/Tag1.jpg";

                modalTitle.textContent =
                    "Willkommen ❤️";

                modalText.textContent =
                    "Hallo Papa, schön dass du jetzt mal mit dem Kalender dran bist. Ich hoffe er macht dir genauso viel Freude wie uns das Basteln und Befüllen gemacht hat.";

                modal.style.display =
                    "block";
            }

        } else {

            alert(
                "Dieses Türchen ist noch gesperrt."
            );

        }

    });

});