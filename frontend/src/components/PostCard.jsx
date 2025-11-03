import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="bg-white shadow-md rounded p-4 mb-4">
      <h2 className="text-xl font-bold">{post.title}</h2>
      <p className="text-sm text-gray-600">por {post.user?.username}</p>
      <Link
        to={`/posts/${post.id}`}
        className="text-blue-500 mt-2 inline-block"
      >
        Ler mais
      </Link>
    </div>
  );
}
