// ============================================================
//  app.ts  –  TypeScript client
//
//  This file is partially complete. Look for EXERCISE comments
//  and follow the instructions to build the app step by step.
// ============================================================
// ====================================================================
// 1. API functions
// ====================================================================
// =====================  EXERCISE 2  =================================
//  Implement getSongs():
//    - It should be an async function
//    - Use fetch() to GET "/songs"
//    - Call response.json() to parse the body
//    - The return type should be Promise<Song[]>
async function getSongs() {
    const response = await fetch("/songs");
    const data = await response.json();
    return data;
}
function renderSongs(songs) {
    const list = getElement("song-list");
    list.innerHTML = "";
    songs.forEach((song) => {
        const li = document.createElement("li");
        li.innerHTML = `
  <div class="song-container">
  <div class="song-info">
    <span>
      <strong>${song.title}</strong>
      &mdash; ${song.artist}
      <em>(${song.year})</em>
    </span>
    </div>
    <div class="song-actions">
    <button class="btn-edit" onclick="onEdit(${song.id})">Edit</button>
    <button class="btn-delete" onclick="onDelete(${song.id})">Delete</button>
    </div>
    </div>
  `;
        list.appendChild(li);
    });
}
async function addSong(song) {
    const response = await fetch("/songs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(song),
    });
    const data = await response.json();
    return data;
}
async function updateSong(id, changes) {
    const response = await fetch(`/songs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
    });
    const data = await response.json();
    return data;
}
function onSearch() {
    const search = getInput("search").toLowerCase().trim();
    const filteredSong = currentSongs.filter((song) => song.title.toLowerCase().includes(search) ||
        song.artist.toLowerCase().includes(search));
    renderSongs(filteredSong);
}
// ====================================================================
// =====================  EXERCISE 5  =================================
//  Implement addSong(song):
//    - It should be an async function that takes a Song parameter
//    - Use fetch() to POST to "/songs"
//    - Set the headers: { "Content-Type": "application/json" }
//    - Set the body: JSON.stringify(song)
//    - Parse the response as JSON and return it
//    - The return type should be Promise<Song>
//
//  Hint: Look at deleteSong() below for how fetch options work.
// ====================================================================
// =====================  EXERCISE 7  =================================
//  Implement updateSong(id, changes):
//    - It should be an async function
//    - Parameters: id (number) and changes (Song)
//    - Use fetch() to PUT to `/songs/${id}`
//    - Set the headers: { "Content-Type": "application/json" }
//    - Set the body: JSON.stringify(changes)
//    - Parse the response as JSON and return it
//    - The return type should be Promise<Song>
// ====================================================================
// REFERENCE EXAMPLE: This DELETE function is complete.
// Study it to understand how async/await, fetch, and type annotations work.
async function deleteSong(id) {
    await fetch(`/songs/${id}`, { method: "DELETE" });
}
// ====================================================================
// 2. DOM helpers  (provided – no changes needed)
// ====================================================================
/** Read the .value of an <input> element by its id */
function getInput(id) {
    return document.getElementById(id).value;
}
/** Set the .value of an <input> element by its id */
function setInput(id, value) {
    document.getElementById(id).value = value;
}
/** Get any HTML element by id, with a generic type cast */
function getElement(id) {
    return document.getElementById(id);
}
// ====================================================================
// 3. Render
// ====================================================================
// =====================  EXERCISE 3  =================================
//  Implement renderSongs(songs):
//    - Parameter: songs (Song[]), return type: void
//    - Get the <ul> element with id "song-list"
//      → use: getElement<HTMLUListElement>("song-list")
//    - Clear its content: list.innerHTML = ""
//    - Loop through each song with a for loop
//    - For each song, create an <li> element and set its innerHTML to:
//
//        <span>
//          <strong>${song.title}</strong>
//          &mdash; ${song.artist}
//          <em>(${song.year})</em>
//        </span>
//        <button class="btn-edit"   onclick="onEdit(${song.id})">Edit</button>
//        <button class="btn-delete" onclick="onDelete(${song.id})">Delete</button>
//
//    - Append each <li> to the list
//
//  Bonus: If the array is empty, show a message like "No songs yet"
// ====================================================================
// Keep a local copy so onEdit can look up a song by id without another fetch
let currentSongs = [];
async function loadSongs() {
    currentSongs = await getSongs();
    renderSongs(currentSongs);
}
// ====================================================================
// 4. Click handlers  (provided – these call YOUR functions above)
// ====================================================================
async function onDelete(id) {
    await deleteSong(id);
    await loadSongs();
}
function onShowAddForm() {
    getElement("add-form").style.display = "flex";
    getElement("btn-show-add").style.display = "none";
    getElement("title").focus();
}
function onCancelAdd() {
    getElement("add-form").style.display = "none";
    getElement("btn-show-add").style.display = "";
    setInput("title", "");
    setInput("artist", "");
    setInput("year", "");
}
function onEdit(id) {
    const song = currentSongs.find((s) => s.id === id);
    if (!song)
        return;
    setInput("edit-id", String(song.id));
    setInput("edit-title", song.title);
    setInput("edit-artist", song.artist);
    setInput("edit-year", String(song.year));
    getElement("edit-form").style.display = "flex";
    getElement("edit-title").focus();
}
async function onAddSong() {
    const newSong = {
        title: getInput("title"),
        artist: getInput("artist"),
        year: Number(getInput("year")),
    };
    await addSong(newSong);
    onCancelAdd();
    await loadSongs();
}
async function onSaveEdit() {
    const id = Number(getInput("edit-id"));
    const changes = {
        title: getInput("edit-title"),
        artist: getInput("edit-artist"),
        year: Number(getInput("edit-year")),
    };
    await updateSong(id, changes);
    getElement("edit-form").style.display = "none";
    await loadSongs();
}
function onCancelEdit() {
    getElement("edit-form").style.display = "none";
}
// ====================================================================
// 5. Boot – start the app
// ====================================================================
loadSongs();
window.onAddSong = onAddSong;
window.onCancelAdd = onCancelAdd;
window.onSaveEdit = onSaveEdit;
window.onEdit = onEdit;
window.onShowAddForm = onShowAddForm;
window.onCancelEdit = onCancelEdit;
window.onDelete = onDelete;
window.onSearch = onSearch;
export {};
