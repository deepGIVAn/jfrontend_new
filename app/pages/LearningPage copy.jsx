// import React from 'react'
import { useState, useEffect } from "react";
import { useParams } from "@remix-run/react";
import MuxPlayer from "@mux/mux-player-react";

export default function LearningPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [currentLesson, setCurrentLesson] = useState({});
  const [courseContent, setCourseContent] = useState([]);
  const [isContentOpen, setIsContentOpen] = useState(true);
  const [expandedSections, setExpandedSections] = useState({});
  const { id } = useParams();

  useEffect(() => {
    // Mock course lessons - moved inside useEffect to avoid dependency warning
    const courseLessons = [
      {
        id: "section-1",
        title: "Interview Fundamentals",
        lessons: [
          { id: 1, title: "Salary negotiation approach and tips", duration: "1m 37s", completed: true },
          { id: 2, title: "What to expect for each interview round", duration: "2m 41s", completed: false },
          { id: 3, title: "How to improve your body language in an interview", duration: "2m 8s", completed: false },
          { id: 4, title: "How to research a company before your interview", duration: "2m 24s", completed: false },
          { id: 5, title: "How to dress for an interview", duration: "2m 5s", completed: false },
          { id: 6, title: "How to handle radio silence after the interview", duration: "2m 10s", completed: false },
          { id: 7, title: "Chapter Quiz", duration: "5 questions", completed: false },
        ]
      },
      {
        id: "section-2",
        title: "Common Interview Questions",
        lessons: [
          { id: 8, title: "Expert Tips for Answering Common Interview Questions", duration: "2m 02s", completed: false },
          { id: 9, title: "Tell me about yourself", duration: "2m 35s", completed: false },
          { id: 10, title: "Why do you want to work here?", duration: "1m 58s", completed: false },
          { id: 11, title: "What are your strengths?", duration: "2m 12s", completed: false },
          { id: 12, title: "Chapter Quiz", duration: "4 questions", completed: false },
        ]
      }
    ];

    // Initialize all sections as expanded
    const initialExpandedState = {};
    courseLessons.forEach(section => {
      initialExpandedState[section.id] = true;
    });
    setExpandedSections(initialExpandedState);

    // In a real app, you would fetch course data based on the ID
    setCourseContent(courseLessons);
    setCurrentLesson({
      title: "Expert Tips for Answering Common Interview Questions",
      description: "How to approach this question",
      playbackId: "JpHM2zq02ZqQro375x15w8JEEf6ecEq5Gs8aKqbd2rFk"
    });
  }, [id]);

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };
  
  const toggleContent = () => {
    setIsContentOpen(!isContentOpen);
  };
  
  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  return (
    <div className="flex flex-col w-full bg-gray-100 min-h-screen">
      <div className="flex flex-col md:flex-row">
        {/* Sidebar Content Panel */}
        <div className={`${isContentOpen ? 'w-full md:w-80' : 'w-0 overflow-hidden'} transition-all bg-gray-800 text-white`}>
          <div className="p-4 border-b border-gray-700 flex items-center justify-between">
            <button 
              className="text-gray-300 hover:text-white" 
              onClick={toggleContent}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h3 className="text-lg font-medium">Contents</h3>
            <div className="w-6"></div>
          </div>
          
          <div className="overflow-y-auto h-[calc(100vh-64px)]">
            {courseContent.map((section) => (
              <div key={section.id} className="border-b border-gray-700">
                <button 
                  className="w-full p-4 flex items-center justify-between cursor-pointer hover:bg-gray-700 text-left"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={expandedSections[section.id]}
                  aria-controls={`section-content-${section.id}`}
                >
                  <h4 className="font-medium text-base">{section.title}</h4>
                  <span className="flex items-center">
                    {expandedSections[section.id] ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </span>
                </button>
                {expandedSections[section.id] && (
                  <ul id={`section-content-${section.id}`}>
                    {section.lessons.map((lesson) => (
                      <li 
                        key={lesson.id} 
                        className={`flex items-start p-4 hover:bg-gray-700 cursor-pointer ${lesson.id === 8 ? 'bg-gray-700' : ''}`}
                      >
                        <div className="mr-3 mt-1">
                          {lesson.completed ? (
                            <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <div className="h-5 w-5 rounded-full border border-gray-500"></div>
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm">{lesson.title}</span>
                          <span className="text-xs text-gray-400">{lesson.duration}</span>
                        </div>
                        {lesson.id === 8 && (
                          <div className="ml-auto">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                            </svg>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className={`flex-1 flex flex-col ${isFullScreen ? 'fixed inset-0 z-50 bg-black' : ''}`}>
          {/* Video Player */}
          <div className="relative bg-black w-full">
            {!isContentOpen && (
              <button 
                onClick={toggleContent}
                className="absolute top-4 left-4 z-10 text-white bg-gray-800 bg-opacity-70 p-2 rounded-full hover:bg-opacity-100 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                Contents
              </button>
            )}
            
            <div className="relative">
              <MuxPlayer
                playbackId={currentLesson.playbackId}
                accentColor="#00a6fb"
                metadata={{
                  video_title: currentLesson.title,
                  viewer_user_id: 'Placeholder (optional)',
                }}
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <h2 className="text-white text-2xl font-bold">{currentLesson.title}</h2>
                <p className="text-gray-200">{currentLesson.description}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-2 bg-black text-white">
              <div className="flex space-x-2">
                <button className="p-2 hover:bg-gray-800 rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l-9-5 9-5 9 5-9 5z" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
              
              <div className="flex space-x-2">
                <span className="text-sm">0:13 / 2:02</span>
                <button className="p-2 hover:bg-gray-800 rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded" onClick={toggleFullScreen}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="bg-white border-b">
            <div className="flex">
              <button 
                className={`px-6 py-4 font-medium text-sm border-b-2 ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`px-6 py-4 font-medium text-sm border-b-2 ${activeTab === 'qa' ? 'border-blue-600 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
                onClick={() => setActiveTab('qa')}
              >
                Q&A
              </button>
              <button 
                className={`px-6 py-4 font-medium text-sm border-b-2 ${activeTab === 'notebook' ? 'border-blue-600 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
                onClick={() => setActiveTab('notebook')}
              >
                Notebook
              </button>
              <button 
                className={`px-6 py-4 font-medium text-sm border-b-2 ${activeTab === 'transcript' ? 'border-blue-600 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
                onClick={() => setActiveTab('transcript')}
              >
                Transcript
              </button>
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="flex-1 p-6">
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Course Overview</h2>
                <p className="mb-4">
                  This course will help you master interview techniques and prepare you for common 
                  questions you&apos;ll face during job interviews.
                </p>
                
                <h3 className="text-lg font-semibold mt-6 mb-2">Instructors</h3>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-gray-300 mr-4"></div>
                  <div>
                    <h4 className="font-medium">Jane Smith</h4>
                    <p className="text-sm text-gray-600">Career Coach & Interview Expert</p>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold mt-6 mb-2">Skills Covered</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Interview Skills</span>
                  <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Job Hunting</span>
                  <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Career Development</span>
                  <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Communication</span>
                </div>
              </div>
            )}
            
            {activeTab === 'qa' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Questions & Answers</h2>
                <p className="text-gray-600">No questions have been asked yet. Be the first to ask!</p>
                
                <div className="mt-6">
                  <textarea 
                    className="w-full border rounded-lg p-3" 
                    rows="4" 
                    placeholder="Ask a question about this video..."
                  ></textarea>
                  <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Submit Question
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'notebook' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Your Notebook</h2>
                <p className="mb-4">Take notes as you watch the course to help remember key points.</p>
                
                <div className="mt-4 border rounded-lg p-4">
                  <textarea 
                    className="w-full border-none outline-none" 
                    rows="10" 
                    placeholder="Start typing your notes here..."
                  ></textarea>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Save Notes
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'transcript' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Video Transcript</h2>
                <div className="bg-gray-100 p-4 rounded">
                  <p className="mb-2"><strong>0:00</strong> - Welcome to our course on interviewing skills.</p>
                  <p className="mb-2"><strong>0:13</strong> - This is one of the most common questions of job interviewing, and it&apos;s one you&apos;ll be asked a lot.</p>
                  <p className="mb-2"><strong>0:30</strong> - When an interviewer asks this question, they&apos;re trying to gauge your self-awareness and honesty.</p>
                  <p className="mb-2"><strong>0:45</strong> - The best approach is to be truthful while focusing on strengths that are relevant to the position.</p>
                  <p className="mb-2"><strong>1:12</strong> - Let&apos;s go through some example answers that work well in different contexts.</p>
                  <p className="mb-2"><strong>1:30</strong> - Remember to always provide specific examples that demonstrate your strengths.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Video metrics */}
      <div className="bg-white border-t p-4 flex justify-between items-center">
        <div className="flex items-center">
          <span className="font-medium">16,863</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="ml-4 h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
          </svg>
          <span className="font-medium ml-2">138,797</span>
        </div>
        
        <div className="flex items-center">
          <button className="p-2 hover:bg-gray-100 rounded mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
