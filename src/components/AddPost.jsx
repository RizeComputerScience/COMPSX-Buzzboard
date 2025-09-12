import { useState } from 'react';
import "./AddPost.css";

function AddPost({ onAddPost }) {
    const [newUsername, setNewUsername] = useState("");
    const [newContent, setNewContent] = useState("");


  const handleSubmit = () => {
    if (newUsername.trim() && newContent.trim()) {
      const newPost = {
        username: newUsername,
        content: newContent
      };
      onAddPost(newPost);
      setNewUsername(""); // Clear inputs after posting
      setNewContent("");
    }
  };

  return (
    <div className="add-post">
      <h3>Add New Post</h3>
      <input
        type="text"
        value={newUsername}
        onChange={(e) => setNewUsername(e.target.value)}
        placeholder="Your username"
      />
      <input
        type="text"
        value={newContent}
        onChange={(e) => setNewContent(e.target.value)}
        placeholder="What's on your mind?"
      />
      <button onClick={handleSubmit}>Post</button>
    </div>
  );

}

export default AddPost;