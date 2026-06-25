import { getNotes } from "../services/notes"
import Link from "next/link";
import NoteList from "./NoteList";

const Notes = async ({ searchParams }: { searchParams: Promise<{ important?: string }> }) => {
  const { important } = await searchParams;
  const allNotes = await getNotes();
  const showImportant = important === "true";
  const notes = showImportant ? allNotes.filter(note => note.important) : allNotes;
  return (
    <div>
      <h2>Notes</h2>
      <Link href={showImportant ? "/notes" : "/notes?important=true"}>
        {showImportant ? "Show all" : "Show important"}
      </Link>
      {/*<NoteList notes={notes} />*/}
        <ul>
          {
            notes.map((note, index) => {
              return (
                <li key={note.id}>
                  <Link href={`/notes/${note.id}`}>
                    {note.content}
                  </Link>
                  {note.important && <strong>(important)</strong>}
                </li>
              )
            })
          }
        </ul>
    </div>
  )
}
export default Notes