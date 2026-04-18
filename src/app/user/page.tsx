import UserList from "./UserList";

type Address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  address: Address;
};

async function getUsers(): Promise<User[]> {
  const resp = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!resp.ok) {
    throw new Error("Failed to fetch data");
  }

  return resp.json();
}

export default async function UserPage() {
  const users = await getUsers();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Users</h1>
      <UserList users={users} />
    </main>
  );
}
