import { Song } from "./interfaces";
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

async function getSongs(): Promise<Song[]> {
  const response = await fetch("/songs");
  const data = await response.json();
  return data;
}

function renderSongs(songs: Song[]): void {
  const list = getElement<HTMLUListElement>("song-list");
  list.innerHTML = "";
  songs.forEach((song) => {
    const li = document.createElement("li");
    li.innerHTML = `
  <div class="song-container">
  <div class="song-info">
    <span>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  <path fill-rule="evenodd" d="M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z" clip-rule="evenodd" />
    </svg>
      <strong>${song.title}</strong>
      &mdash; ${song.artist}
      <em>(${song.year})</em>
    </span>
    </div>
    <div class="song-actions">
    <button class="btn-edit" onclick="onEdit(${song.id})"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
  <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
</svg>
</button>
    <button class="btn-delete" onclick="onDelete(${song.id})"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  <path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clip-rule="evenodd" />
</svg>
</button>
    </div>
    </div>
  `;
    list.appendChild(li);
  });
}

async function addSong(song: Song): Promise<Song> {
  const response = await fetch("/songs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(song),
  });
  const data = await response.json();
  return data;
}

async function updateSong(id: number, changes: Song): Promise<Song> {
  const response = await fetch(`/songs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  const data = await response.json();
  return data;
}

function onSearch(): void {
  const search = getInput("search").toLowerCase().trim();
  const filteredSong = currentSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(search) ||
      song.artist.toLowerCase().includes(search),
  );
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
async function deleteSong(id: number): Promise<void> {
  await fetch(`/songs/${id}`, { method: "DELETE" });
}

// ====================================================================
// 2. DOM helpers  (provided – no changes needed)
// ====================================================================

/** Read the .value of an <input> element by its id */
function getInput(id: string): string {
  return (document.getElementById(id) as HTMLInputElement).value;
}

/** Set the .value of an <input> element by its id */
function setInput(id: string, value: string): void {
  (document.getElementById(id) as HTMLInputElement).value = value;
}

/** Get any HTML element by id, with a generic type cast */
function getElement<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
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
let currentSongs: Song[] = [];

async function loadSongs(): Promise<void> {
  currentSongs = await getSongs();
  renderSongs(currentSongs);
}

// ====================================================================
// 4. Click handlers  (provided – these call YOUR functions above)
// ====================================================================

async function onDelete(id: number): Promise<void> {
  await deleteSong(id);
  await loadSongs();
}

function onShowAddForm(): void {
  getElement("add-form").style.display = "flex";
  getElement("btn-show-add").style.display = "none";
  getElement<HTMLInputElement>("title").focus();
}

function onCancelAdd(): void {
  getElement("add-form").style.display = "none";
  getElement("btn-show-add").style.display = "";
  setInput("title", "");
  setInput("artist", "");
  setInput("year", "");
}

function onEdit(id: number): void {
  const song = currentSongs.find((s) => s.id === id);
  if (!song) return;

  setInput("edit-id", String(song.id));
  setInput("edit-title", song.title);
  setInput("edit-artist", song.artist);
  setInput("edit-year", String(song.year));

  getElement("edit-form").style.display = "flex";
  getElement("edit-title").focus();
}

async function onAddSong(): Promise<void> {
  const newSong: Song = {
    title: getInput("title"),
    artist: getInput("artist"),
    year: Number(getInput("year")),
  };

  await addSong(newSong);
  onCancelAdd();
  await loadSongs();
}

async function onSaveEdit(): Promise<void> {
  const id: number = Number(getInput("edit-id"));
  const changes: Song = {
    title: getInput("edit-title"),
    artist: getInput("edit-artist"),
    year: Number(getInput("edit-year")),
  };

  await updateSong(id, changes);
  getElement("edit-form").style.display = "none";
  await loadSongs();
}

function onCancelEdit(): void {
  getElement("edit-form").style.display = "none";
}

// ====================================================================
// 5. Boot – start the app
// ====================================================================
loadSongs();
(window as any).onAddSong = onAddSong;
(window as any).onCancelAdd = onCancelAdd;
(window as any).onSaveEdit = onSaveEdit;
(window as any).onEdit = onEdit;
(window as any).onShowAddForm = onShowAddForm;
(window as any).onCancelEdit = onCancelEdit;
(window as any).onDelete = onDelete;
(window as any).onSearch = onSearch;
