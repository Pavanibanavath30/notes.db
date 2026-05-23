// Load notes when page opens
window.onload = fetchNotes;

// Save note
function saveNote() {

    const noteInput = document.getElementById("noteInput");
    const content = noteInput.value;

    if(content.trim() === "") {
        alert("Please write something!");
        return;
    }

    fetch('/add_note', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            content: content
        })
    })
    .then(response => response.json())
    .then(data => {

        noteInput.value = "";

        fetchNotes();
    });
}

// Fetch all notes
function fetchNotes() {

    fetch('/get_notes')
    .then(response => response.json())
    .then(notes => {

        const container = document.getElementById("notesContainer");

        container.innerHTML = "";

        notes.forEach(note => {

            const div = document.createElement("div");

            div.className = "note";

            div.innerText = note.content;

            container.appendChild(div);
        });
    });
}