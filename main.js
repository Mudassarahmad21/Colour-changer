let main = document.querySelector(".main"); 
let btnred = document.getElementById("red");
let btnblue = document.getElementById("blue");
let btngreen = document.getElementById("green");
let btnrandom = document.getElementById("random");

btnred.addEventListener("click", () => {
    main.style.backgroundColor = "red"; 
});

btnblue.addEventListener("click", () => {
    main.style.backgroundColor = "blue"; 
});

btngreen.addEventListener("click", () => {
    main.style.backgroundColor = "green"; 
});

btnrandom.addEventListener("click", () => {
    main.style.backgroundColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`; 
});