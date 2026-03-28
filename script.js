// Project: Smart Alarm Clock
// Developer: Rahul Kumar Yadav
// Year: 2026

let alarms = [];
let alarmSound = document.getElementById("alarmSound");

document.body.addEventListener("click", () => {
    alarmSound.play().then(() => {
        alarmSound.pause();
        alarmSound.currentTime = 0;
    });
}, { once: true });

function updateClock() {
    let now = new Date();

    let h = String(now.getHours()).padStart(2, '0');
    let m = String(now.getMinutes()).padStart(2, '0');
    let s = String(now.getSeconds()).padStart(2, '0');

    let currentTime = `${h}:${m}:${s}`;
    document.getElementById("clock").innerText = currentTime;

    alarms.forEach((alarm, index) => {
        if (alarm === `${h}:${m}` && s === "00") {
           
            alarmSound.currentTime = 0;
alarmSound.play().catch(() => {
    alert("Click anywhere on screen to enable sound!");
});


            alert("⏰ Alarm Ringing!");

            // Snooze 5 min
            let snooze = confirm("Snooze for 5 minutes?");
            if (snooze) {
                let date = new Date();
                date.setMinutes(date.getMinutes() + 5);
                let newH = String(date.getHours()).padStart(2, '0');
                let newM = String(date.getMinutes()).padStart(2, '0');
                alarms[index] = `${newH}:${newM}`;
                showAlarms();
            }
        }
    });
}

setInterval(updateClock, 1000);

function setAlarm() {
    let time = document.getElementById("alarmTime").value;
    if (time === "") {
        alert("Select time first!");
        return;
    }

    alarms.push(time);
    showAlarms();
}

function showAlarms() {
    let list = document.getElementById("alarmList");
    list.innerHTML = "";

    alarms.forEach((alarm, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${alarm}
            <button onclick="deleteAlarm(${index})">Delete</button>
        `;
        list.appendChild(li);
    });
}

function deleteAlarm(index) {
    alarms.splice(index, 1);
    showAlarms();
}

function toggleMode() {
    document.body.classList.toggle("light");
}

/* STOPWATCH */
let swInterval;
let swTime = 0;

function startSW() {
    if (!swInterval) {
        swInterval = setInterval(() => {
            swTime++;
            document.getElementById("stopwatch").innerText = formatTime(swTime);
        }, 1000);
    }
}

function pauseSW() {
    clearInterval(swInterval);
    swInterval = null;
}

function resetSW() {
    clearInterval(swInterval);
    swInterval = null;
    swTime = 0;
    document.getElementById("stopwatch").innerText = "00:00:00";
}

/* TIMER */
let timerInterval;

function startTimer() {
    let minutes = document.getElementById("minutes").value;

    if (minutes === "") {
        alert("Enter minutes!");
        return;
    }

    let time = minutes * 60;

    timerInterval = setInterval(() => {
        if (time <= 0) {
            clearInterval(timerInterval);
            alert("⏰ Time's up!");
            alarmSound.play();
        } else {
            document.getElementById("timer").innerText = formatTime(time);
            time--;
        }
    }, 1000);
}

/* COMMON */
function formatTime(sec) {
    let h = String(Math.floor(sec / 3600)).padStart(2, '0');
    let m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    let s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}