import { useState } from "react";

export default function CommentForm({ onSubmit }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Comentário não pode estar vazio");
      return;
    }
    onSubmit(text);
    setText("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escreva um comentário..."
        className="w-full p-2 border rounded mb-2 h-24"
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Comentar
      </button>
      {error && <p className="mt-2 text-red-500">{error}</p>}
    </form>
  );
}
