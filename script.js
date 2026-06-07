const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

for (const card of cards) {
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
}

for (const list of lists) {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
}

function dragStart(ev) {
  // Lets the drop target identify which element was moved when it's dropped.
  ev.dataTransfer.setData("text/plain", this.id);
}

function dragEnd() {
  console.log("Drag ended");
}

function dragOver(ev) {
  // Required to allow elements to be dropped here. Browsers block dropping by default.
  ev.preventDefault();
}

function dragEnter(ev) {
  ev.preventDefault();
  this.classList.add("over");
}

function dragLeave(ev) {
  this.classList.remove("over");
}

function dragDrop(ev) {
  const id = ev.dataTransfer.getData("text/plain");
  const card = document.getElementById(id);

  this.appendChild(card);
  this.classList.remove("over");
}