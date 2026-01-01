const body = document.body;
const greeting = document.getElementById("greeting");
const timeEl = document.getElementById("time");
const toggleBtn = document.getElementById("themeToggle");

let isManual = false;

function updateTimeAndPage() {
  if (isManual) return; 

  const now = new Date();
  const hour = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");

  
  timeEl.innerText = `Time : ${hour}:${minutes}:${seconds}`;

 
  if (hour < 12) {
    greeting.innerText = "Hi, Welcome Kanchana\nGood Morning";
  } else if (hour < 18) {
    greeting.innerText = "Hi, Welcome Kanchana\nGood Afternoon";
  } else {
    greeting.innerText = "Hi, Welcome Kanchana\nGood Evening";
  }

 
  if (hour >= 18 || hour < 6) {
    body.className = "dark";
    toggleBtn.innerText = "🌞"; 
  } else {
    body.className = "light";
    toggleBtn.innerText = "🌙"; 
  }
}


toggleBtn.addEventListener("click", () => {
  isManual = true;

  if (body.classList.contains("light")) {
  
    body.className = "dark";
    toggleBtn.innerText = "🌙";
  } else {
 
    body.className = "light";
    toggleBtn.innerText = "🌞";
  }
});


setInterval(updateTimeAndPage, 1000);


updateTimeAndPage();
