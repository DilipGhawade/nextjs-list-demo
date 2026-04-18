type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

export default async function Home() {
  const posts = await getPosts();
  return (
    <>
      <main className="p-6">
        <h1 className="text-2xl font-bold mb-4">Posts List</h1>
        <div className="grid gap-4">
          {posts.map((post) => (
            <div key={post.id} className="border p-4 rounded-lg shadow">
              <h2 className="font-semibold text-lg">{post.title}</h2>
              <p className="text-grey-400">{post.body}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
