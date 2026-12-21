const PostDetails = async ({ params }) => {
  const { postId } = await params;
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "force-cache |no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fatch api data");
  }
  const postData = await res.json();
  const postItem = postData.find((item) => String(item === String(postId)));

  return (
    <div>
      <h1>This is the show post details {postItem.title}</h1>
      <h2 className="text-3xl">{postItem.body}</h2>
    </div>
  );
};

export default PostDetails;
