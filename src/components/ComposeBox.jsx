import React, { useState } from 'react';
import { Image, Smile, MapPin } from 'lucide-react';
import { currentUser } from '../data/dummy';
import './ComposeBox.css';

const ComposeBox = ({ onAddPost }) => {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (!text.trim()) return;
    
    const newPost = {
      id: 'p_new_' + Date.now(),
      user: {
        username: currentUser.username,
        profilePic: currentUser.profilePic
      },
      image: null, // text only for now
      caption: text,
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      isLiked: false,
      isSaved: false
    };

    onAddPost(newPost);
    setText('');
  };

  return (
    <div className="compose-box">
      <img src={currentUser.profilePic} alt="User" className="compose-avatar" />
      <div className="compose-content">
        <textarea 
          placeholder="What is happening?!" 
          className="compose-input" 
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={Math.max(2, text.split('\n').length)}
        />
        <div className="compose-actions">
          <div className="compose-icons">
            <button className="compose-icon-btn"><Image size={20} /></button>
            <button className="compose-icon-btn"><Smile size={20} /></button>
            <button className="compose-icon-btn"><MapPin size={20} /></button>
          </div>
          <button 
            className="compose-post-btn" 
            disabled={!text.trim()} 
            onClick={handleSubmit}
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComposeBox;
