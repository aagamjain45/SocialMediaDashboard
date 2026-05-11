import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { currentUser, storiesData } from '../data/dummy';
import StoryViewer from './StoryViewer';
import './Stories.css';

const Stories = () => {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <>
      <div className="stories-container">
        {/* Current User Story (Add) */}
        <div className="story-item">
          <div className="story-avatar-container">
            <img src={currentUser.profilePic} alt="Your story" className="story-avatar" />
            <div className="story-add-btn">
              <Plus size={14} strokeWidth={3} color="white" />
            </div>
          </div>
          <span className="story-username">You</span>
        </div>

        {/* Other Users' Stories */}
        {storiesData.map((story) => (
          <div 
            key={story.id} 
            className="story-item" 
            onClick={() => setActiveStory(story)}
          >
            <div className={`story-avatar-container ${story.viewed ? 'viewed' : ''}`}>
              <img src={story.user.profilePic} alt={story.user.username} className="story-avatar" />
            </div>
            <span className="story-username">
              {story.user.username.length > 10 
                ? `${story.user.username.substring(0, 10)}...` 
                : story.user.username}
            </span>
          </div>
        ))}
      </div>

      {activeStory && (
        <StoryViewer 
          story={activeStory} 
          onClose={() => setActiveStory(null)} 
        />
      )}
    </>
  );
};

export default Stories;
