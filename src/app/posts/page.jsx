import Link from "next/link";
const PostPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "force-cache",
  });
  if (!res.ok) {
    throw new Error("Failed to facth api");
  }
  const data = await res.json();

  return (
    <div>
      <h1>This is the post page and some post comming soon</h1>
      {data.map((item) => (
        <div key={item.id}>
          <h2 className="text-3xl">{item.title}</h2>
          <Link href={`/posts/${item.id}`} className="btn btn-primary">
            Show details
          </Link>
        </div>
      ))}
    </div>
  );
};

export default PostPage;
