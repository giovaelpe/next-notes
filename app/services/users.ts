import { eq } from "drizzle-orm";
import { db } from "../../db/index";
import {users, notes} from "../../db/schema";

export type User = {
    id:number;
    username:string;
    name:string;
    notes?:[];
}

export async function getUsers():Promise<User[]>{
    return db.query.users.findMany();
}

export async function getOneUser(id:number):Promise<User | undefined>{
    return db.query.users.findFirst({
        where: eq(users.id, id)
    });
}

export async function getNotesByUser(id:number) {
    return db.query.notes.findMany({
        where: eq(notes.userId, id)
    })
}

export const getUserWithNotes = async(id:number) => {
    return db.query.users.findFirst({
        where: eq(users.id, id),
        with: { notes: true}
    });
}

