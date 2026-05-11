import React, { useState, useEffect, useRef } from 'react';
import Stories from '../components/Stories';
import ComposeBox from '../components/ComposeBox';
import Post from '../components/Post';
import PostSkeleton from '../components/PostSkeleton';
import { postsData } from '../data/dummy';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState(postsData);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const target = entries[0];
      if (target.isIntersecting && !loading) {
        loadMorePosts();
      }
    }, {
      root: null,
      rootMargin: '20px',
      threshold: 1.0
    });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [loading, posts]);

  const loadMorePosts = () => {
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      const newPosts = postsData.map(p => ({...p, id: p.id + Math.random()}));
      setPosts(prev => [...prev, ...newPosts]);
      setLoading(false);
    }, 1000);
  };

  const handleAddPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="home-page">
      <Stories />
      <ComposeBox onAddPost={handleAddPost} />
      <div className="posts-feed">
        {posts.map(post => (
          <Post key={post.id} post={post} />
        ))}
        
        <div ref={loaderRef} className="loader-container">
          {loading && <PostSkeleton />}
        </div>
      </div>
    </div>
  );
};

export default Home;
