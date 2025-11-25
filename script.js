// count down time;

function getFullNextYear(){
    const now = new Date().getTime();
    const target = new Date(2026, 0, 1, 0, 0, 0);
    return target.getTime() - now;
}

function upDateTime(){
    const msSecond = 1000;
    const msMinute = msSecond * 60;
    const msHour = msMinute * 60;
    const msDay = msHour * 24;
    let diff = getFullNextYear();
    
    // miliseconds calculating 

    const days = Math.floor(diff / msDay);
    diff %= msDay;
    const hours = Math.floor(diff / msHour);
    diff %= msHour;
    const minutes = Math.floor(diff / msMinute);
    diff %= msMinute;
    const seconds = Math.floor(diff / msSecond);
    // update DOM
    document.getElementById("days").textContent = days + " day";
    document.getElementById("hours").textContent = hours + " hour";
    document.getElementById("minutes").textContent = minutes + " minute";
    document.getElementById("seconds").textContent = seconds + " second";

    if (diff <= 0){
        clearInterval(updateUI);
        alert("happy new year");
    }
    
}

upDateTime();
let updateUI = setInterval(upDateTime,1000);














