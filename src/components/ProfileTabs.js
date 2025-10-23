import React, { useState } from 'react';
import './ProfileTabs.css';

const ProfileTabs = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'About Me' },
    { id: 'experience', label: 'Experiences' },
    { id: 'recommended', label: 'Recommended' }
  ];

  const tabContent = {
    about: `Hello! I'm Monika Priya, a passionate Computer Science Engineering student and full-stack web developer.
I love creating modern, interactive, and user-friendly web applications using React, Tailwind CSS, Flask, and Python.

I’m also interested in Artificial Intelligence and enjoy building tools that help others learn coding in a fun and practical way.
Outside of coding, I like exploring new technologies, improving my aptitude and reasoning skills, and working on creative tech projects.`,

    experience: `💻 AI-Powered Debugging Simulator (Flask + Python + HTML + JS)
  Full-Stack AI Coding Tutor (React + Flask + Ollama Integration)
  Responsive Portfolio & Assignment Apps using React and Tailwind CSS
  Web Development Internship – Advanced Styling, API Fetching, Responsive Design
  Currently in 4th Year of B.Tech (CSE), balancing training sessions, self-study, and full-stack projects
  Skilled in Python, JavaScript, Flask, React, and Web UI Design`,

    recommended: `⭐ Monika is known for her creativity, dedication, and consistent learning attitude.
She brings clean code, modern UI, and intelligent functionality to every project she works on.

 Strong in Python, JavaScript, React, and Flask  
 Passionate about AI, Web Development & Real-world Coding Platforms  
 Quick Learner, Detail-Oriented, and Team-Friendly  
 Always curious to explore innovative ideas and new technologies`
  };

  return (
    <div className="profile-widget">
      <div className="tabs-header">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default ProfileTabs;
