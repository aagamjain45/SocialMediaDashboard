import React, { useEffect, useState } from 'react';
import { X, Loader } from 'lucide-react';
import './StoryViewer.css';

const StoryViewer = ({ story, onClose }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;
    
    // Auto close after 5 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose, isLoaded]);

  if (!story) return null;

  return (
    <div className="story-viewer-overlay">
      <div className="story-progress-bar">
        <div className={`story-progress-fill ${isLoaded ? 'playing' : ''}`}></div>
      </div>
      
      <button className="story-close-btn" onClick={onClose}><X size={30} /></button>
      
      <div className="story-header">
        <img src={story.user.profilePic} alt={story.user.username} className="story-viewer-avatar" />
        <span className="story-viewer-username">{story.user.username}</span>
        <span className="story-viewer-time">2h</span>
      </div>
      
      {!isLoaded && <div className="story-loader"><Loader size={40} color="white" /></div>}
      
      <img 
        src={story.image} 
        alt="Story" 
        className="story-viewer-image" 
        style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};

export default StoryViewer;
