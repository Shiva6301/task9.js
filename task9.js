// Task 1
let dob = new Date("2002-08-14");

let today = new Date();

let age = today.getFullYear() - dob.getFullYear();

console.log("Employee Age:", age, "Years");

// Task 2

let appointment = new Date();

appointment.setFullYear(2027);
appointment.setMonth(11);     // December
appointment.setDate(15);
appointment.setHours(10);
appointment.setMinutes(30);

console.log("Updated Appointment:");
console.log(appointment);


//Task 3

let currentTime = new Date();

console.log(
    "India:",
    currentTime.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata"
    })
);

console.log(
    "New York:",
    currentTime.toLocaleString("en-US", {
        timeZone: "America/New_York"
    })
);

console.log(
    "Tokyo:",
    currentTime.toLocaleString("en-JP", {
        timeZone: "Asia/Tokyo"
    })
);

// task 4

let purchaseDate = new Date();

let warrantyExpiry = new Date(purchaseDate);

warrantyExpiry.setFullYear(
    warrantyExpiry.getFullYear() + 2
);

console.log("Purchase Date:", purchaseDate);
console.log("Warranty Expiry:", warrantyExpiry);


// task 5

function digitalClock() {
    let currentTime = new Date();

    console.log(currentTime.toLocaleTimeString());
}

setInterval(digitalClock, 1000);