const seats = document.getElementById("seats");
const info = document.getElementById("info");
const total = document.getElementById("total");
const confirmBtn = document.getElementById("confirm");


const rows = ["A", "B", "C", "D", "E"];
const taken = ["B4", "C3", "C4", "C6", "D3", "D6", "D8", "E3", "E7"];
const price = 5;


for (const letter of rows){
    const row = document.createElement("div");
    row.classList.add("seat-row");

    const name = document.createElement("span");
    name.classList.add("letter");
    name.textContent = letter;
    row.appendChild(name);
}