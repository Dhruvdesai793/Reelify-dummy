import React, { useRef, useEffect, useState } from 'react';
import NeobrutalistButton from '../components/common/NeobrutalistButton';

const Workspace = () => {
  const pageRef = useRef(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null); // State for selected project ID
  const [selectedVideo, setSelectedVideo] = useState('none'); // State for background video
  const [selectedMemeTopic, setSelectedMemeTopic] = useState(''); // State for meme topic
  const [meme, setMeme] = useState(null); // State for fetched meme
  const [loadingMeme, setLoadingMeme] = useState(false); // State for meme loading
  const [errorMeme, setErrorMeme] = useState(null); // State for meme error

  // Dummy project data
  const dummyProjects = [
    { id: 'proj1', name: 'Project Alpha', description: 'Start building your next big idea.', details: 'This project focuses on developing a new AI-powered task management system. It involves deep learning models for task prioritization and natural language processing for command recognition. Current phase: API integration.' },
    { id: 'proj2', name: 'Project Beta', description: 'Collaborate and create with ease.', details: 'Beta is a collaborative design platform enabling real-time co-editing of UI/UX mockups. It features version control and integrated communication tools. Current phase: User feedback implementation.' },
    { id: 'proj3', name: 'Project Gamma', description: 'Deep dive into data analytics.', details: 'Gamma is an analytical dashboard for visualizing large datasets. It supports custom report generation and predictive analytics. Current phase: Performance optimization.' },
    { id: 'proj4', name: 'Project Delta', description: 'Design the future of user interfaces.', details: 'Delta explores futuristic UI concepts, including holographic interfaces and brain-computer interfaces. It is a research-oriented project. Current phase: Prototyping.' },
  ];

  // Video options for the background
  const videoOptions = [
    { value: 'none', label: 'No Background' },
    { value: 'minecraft', label: 'Minecraft Theme' },
    { value: 'gtav', label: 'GTA V Theme' },
    { value: 'roblox', label: 'Roblox Theme' },
  ];

  // Meme topics for fetching from Reddit (dummy for now)
  const memeTopics = [
    'programming', 'dankmemes', 'wholesomememes', 'funny', 'gaming', 'webdev'
  ];

  // Effect for View Transition API (if applicable)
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

  // Set the first project as selected by default when component mounts or projects load
  useEffect(() => {
    if (!selectedProjectId && dummyProjects.length > 0) {
      setSelectedProjectId(dummyProjects[0].id);
    }
  }, [selectedProjectId, dummyProjects]);

  const selectedProject = dummyProjects.find(proj => proj.id === selectedProjectId);

  // Function to fetch meme (dummy implementation)
  const fetchMeme = async (topic) => {
    if (!topic) {
      setMeme(null);
      setErrorMeme(null);
      return;
    }
    setLoadingMeme(true);
    setErrorMeme(null);
    try {
      // In a real application, you would use a backend proxy to fetch from Reddit
      // or a public meme API that allows CORS.
      // Example: const response = await fetch(`YOUR_BACKEND_PROXY_URL/reddit_meme?topic=${topic}`);
      // For now, using dummy data.
      const dummyMemesData = {
        programming: [
          { title: "When your code finally works on the first try", url: "https://i.imgflip.com/6r1l4r.jpg" },
          { title: "Debugging an uncommented code", url: "https://i.imgflip.com/62p404.jpg" },
          { title: "My code works, but I have no idea why", url: "https://i.redd.it/dummy-prog-meme3.jpg" },
        ],
        dankmemes: [
          { title: "Me trying to adult", url: "https://i.redd.it/dummy-dank-meme1.jpg" },
          { title: "Life's simple pleasures", url: "https://i.redd.it/dummy-dank-meme2.jpg" },
        ],
        wholesomememes: [
          { title: "You matter!", url: "https://i.redd.it/dummy-wholesome-meme1.jpg" },
          { title: "Good doggo", url: "https://i.redd.it/dummy-wholesome-meme2.jpg" },
        ],
        funny: [
            { title: "When you try to explain memes to your parents", url: "https://i.redd.it/dummy-funny-meme1.jpg" },
            { title: "My brain cells during an exam", url: "https://i.redd.it/dummy-funny-meme2.jpg" },
        ],
        gaming: [
            { title: "Just five more minutes...", url: "https://i.redd.it/dummy-gaming-meme1.jpg" },
            { title: "My teammates vs. the enemy team", url: "https://i.redd.it/dummy-gaming-meme2.jpg" },
        ],
        webdev: [
            { title: "CSS is my passion", url: "https://i.redd.it/dummy-webdev-meme1.jpg" },
            { title: "The frontend vs. the backend", url: "https://i.redd.it/dummy-webdev-meme2.jpg" },
        ],
      };

      const memesForTopic = dummyMemesData[topic] || [];
      if (memesForTopic.length > 0) {
        const randomIndex = Math.floor(Math.random() * memesForTopic.length);
        setMeme(memesForTopic[randomIndex]);
      } else {
        setMeme(null);
        setErrorMeme("No memes found for this topic.");
      }

    } catch (error) {
      console.error("Error fetching meme:", error);
      setErrorMeme("Failed to fetch meme. Please try again.");
    } finally {
      setLoadingMeme(false);
    }
  };

  // Fetch meme when selectedMemeTopic changes
  useEffect(() => {
    fetchMeme(selectedMemeTopic);
  }, [selectedMemeTopic]);

  // Style for the background video element
  const backgroundVideoStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: -1,
    opacity: 0.2, // Make it subtle so content is readable
  };

  return (
    // The main container should handle its own padding and min-height
    <div ref={pageRef} className="min-h-screen px-4 sm:px-6 pt-24 pb-20 text-white bg-gradient-to-b from-black via-gray-900 to-black flex">
      {/* Sidebar */}
      <div className="w-64 bg-white/5 rounded-r-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-r-neon-blue p-6 flex-shrink-0 mr-8 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6 text-glow-neon-pink">My Projects</h2>
        <ul>
          {dummyProjects.map((project) => (
            <li key={project.id} className="mb-3">
              <button
                onClick={() => setSelectedProjectId(project.id)}
                className={`block w-full text-left p-3 rounded-lg transition-all duration-200 ease-in-out
                  ${selectedProjectId === project.id
                    ? 'bg-neon-blue/30 text-white shadow-md border border-neon-blue'
                    : 'text-light-grey hover:bg-white/10 hover:text-white'
                  }`}
              >
                {project.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content Area - REMOVED ABSOLUTE POSITIONING */}
      <div className="flex-1 max-w-6xl mx-auto pl-4 pr-4"> {/* Removed h-auto absolute top-0 left-0 right-0 bottom-0 z-0 */}
        <h1 className="text-4xl sm:text-5xl font-bold mb-10 text-glow-neon-blue animate-fade-in-slide-up">Workspace</h1>
        <p className="text-lg text-light-grey mb-10 animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>
          Build and manage your projects in this workspace area.
        </p>

        {selectedProject ? (
          // The inner project card can still be relative for its own absolute children (like video)
          <div className="relative p-6 bg-white/10 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue overflow-hidden">
            {/* Background Video */}
            {selectedVideo !== 'none' && (
              <video autoPlay loop muted style={backgroundVideoStyle}>
                {/* You'll need actual video URLs here. These are placeholders. */}
                {selectedVideo === 'minecraft' && <source src="https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-mountains-5099-large.mp4" type="video/mp4" />}
                {selectedVideo === 'gtav' && <source src="https://assets.mixkit.co/videos/preview/mixkit-city-traffic-lights-at-night-1070-large.mp4" type="video/mp4" />}
                {selectedVideo === 'roblox' && <source src="https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-and-looking-at-the-city-43400-large.mp4" type="video/mp4" />}
                {/* Fallback for custom URL (simple example) */}
                {selectedVideo.startsWith('http') && <source src={selectedVideo} type="video/mp4" />}
                Your browser does not support the video tag.
              </video>
            )}

            <h2 className="text-3xl font-bold text-glow-neon-pink mb-4">{selectedProject.name}</h2>
            <p className="text-light-grey mb-8">{selectedProject.description}</p>
            <p className="text-md text-gray-400 mb-8">{selectedProject.details}</p>

            <NeobrutalistButton
              text={`Launch ${selectedProject.name}`}
              onClick={() => console.log(`Launching project ${selectedProject.name}`)}
              style={{ marginBottom: '2rem' }}
            />

            <hr className="border-t border-neon-blue/50 my-8" />

            {/* Background Video Selector */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-glow-neon-blue mb-4">Select Background Visual</h3>
              <div className="flex flex-wrap gap-4">
                {videoOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedVideo(option.value)}
                    className={`px-4 py-2 rounded-lg border transition-all duration-200 ease-in-out
                      ${selectedVideo === option.value
                        ? 'bg-neon-blue/30 border-neon-blue text-white shadow-md'
                        : 'bg-white/5 border-gray-600 text-light-grey hover:bg-white/10 hover:border-white'
                      }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <label htmlFor="customVideoUrl" className="block text-light-grey text-sm mb-2">
                  Or add your own video URL:
                </label>
                <input
                  type="text"
                  id="customVideoUrl"
                  placeholder="e.g., https://example.com/my-video.mp4"
                  className="w-full p-2 rounded bg-white/10 border border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue"
                  onBlur={(e) => {
                    if (e.target.value.startsWith('http')) { // Simple validation
                      setSelectedVideo(e.target.value);
                    }
                  }}
                />
              </div>
            </div>

            <hr className="border-t border-neon-blue/50 my-8" />

            {/* Meme Generator */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-glow-neon-blue mb-4">Meme of the Day (from Reddit)</h3>
              <div className="flex flex-wrap gap-4 mb-4">
                {memeTopics.map(topic => (
                  <button
                    key={topic}
                    onClick={() => setSelectedMemeTopic(topic)}
                    className={`px-4 py-2 rounded-lg border transition-all duration-200 ease-in-out capitalize
                      ${selectedMemeTopic === topic
                        ? 'bg-neon-blue/30 border-neon-blue text-white shadow-md'
                        : 'bg-white/5 border-gray-600 text-light-grey hover:bg-white/10 hover:border-white'
                      }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>

              <NeobrutalistButton
                text={loadingMeme ? "Loading..." : "Get New Meme"}
                onClick={() => fetchMeme(selectedMemeTopic)}
                disabled={!selectedMemeTopic || loadingMeme}
                className="mb-4"
              />

              {errorMeme && <p className="text-red-500 mt-2">{errorMeme}</p>}

              {meme && (
                <div className="mt-4 p-4 bg-white/5 rounded-lg border border-gray-700">
                  <h4 className="text-lg font-bold mb-2">{meme.title}</h4>
                  <img src={meme.url} alt={meme.title} className="max-w-full h-auto rounded-md" />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center text-xl text-light-grey animate-fade-in-slide-up p-10 bg-white/10 rounded-xl shadow-brutal-lg-neon-blue backdrop-blur-md border border-neon-blue">
            Please select a project from the sidebar to view its details and customize your workspace!
          </div>
        )}
      </div>
    </div>
  );
};

export default Workspace;