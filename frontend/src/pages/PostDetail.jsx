import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import CommentForm from "../components/CommentForm";
import CommentList from "../components/CommentList";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    api.get(`/posts/${id}`).then((res) => setPost(res.data));
    api.get(`/comments/${id}`).then((res) => setComments(res.data));
  }, [id]);

  const handleNewComment = async (text) => {
    await api.post("/comments", { text, postId: id });
    const updated = await api.get(`/comments/${id}`);
    setComments(updated.data);
  };

  if (!post) return <p>Carregando...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-700 mb-4">{post.content}</p>
      <p className="text-sm text-gray-500">por {post.user?.username}</p>
      <hr className="my-4" />
      <CommentForm onSubmit={handleNewComment} />
      <CommentList comments={comments} />
    </div>
  );
}
