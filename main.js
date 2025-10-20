//Guest constructor function
function Guest(name, room, duration) {
    this.name = name;
    this.room = room;
    this.duration = duration;
}

//Prepopulating guest list
const guests = [
    new Guest("Jay", 1, 2),
    new Guest("Tracy", 2, 3)
];

//Rendering guest list
function renderGuests () {
    const guestList = document.getElementById("guestList");
    guestList.innerHTML = "";

    guests.forEach(guest => {
        const card = document.createElement('div');
        card.className = "guest-card";
        card.innerHTML = `
            <strong>${guest.name}</strong><br>
            Room: ${guest.room}<br>
            Stay: ${guest.duration} days
        `;
        guestList.appendChild(card);
    });
}

//Room availability

function isRoomAvailable(room) {
    return !guests.some(guest=> guest.room === room);
}

//Form submission
const form = document.getElementById("checkInForm")

form.addEventListener("submit", function(e) {
    e.preventDefault();
    
    if (!form.checkValidity()) {
    alert("Please fill out all fields.");
    return;
    }

    const name = document.getElementById("guestName").value.trim();
    const room = parseInt(document.getElementById("roomNumber").value);
    const duration = parseInt(document.getElementById("stayDuration").value);

    if (!name || isNaN(room) || isNaN(duration)) {
        alert("Please fill out all fields properly.");
        return;
    }

    if (!isRoomAvailable(room)) {
        alert("Please choose another room, this one is already taken.");
        return;
    }

    const newGuest = new Guest(name, room, duration);
    guests.push(newGuest);
    renderGuests();
    form.reset();
    
});

renderGuests();