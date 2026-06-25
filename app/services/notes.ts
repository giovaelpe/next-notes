import { eq, sql } from "drizzle-orm"
import { db } from "../../db/index";
import { notes } from "../../db/schema";
import { notFound } from "next/navigation";
import { getCurrentUser } from "./sessions";


export const getNotes = async () => {
  return db.query.notes.findMany();
}

export const getNoteById = async (id: number) => {
  return db.query.notes.findFirst({
    where: eq(notes.id, id)
  })
}

export const addNote = async (content: string, important: boolean) => {
  const user = await getCurrentUser();
  if (!user) {
    notFound();
  }
  await db.insert(notes).values({ content, important, userId: user.id });
}

export const toggleImportance = async (id: number) => {
  const note = await getNoteById(id);
  if (note) {
    await db
      .update(notes)
      .set({ important: !note.important })
      .where(eq(notes.id, id))
  }
}