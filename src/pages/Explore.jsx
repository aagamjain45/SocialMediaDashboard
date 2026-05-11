import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { postsData } from '../data/dummy';
import Post from '../components/Post';
import './Explore.css';

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [filteredPosts, setFilteredPosts] = useState(postsData);

  useEffect(() => {
    if (initialQuery) {
      setSearchQuery(initialQuery);
      filterPosts(initialQuery);
    } else {
      setFilteredPosts(postsData);
    }
  }, [initialQuery]);

  const filterPosts = (query) => {
    if (!query.trim()) {
      setFilteredPosts(postsData);
      return;
    }
    // Remove spaces and lowercase to match hashtags properly (e.g. "Breaking Bad" matches "#BreakingBad")
    const searchNormalized = query.toLowerCase().replace(/\s+/g, '');
    
    const results = postsData.filter(post => {
      const captionNormalized = post.caption.toLowerCase().replace(/\s+/g, '');
      const userNormalized = post.user.username.toLowerCase().replace(/\s+/g, '');
      return captionNormalized.includes(searchNormalized) || userNormalized.includes(searchNormalized);
    });
    setFilteredPosts(results);
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      setSearchParams(searchQuery ? { q: searchQuery } : {});
      filterPosts(searchQuery);
    }
  };

  return (
    <div className="explore-page">
      <div className="explore-search-header">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search posts, tags, or users..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
      </div>

      <div className="explore-content">
        {filteredPosts.length > 0 ? (
          <div className="explore-feed">
            {filteredPosts.map(post => <Post key={post.id} post={post} />)}
          </div>
        ) : (
          <div className="no-results">
            <h3>No results for "{searchQuery}"</h3>
            <p>Try searching for something else.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
