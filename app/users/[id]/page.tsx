import { getUserWithNotes } from "@/app/services/users";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function UserPage({params} : {params:Promise<{id:string}>}){
    const {id} = await params;
    const user = await getUserWithNotes(Number(id));
    if(!user){
        notFound();
    }
    return (
        <div>
            <h2>{user.name}</h2>
            <p>Username: {user.username}</p>
            <h3>Notes:</h3>
            <ul>
                {
                    user.notes.map(note => {
                        return (
                            <li key={note.id}>
                                <Link href={`/notes/${note.id}`}>{note.content}</Link>
                                {note.important && <strong>(Important)</strong>}
                            </li>
                        );
                    })
                }
            </ul>
        </div>
    )
}