const digitalClock = document.getElementById("digitalClock");
const analogClock = document.getElementById("analogClock");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {
    digitalClock.classList.toggle("active");
    analogClock.classList.toggle("active");
});

function updateClock(){

    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    /* AUTO THEME */
    if(hours >= 6 && hours < 18){    //Day
    // if(false){ //night
        document.body.classList.add("day");
        document.body.classList.remove("night");
    }else{
        document.body.classList.add("night");
        document.body.classList.remove("day");
    }

    /* DIGITAL CLOCK */

    let period = hours >= 12 ? "PM" : "AM";

    let displayHours = hours % 12;
    displayHours = displayHours ? displayHours : 12;

    displayHours = displayHours < 10 ? "0"+displayHours : displayHours;
    minutes = minutes < 10 ? "0"+minutes : minutes;
    seconds = seconds < 10 ? "0"+seconds : seconds;

    document.getElementById("time").innerText =
        `${displayHours}:${minutes}:${seconds} ${period}`;

    /* DATE */

    const days = [
        "Sunday","Monday","Tuesday",
        "Wednesday","Thursday","Friday","Saturday"
    ];

    const months = [
        "January","February","March","April",
        "May","June","July","August",
        "September","October","November","December"
    ];

    let dateText =
        `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

    document.getElementById("date").innerText = dateText;

    /* ANALOG CLOCK */

    let hourDeg = (hours % 12) * 30 + now.getMinutes() * 0.5;
    let minuteDeg = now.getMinutes() * 6;
    let secondDeg = now.getSeconds() * 6;

    document.getElementById("hour").style.transform =
        `translateX(-50%) rotate(${hourDeg}deg)`;

    document.getElementById("minute").style.transform =
        `translateX(-50%) rotate(${minuteDeg}deg)`;

    document.getElementById("second").style.transform =
        `translateX(-50%) rotate(${secondDeg}deg)`;
}

setInterval(updateClock,1000);

updateClock();