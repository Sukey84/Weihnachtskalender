const heute = new Date();

const tag = heute.getDate();

const monat = heute.getMonth();

const doors = document.querySelectorAll(".door");

doors.forEach((door) => {
  door.addEventListener("click", () => {
    const tuerNummer = Number(door.dataset.door);

    if (monat !== 11) {
      console.log("Der Adventskalender ist noch nicht freigegeben.");

      return;
    }

    if (tuerNummer <= tag) {
      console.log("Tür darf geöffnet werden.");
    } else {
      console.log("Dieses Türchen ist noch gesperrt.");
    }
  });
});