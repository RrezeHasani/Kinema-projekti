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


for (let n = 1; n <= 9; n++){
    const id = letter + n;
    const seat = document.createElement("button");
    seat.classList.add("seat");
    seat.title = id;

if (taken.includes(id)){
    seat.classList.add("taken");
    seat.disabled = true;
} else {
    seat.addEventListener("click", function (){
        seat.classList.toggle("selected");
        perditso();
    });
}

row.appendChild(seat);
}
 

seats.appendChild(row);
}