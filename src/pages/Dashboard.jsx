import React, { useRef, useEffect } from 'react';
import NeobrutalistButton from '../components/common/NeobrutalistButton';

const Dashboard = () => {
  const pageRef = useRef(null);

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
        <h1 className="text-4xl sm:text-5xl font-bold mb-10 text-glow-neon-blue animate-fade-in-slide-up">Your Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card p-6 bg-white/10 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue" style={{ viewTransitionName: 'card-reels' }}>
            <h2 className="text-xl font-bold text-glow-neon-pink animate-fade-in-slide-up">🎥 Reels Created</h2>
            <p className="text-3xl font-semibold mt-4 animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>132</p>
            <NeobrutalistButton
              text="View Reels"
              onClick={() => console.log('View Reels')}
              style={{ animationDelay: '0.3s', marginTop: '1.5rem' }}
            />
          </div>
          <div className="card p-6 bg-white/10 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue" style={{ viewTransitionName: 'card-views' }}>
            <h2 className="text-xl font-bold text-glow-neon-pink animate-fade-in-slide-up">📊 Views</h2>
            <p className="text-3xl font-semibold mt-4 animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>89.2k</p>
            <NeobrutalistButton
              text="View Analytics"
              onClick={() => console.log('View Analytics')}
              style={{ animationDelay: '0.3s', marginTop: '1.5rem' }}
            />
          </div>
          <div className="card p-6 bg-white/10 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue" style={{ viewTransitionName: 'card-engagement' }}>
            <h2 className="text-xl font-bold text-glow-neon-pink animate-fade-in-slide-up">🔥 Engagement</h2>
            <p className="text-3xl font-semibold mt-4 animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>12.3%</p>
            <NeobrutalistButton
              text="View Engagement"
              onClick={() => console.log('View Engagement')}
              style={{ animationDelay: '0.3s', marginTop: '1.5rem' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;