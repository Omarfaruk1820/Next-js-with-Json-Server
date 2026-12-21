import { Suspense } from "react";
import PostDetails from "../[postId]/PostDetails";

const PostsById = ({ params }) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
          <p className="ml-3 text-base-content/70">Product is loading...</p>
        </div>
      }
    >
      <PostDetails params={params} />
    </Suspense>
  );
};

export default PostsById;
