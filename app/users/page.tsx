import Link from "next/link";
import { getUsers } from "../services/users";

export default async function Users(){
    const users = await getUsers();
    return (
        <div>
        <ul>
            {users.map(user => {
                return (<li key={user.id}>
                    <Link href={`/users/${user.id}`}>{user.name}</Link>
                </li>)
            })}
        </ul>
        </div>
    );
}