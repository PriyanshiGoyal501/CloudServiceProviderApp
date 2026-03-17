import React, { useState, useEffect } from "react";
import axios from "axios";
const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image:
        "https://i.pinimg.com/1200x/b0/25/d2/b025d2b33ebe6db7e576ff3476f9acde.jpg",
      caption: "Beautiful scenery",
    },
  ]);

  useEffect(() => {
    axios.get("http://localhost:3000/posts").then((res) => {
      setPosts(res.data.posts);
    });
  }, []);

  return (
    <section className="feed-section">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No post availabele</h1>
      )}
    </section>
  );
};

export default Feed;
