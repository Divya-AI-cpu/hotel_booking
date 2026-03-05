// ---------------- LOGIN ----------------

const loginForm = document.getElementById("loginForm");

if (loginForm) {

loginForm.addEventListener("submit", function(e) {

e.preventDefault();

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

fetch("http://localhost:8080/login", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
username: username,
password: password
})

})

.then(res => res.text())

.then(data => {

alert(data);

if (data === "Login Successful") {

window.location.href = "rooms.html";

}

});

});

}


// ---------------- LOAD AVAILABLE ROOMS ----------------

const roomsList = document.getElementById("roomsList");

if (roomsList) {

fetch("http://localhost:8080/rooms")

.then(res => res.json())

.then(rooms => {

rooms.forEach(room => {

let div = document.createElement("div");

div.className = "room-card";

div.innerHTML = `
<h3>${room.type}</h3>
<p>Room Number: ${room.roomNumber}</p>
<p>Price: ₹${room.price}</p>
<a href="booking.html">Book Now</a>
`;

roomsList.appendChild(div);

});

});

}


// ---------------- BOOK ROOM ----------------

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

bookingForm.addEventListener("submit", function(e) {

e.preventDefault();

const name = document.getElementById("name").value;
const room = document.getElementById("room").value;
const checkin = document.getElementById("checkin").value;
const checkout = document.getElementById("checkout").value;

fetch("http://localhost:8080/book", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
name: name,
room: room,
checkin: checkin,
checkout: checkout
})

})

.then(res => res.text())

.then(data => {

alert(data);

});

});

}


// ---------------- VIEW BOOKINGS ----------------

const bookingList = document.getElementById("bookingList");

if (bookingList) {

fetch("http://localhost:8080/bookings")

.then(res => res.json())

.then(bookings => {

bookings.forEach(b => {

let div = document.createElement("div");

div.innerHTML = `
<p>
${b.name} - Room ${b.room}
<button onclick="cancelBooking(${b.id})">Cancel</button>
</p>
`;

bookingList.appendChild(div);

});

});

}


// ---------------- CANCEL BOOKING ----------------

function cancelBooking(id) {

fetch(`http://localhost:8080/cancel/${id}`, {

method: "DELETE"

})

.then(res => res.text())

.then(data => {

alert(data);

location.reload();

});

}