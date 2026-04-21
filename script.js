let notesContainer = document.getElementById("notesContainer");

window.onload = function () {
  showNotes();
};

function getNotes() {
  return JSON.parse(localStorage.getItem("notes")) || [];
}

function saveNotes(notes) {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote() {
  let text = document.getElementById("noteInput").value;
  let color = document.getElementById("colorPicker").value;

  if (text === "") return alert("Enter note");

  let date = new Date().toLocaleString();

  let notes = getNotes();
  notes.push({
    text,
    color,
    pinned: false,
    favorite: false,
    date
  });

  saveNotes(notes);
  document.getElementById("noteInput").value = "";
  showNotes();
}

function showNotes() {
  let notes = getNotes();
  notesContainer.innerHTML = "";

  notes.sort((a, b) => b.pinned - a.pinned);

  notes.forEach((note, index) => {
    let div = document.createElement("div");
    div.className = "note";
    div.style.background = note.color;

    if (note.pinned) div.classList.add("pinned");
    if (note.favorite) div.classList.add("favorite");

    div.innerHTML = `
      <p>${note.text}</p>
      <small>${note.date}</small>
      <div class="note-actions">
        <button onclick="togglePin(${index})">📌</button>
        <button onclick="toggleFav(${index})">⭐</button>
        <button onclick="editNote(${index})">✏️</button>
        <button onclick="deleteNote(${index})">🗑️</button>
      </div>
    `;

    notesContainer.appendChild(div);
  });
}

function deleteNote(index) {
  let notes = getNotes();
  notes.splice(index, 1);
  saveNotes(notes);
  showNotes();
}

function editNote(index) {
  let notes = getNotes();
  let newText = prompt("Edit note:", notes[index].text);

  if (newText !== null) {
    notes[index].text = newText;
    saveNotes(notes);
    showNotes();
  }
}

function togglePin(index) {
  let notes = getNotes();
  notes[index].pinned = !notes[index].pinned;
  saveNotes(notes);
  showNotes();
}

function toggleFav(index) {
  let notes = getNotes();
  notes[index].favorite = !notes[index].favorite;
  saveNotes(notes);
  showNotes();
}

function searchNotes() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let notes = getNotes();

  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {
    if (note.text.toLowerCase().includes(input)) {
      let div = document.createElement("div");
      div.className = "note";
      div.style.background = note.color;

      if (note.pinned) div.classList.add("pinned");
      if (note.favorite) div.classList.add("favorite");

      div.innerHTML = `
        <p>${note.text}</p>
        <small>${note.date}</small>
        <div class="note-actions">
          <button onclick="togglePin(${index})">📌</button>
          <button onclick="toggleFav(${index})">⭐</button>
          <button onclick="editNote(${index})">✏️</button>
          <button onclick="deleteNote(${index})">🗑️</button>
        </div>
      `;

      notesContainer.appendChild(div);
    }
  });
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}