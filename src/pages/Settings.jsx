import React, { useRef, useEffect, useState } from 'react';
import NeobrutalistButton from '../components/common/NeobrutalistButton';

const Settings = () => {
  const pageRef = useRef(null);
  const [notifications, setNotifications] = useState(false);
  const [autoPublish, setAutoPublish] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (pageRef.current) {
      pageRef.current.style.viewTransitionName = 'page-content';
    }
    return () => {
      if (pageRef.current) {
        pageRef.current.style.viewTransitionName = '';
      }
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen px-4 sm:px-6 pt-24 pb-20 text-white bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold mb-10 text-glow-neon-blue animate-fade-in-slide-up">Settings</h1>
        <div className="space-y-6">
          <div className="card flex justify-between items-center bg-white/5 p-6 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue" style={{ viewTransitionName: 'card-notifications' }}>
            <span className="text-lg animate-fade-in-slide-up">Enable notifications</span>
            <NeobrutalistButton
              text={notifications ? 'On' : 'Off'}
              onClick={() => setNotifications(!notifications)}
              style={{ animationDelay: '0.2s' }}
              className="text-sm py-2 px-4"
            />
          </div>
          <div className="card flex justify-between items-center bg-white/5 p-6 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue" style={{ viewTransitionName: 'card-auto-publish' }}>
            <span className="text-lg animate-fade-in-slide-up">Auto publish reels</span>
            <NeobrutalistButton
              text={autoPublish ? 'On' : 'Off'}
              onClick={() => setAutoPublish(!autoPublish)}
              style={{ animationDelay: '0.2s' }}
              className="text-sm py-2 px-4"
            />
          </div>
          <div className="card flex justify-between items-center bg-white/5 p-6 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue" style={{ viewTransitionName: 'card-dark-mode' }}>
            <span className="text-lg animate-fade-in-slide-up">Dark mode</span>
            <NeobrutalistButton
              text={darkMode ? 'On' : 'Off'}
              onClick={() => setDarkMode(!darkMode)}
              style={{ animationDelay: '0.2s' }}
              className="text-sm py-2 px-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;