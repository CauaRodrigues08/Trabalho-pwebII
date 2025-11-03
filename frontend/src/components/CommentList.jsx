export default function CommentList({ comments }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Comentários</h2>
      {comments.length === 0 && (
        <p className="text-gray-500">Nenhum comentário ainda.</p>
      )}
      {comments.map((comment) => (
        <div key={comment.id} className="border-t pt-2 mt-2">
          <p>{comment.text}</p>
        </div>
      ))}
    </div>
  );
}
