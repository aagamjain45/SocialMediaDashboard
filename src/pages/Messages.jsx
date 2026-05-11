import React, { useState, useEffect } from 'react';
import { Send, Image, Search, Edit } from 'lucide-react';
import { messagesData, currentUser, storiesData } from '../data/dummy';
import './Messages.css';

const Messages = () => {
  const [activeChat, setActiveChat] = useState(messagesData[0]);
  const [chatHistories, setChatHistories] = useState({});
  const [inputText, setInputText] = useState('');
  const [readChats, setReadChats] = useState(new Set([messagesData[0].id]));

  // Initialize unique chat history for the active chat if it doesn't exist
  useEffect(() => {
    if (activeChat && !chatHistories[activeChat.id]) {
      setChatHistories(prev => ({
        ...prev,
        [activeChat.id]: [
          { id: Date.now() - 10000, sender: 'them', text: activeChat.lastMessage, time: activeChat.time }
        ]
      }));
    }
  }, [activeChat, chatHistories]);

  const currentMessages = activeChat && chatHistories[activeChat.id] ? chatHistories[activeChat.id] : [];

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeChat) return;
    
    setChatHistories(prev => ({
      ...prev,
      [activeChat.id]: [
        ...prev[activeChat.id],
        { id: Date.now(), sender: 'me', text: inputText, time: 'Just now' }
      ]
    }));
    setInputText('');
  };

  return (
    <div className="messages-page">
      {/* Sidebar for contacts */}
      <div className="messages-sidebar">
        <div className="messages-sidebar-header">
          <span className="username-dropdown">{currentUser.username}</span>
          <Edit size={24} className="edit-icon" />
        </div>
        
        <div className="messages-search-wrapper">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search direct messages" />
        </div>

        {/* Suggested horizontal scroll like Instagram */}
        <div className="messages-suggestions">
           {storiesData.map(story => (
             <div key={story.id} className="suggestion-avatar-wrapper">
               <img src={story.user.profilePic} alt={story.user.username} className="suggestion-avatar" />
               <span className="suggestion-name">{story.user.username.substring(0, 8)}</span>
             </div>
           ))}
        </div>

        <div className="contacts-list">
          <div className="messages-filter">
            <span className="active">Primary</span>
            <span>General</span>
            <span>Requests</span>
          </div>
          {messagesData.map(chat => {
            const isUnread = chat.unread && !readChats.has(chat.id);
            return (
              <div 
                key={chat.id} 
                className={`contact-item ${activeChat?.id === chat.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveChat(chat);
                  setReadChats(prev => new Set(prev).add(chat.id));
                }}
              >
                <img src={chat.user.profilePic} alt={chat.user.username} className="contact-avatar" />
                <div className="contact-info">
                  <span className="contact-name">{chat.user.username}</span>
                  <span className={`contact-last-message ${isUnread ? 'unread' : ''}`}>
                    {chat.lastMessage} · {chat.time}
                  </span>
                </div>
                {isUnread && <div className="unread-dot"></div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Window */}
      <div className="chat-window">
        {activeChat ? (
          <>
            <div className="chat-header">
              <img src={activeChat.user.profilePic} alt={activeChat.user.username} className="chat-header-avatar" />
              <div className="chat-header-info">
                <span className="chat-header-name">{activeChat.user.username}</span>
                <span className="chat-header-status">Active now</span>
              </div>
            </div>

            <div className="chat-history">
              {currentMessages.map(msg => (
                <div key={msg.id} className={`chat-bubble-wrapper ${msg.sender === 'me' ? 'sent' : 'received'}`}>
                  {msg.sender === 'them' && (
                    <img src={activeChat.user.profilePic} alt="User" className="chat-bubble-avatar" />
                  )}
                  <div className={`chat-bubble ${msg.sender === 'me' ? 'sent' : 'received'}`}>
                    <p>{msg.text}</p>
                    <span className="chat-time">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="chat-input-area">
              <div className="chat-input-container">
                <button className="chat-icon-btn"><Image size={24} /></button>
                <input 
                  type="text" 
                  placeholder="Message..." 
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                />
                {inputText.trim() ? (
                  <button className="chat-send-text-btn" onClick={handleSendMessage}>Send</button>
                ) : (
                  <button className="chat-icon-btn"><Search size={24} /></button> /* Microphone/Like icon typically here */
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="no-chat-icon"><Send size={48} /></div>
            <h2>Your Messages</h2>
            <p>Send private photos and messages to a friend or group.</p>
            <button className="new-message-btn">Send Message</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
