import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAllUsers, currentUser } from '../data/dummy';
import './RightSidebar.css';

const RightSidebar = () => {
  const [followingState, setFollowingState] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleFollowToggle = (userId) => {
    setFollowingState(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleTrendClick = (trendName) => {
    navigate(`/explore?q=${encodeURIComponent(trendName)}`);
  };

  // Get 3 suggestions excluding the current user
  const suggestions = getAllUsers().filter(u => u.username !== currentUser.username).slice(0, 3);

  return (
    <aside className="right-sidebar">
      <div className="search-wrapper">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search Infinity" 
          className="search-input" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearch}
        />
      </div>

      <div className="trends-container">
        <h3>Trends for you</h3>
        <div className="trend-item" onClick={() => handleTrendClick('The Boys')}>
          <span className="trend-category">Entertainment · Trending</span>
          <span className="trend-name">The Boys</span>
          <span className="trend-posts">15.4K posts</span>
        </div>
        <div className="trend-item" onClick={() => handleTrendClick('From')}>
          <span className="trend-category">Television · Trending</span>
          <span className="trend-name">From</span>
          <span className="trend-posts">8,204 posts</span>
        </div>
        <div className="trend-item" onClick={() => handleTrendClick('Breaking Bad')}>
          <span className="trend-category">Trending in US</span>
          <span className="trend-name">Breaking Bad</span>
          <span className="trend-posts">24.5K posts</span>
        </div>
      </div>

      <div className="suggestions-container">
        <h3>Who to follow</h3>
        {suggestions.map(u => (
          <div className="suggestion-item" key={u.id}>
            <img 
              src={u.profilePic} 
              alt={u.fullName} 
              className="suggestion-avatar" 
              onClick={() => navigate(`/profile/${u.username}`)}
              style={{cursor: 'pointer'}}
            />
            <div className="suggestion-info" onClick={() => navigate(`/profile/${u.username}`)} style={{cursor: 'pointer'}}>
              <span className="suggestion-name">{u.fullName}</span>
              <span className="suggestion-username">@{u.username}</span>
            </div>
            <button 
              className={`follow-btn ${followingState[u.id] ? 'following' : ''}`}
              onClick={() => handleFollowToggle(u.id)}
            >
              {followingState[u.id] ? 'Following' : 'Follow'}
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default RightSidebar;
