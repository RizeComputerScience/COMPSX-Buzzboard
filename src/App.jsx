import './App.css'
import PostCard from './components/PostCard';
import Header from './components/Header';
import AddPost from './components/AddPost';
import { useState } from 'react';

// App.jsx
function App() {
  // In a real app, this would come from an API
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "TechGuru42",
      avatar: "https://placehold.co/100x100/FF6B6B/ffffff?text=TG42",
      content: "Finally understood props in React. It's like function arguments!",
      timestamp: "5 minutes ago",
      likes: 5,
      comments: 3,
      shares: 1
    },
    {
      id: 2,
      username: "CodeNinja",
      avatar: "https://placehold.co/100x100/4ECDC4/ffffff?text=CL",
      content: "Building a social media clone to learn React. Best way to learn! 💪",
      timestamp: "20 minutes ago",
      likes: 22,
      comments: 5,
      shares: 2
    },
    {
      id: 3,
      username: "DebugQueen",
      avatar: "https://placehold.co/100x100/95E77E/ffffff?text=Dev",
      content: "React components + props = unlimited possibilities 🚀",
      timestamp: "59 minutes ago",
      likes: 51,
      comments: 6,
      shares: 4
    }
  ]);

  // Add new post
  // Function to add a new post. 
  const addPost = (data) => { 
    const newPost = {
      id: posts.length + 1,
      userName: data.username,
      content: data.content,
      avatar: "https://placehold.co/100x100/4ECDC4/ffffff",
      timestamp: "0 minutes ago",
      likes: 0,
      comments: 0,
      shares: 0
    };
    setPosts([...posts, newPost]); // Creates a new array using the spread operator and adding the newPost to the end of this array.
  };

  // Delete a post by id
  const deletePost = (postId) => {
    setPosts(posts.filter(post => post.id !== postId));
  };
  
  // Use filter to get only top posts (posts with 20+ likes)
  const topPosts = posts.filter(post => post.likes >= 20);

  // Engagement statistics
  const totalLikes = posts.reduce((total, post) => total + post.likes, 0);
  const totalComments = posts.reduce((total, post) => total + post.comments, 0);
  const totalShares = posts.reduce((total, post) => total + post.shares, 0);
  
  
  // Calculate total engagement
  const totalEngagement = posts.reduce((total, post) => {
    return total + post.likes + post.comments + post.shares;
  }, 0);

  
  return (
    <div className="app">
      <Header postCount = {posts.length}/>
      <main className="main-content">
        <AddPost onAddPost={addPost} />
        <h2>Top Posts</h2>
        { topPosts.length > 0 ? 
        topPosts.map(post => (
          <PostCard 
            key={post.id}  // React needs this for tracking
            username={post.username}
            avatar={post.avatar}
            content={post.content}
            timestamp={post.timestamp}
            likes={post.likes}
            comments={post.comments}
            shares={post.shares}
            postId = {post.id}
            onDeletePost= {deletePost}
          />
        )) : (
          <div className="empty-feed">
            <h3>No Top Posts</h3>
            <p>No top posts yet! Start sharing your thoughts!</p>
          </div>
        )}
   
        <h2>Your Feed</h2>
        {posts.length > 0 ?
          posts.map(post => (
          <PostCard 
            key={post.id}  // React needs this for tracking
            username={post.username}
            avatar={post.avatar}
            content={post.content}
            timestamp={post.timestamp}
            likes={post.likes}
            comments={post.comments}
            shares={post.shares}
            postId = {post.id}
            onDeletePost= {deletePost}
          />
        )) : (
          <div className="empty-feed">
            <h3>Your feed is empty</h3>
            <p>No posts to display. Start sharing your thoughts!</p>
          </div>
        )
        }
        {/* Add engagement statistics */}
        <div className="engagement-stats" style={{ 
          backgroundColor: "#f8f9fa", 
          padding: "20px", 
          marginBottom: "20px",
          borderRadius: "8px"
        }}>
          <h3>📊 Engagement Statistics</h3>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <div>👍 Total Likes: <strong>{totalLikes}</strong></div>
            <div>💬 Total Comments: <strong>{totalComments}</strong></div>
            <div>🔄 Total Shares: <strong>{totalShares}</strong></div>
            <div>📈 Total Engagement: <strong>{totalEngagement}</strong></div>
          </div>
          </div>
      </main>
    </div>
  );
}

export default App;