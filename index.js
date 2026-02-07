let pipe = document.querySelector("#pipe");
pipe.style.borderTop = "2px solid black";
pipe.style.borderBottom = "2px solid black";
pipe.style.padding = "20px 10px";
pipe.style.margin = "20px 0";
pipe.style.textAlign = "center";
pipe.style.fontWeight = "bold";
pipe.style.fontSize = "20px";
pipe.style.letterSpacing = "1px";
pipe.style.backgroundColor = "#f0f0f0";
pipe.style.color = "#333";
pipe.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
pipe.style.borderRadius = "5px";
pipe.style.width = "80%";
pipe.style.marginLeft = "auto";
pipe.style.marginRight = "auto";
pipe.style.fontFamily = "Arial, sans-serif";
pipe.style.transition = "all 0.3s ease-in-out";

 
pipe.addEventListener('mouseover', () => {
    pipe.style.backgroundColor = "#333";
    pipe.style.color = "#f0f0f0";
});
pipe.addEventListener('mouseout', () => {
    pipe.style.backgroundColor = "#f0f0f0";
    pipe.style.color = "#333";
});







function toggleMenu(){
  document.getElementById("nav").classList.toggle("active");
}

function toggleMode(){
  document.body.classList.toggle("light");
}
addEventListener("scroll", () => {
  const header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 0);
});