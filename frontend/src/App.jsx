import { Routes, Route, Link } from "react-router-dom";
import AllPosts from "./pages/AllPosts";
import CreatePost from "./pages/CreatePost";
import PostDetail from "./pages/PostDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow p-4 flex gap-4">
        <Link to="/" className="text-blue-600 font-semibold">
          Posts
        </Link>
        <Link to="/create" className="text-blue-600 font-semibold">
          Criar Post
        </Link>
        <Link to="/register" className="text-blue-600 font-semibold">
          Cadastro
        </Link>
        <Link to="/login" className="text-blue-600 font-semibold">
          Login
        </Link>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.reload();
          }}
          className="text-red-500 font-semibold"
        >
          Logout
        </button>
      </nav>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<AllPosts />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}
