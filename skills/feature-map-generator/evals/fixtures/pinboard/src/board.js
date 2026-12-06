export function renderBoard(notes, save) {
  const sidebar = document.querySelector("aside");

  for (const note of notes) {
    const button = document.createElement("button");
    button.textContent = note.pinned ? "Unpin note" : "Pin note";
    button.onclick = () => save({ ...note, pinned: !note.pinned });
    sidebar.append(button);
  }
}
