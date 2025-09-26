const themeBtn = document.querySelector(".theme");
const body = document.querySelector("body");
const icon = document.querySelector("i");
const step1 = document.querySelector(".step-one")
const step2 = document.querySelector(".step-two")

const elements = Array.from(document.getElementsByTagName("span"));

const socialBtn = document.querySelector(".social");
const icon2 = document.querySelector(".sc");
const socialDiv = document.querySelector(".options")



setInterval(swap,5000)

function swap(){
  if(step1.classList.contains("hidden")){
    step1.classList.remove("hidden")
    step2.classList.add("hidden")
  }
  else{
    step1.classList.add("hidden")
    step2.classList.remove("hidden")
  }
}



function theme() {
  const themeValue = localStorage.getItem("theme");

  if (themeValue == "light") {
    body.classList.add("light");
  } else {
    body.classList.remove("light");
  }
}

theme();

themeBtn.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.remove("light");
    localStorage.setItem("theme", "dark");

    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    body.classList.add("light");
    icon.classList.add("fa-moon");
    icon.classList.remove("fa-sun");
    
    localStorage.setItem("theme", "light");
  }
});

elements.forEach((element) => {
  element.addEventListener("mouseover", () => {
    element.classList.add("active");
    setTimeout(() => {
      element.classList.remove("active");
    }, 450);
  });
});

//social
socialBtn.addEventListener("click", () => {
  socialDiv.classList.toggle("hidden");
  if(icon2.classList.contains("fa-share-nodes")){
    icon2.classList.remove("fa-share-nodes")
    icon2.classList.add("fa-x")
  }
  else{
    icon2.classList.add("fa-share-nodes")
    icon2.classList.remove ("fa-x")
  }
});



//MENUBAR
function showSidebar(){
  const sidebar = document.querySelector('.sidebar')
  sidebar.style.display = 'flex'
}
function hideSidebar(){
  const sidebar = document.querySelector('.sidebar')
  sidebar.style.display = 'none'
}