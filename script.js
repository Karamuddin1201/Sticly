let catagoryTShow = document.querySelector("#catagoryToShow");
let allNotesContainer = document.querySelector("#allNotes");
let pinnedNotesContainer = document.querySelector("#pinnedNotes");
let noteTitle = document.querySelector("#noteTitle");
let noteDescription = document.querySelector("#noteDiscription");
let noteCategory = document.querySelector("#categories");

let saveButton = document.querySelector(".save-btn");
let cancelButton = document.querySelector(".cancel-btn");
let searchInput = document.querySelector("#searchInput");

let notes = [];

let resetForm = () => {
    noteTitle.value = '';
    noteDescription.value = '';
    noteCategory.value = 'Category';
};

let categoryFinder = (category) => {
    if(category === "Work") return "red";
    if(category === "Personal") return "blue";
    if(category === "Ideas") return "yellow";
    return "green";
};

let showNotes = (displayNotes = notes) => {
    pinnedNotesContainer.innerHTML = '';
    allNotesContainer.innerHTML = '';
    let pinnedMainPageArray = [];
    let normalMainPageArray = [];

    displayNotes.forEach((note, index) => {
        let noteToMainPage = `
            <div class="note ${categoryFinder(note.category)}">
               <div class="actions">
                   <i class="fa-solid fa-thumbtack pin-button ${note.pinned ? 'pinned' : ''}" data-index="${index}"></i>
                   <i class="fa-regular fa-pen-to-square edit-button" data-index="${index}"></i>
                   <i class="fa-regular fa-trash-can delete-button" data-index="${index}"></i>
               </div>
               <strong>${note.title}</strong>
               <small>${note.date}</small>
               <p>${note.description}</p>
           </div>`;
        if(note.pinned) {pinnedMainPageArray.push(noteToMainPage);}
         else{ normalMainPageArray.push(noteToMainPage);}
    });

    pinnedNotesContainer.innerHTML = pinnedMainPageArray.join('');
    allNotesContainer.innerHTML = normalMainPageArray.join('');

    document.querySelectorAll('.delete-button').forEach(button => {
        button.addEventListener('click', (event) => {
            let index = event.target.getAttribute('data-index');
            notes.splice(index, 1);
            showNotes();
        });
    });

    document.querySelectorAll('.edit-button').forEach(button => {
        button.addEventListener('click', (event) => {
            let index = event.target.getAttribute('data-index');
            let note = notes[index];
            noteTitle.value = note.title;
            noteDescription.value = note.description;
            noteCategory.value = note.category;
            notes.splice(index, 1);
            showNotes();
        });
    });

    document.querySelectorAll('.pin-button').forEach(button => {
        button.addEventListener('click', (event) => {
            let index = event.target.getAttribute('data-index');
            notes[index].pinned = !notes[index].pinned;
            showNotes();
        });
    });
};


let AllFilter = document.querySelector('#all');
let WorkFilter = document.querySelector('#work');
let PersonalFilter = document.querySelector('#personal');
let IdeasFilter = document.querySelector('#ideas');

const filterNotesByCategory = (category) => {
    if (category === 'All categories') {
        showNotes(notes);
    } else {
        const filteredNotes = notes.filter(note => note.category === category);
        showNotes(filteredNotes);
    }
}

AllFilter.addEventListener('click', () =>{
    filterNotesByCategory('All categories')});

WorkFilter.addEventListener('click', () => {
    filterNotesByCategory('Work')});

PersonalFilter.addEventListener('click', () =>{filterNotesByCa
    tegory('Personal')});

IdeasFilter.addEventListener('click', () =>{
    filterNotesByCategory('Ideas')});


saveButton.addEventListener('click', () => {
    let newNote = {
        title: noteTitle.value,
        description: noteDescription.value,
        date: new Date().toLocaleString(),
        category: noteCategory.value,
        pinned: false
    };
    notes.push(newNote);
    showNotes();
    resetForm();
});

cancelButton.addEventListener('click', () => { resetForm(); });

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(query) ||
        note.description.toLowerCase().includes(query)
    );
    showNotes(filteredNotes);
});
