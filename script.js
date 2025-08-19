
const hourEl = document.querySelector('.hour')
const minuteEl = document.querySelector('.minute')
const secondEl = document.querySelector('.second')
const timeEl = document.querySelector('.time')
const dateEl = document.querySelector('.date')
const toggle = document.querySelector('.toggle')

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

toggle.addEventListener('click', (e) => {
    const html = document.querySelector('html');
    if(html.classList.contains('dark')) {
        html.classList.remove('dark');
        e.target.innerHTML = 'Dark Mode'
    } else {
        html.classList.add('dark')
        e.target.innerHTML ='Light Mode'
    }
})

function setTime() {
    const time = new Date()
    const month = time.getMonth()
    const dayIndex = time.getDay()
    const hours = time.getHours()
    const minutes = time.getMinutes()
    const seconds = time.getSeconds()
    
    const hoursForClock = hours % 12 || 12;
    const hourDegrees = (hoursForClock * 30) + (minutes * 0.5);
    const minuteDegrees = minutes * 6;
    const secondDegrees = seconds * 6;
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hourEl.style.transform = `translate(-50%, -100%) rotate(${hourDegrees}deg)`
    minuteEl.style.transform = `translate(-50%, -100%) rotate(${minuteDegrees}deg)`
    secondEl.style.transform = `translate(-50%, -100%) rotate(${secondDegrees}deg)`

    timeEl.innerHTML = `${hoursForClock}:${minutes < 10 ? `0${minutes}`: minutes} ${ampm}`
    dateEl.innerHTML = `${days[dayIndex]}, ${months[month]} <span class="circle">${time.getDate()}</span>`
}



setInterval(setTime, 1000);
setTime();
