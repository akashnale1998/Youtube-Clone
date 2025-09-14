import React, { useState, useEffect } from 'react';
import {
  Menu,
  Search,
  Video,
  Bell,
  Home,
  TrendingUp,
  Users,
  Clock,
  PlaySquare,
  ThumbsUp,
  Settings,
  Flag,
  HelpCircle,
  MessageSquare,
  MoreVertical,
  History,
  Library,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// Mock data for videos
const mockVideos = [
  {
    id: 1,
    title: "Building a Full Stack App with React and Node.js - Complete Tutorial",
    channel: "Tech Tutorials Pro",
    avatar: "TT",
    views: "1.2M views",
    time: "3 days ago",
    duration: "15:30",
    thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=225&fit=crop",
    verified: true
  },
  {
    id: 2,
    title: "10 JavaScript Tips Every Developer Should Know in 2024",
    channel: "Code Master",
    avatar: "CM",
    views: "856K views",
    time: "1 week ago",
    duration: "12:45",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop",
    verified: false
  },
  {
    id: 3,
    title: "CSS Grid vs Flexbox - Complete Guide for Modern Web Development",
    channel: "Design Pro",
    avatar: "DP",
    views: "2.3M views",
    time: "2 weeks ago",
    duration: "18:22",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop",
    verified: true
  },
  {
    id: 4,
    title: "Python Machine Learning Tutorial - From Beginner to Advanced",
    channel: "Data Science Hub",
    avatar: "DS",
    views: "945K views",
    time: "4 days ago",
    duration: "25:15",
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=225&fit=crop",
    verified: true
  },
  {
    id: 5,
    title: "Docker for Beginners - Complete DevOps Course 2024",
    channel: "DevOps Academy",
    avatar: "DA",
    views: "1.8M views",
    time: "1 month ago",
    duration: "45:30",
    thumbnail: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400&h=225&fit=crop",
    verified: true
  },
  {
    id: 6,
    title: "React Hooks Explained with Real World Examples",
    channel: "Frontend Focus",
    avatar: "FF",
    views: "623K views",
    time: "5 days ago",
    duration: "22:18",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop",
    verified: false
  },
  {
    id: 7,
    title: "Advanced TypeScript Patterns and Best Practices",
    channel: "Type Masters",
    avatar: "TM",
    views: "432K views",
    time: "2 days ago",
    duration: "28:45",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=225&fit=crop",
    verified: false
  },
  {
    id: 8,
    title: "Web Design Trends 2024 - What's Hot in UI/UX",
    channel: "Design Trends",
    avatar: "DT",
    views: "1.5M views",
    time: "1 week ago",
    duration: "20:12",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
    verified: true
  },
  {
    id: 9,
    title: "Node.js Performance Optimization Tips and Tricks",
    channel: "Backend Ninja",
    avatar: "BN",
    views: "789K views",
    time: "6 days ago",
    duration: "31:22",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=225&fit=crop",
    verified: false
  },
  {
    id: 10,
    title: "Mobile App Development with React Native",
    channel: "Mobile Dev Pro",
    avatar: "MD",
    views: "1.1M views",
    time: "2 weeks ago",
    duration: "38:15",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=225&fit=crop",
    verified: true
  },
  {
    id: 11,
    title: "GraphQL API Design - Best Practices and Examples",
    channel: "API Masters",
    avatar: "AM",
    views: "567K views",
    time: "3 days ago",
    duration: "24:33",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop",
    verified: false
  },
  {
    id: 12,
    title: "Cloud Computing Fundamentals - AWS, Azure, GCP",
    channel: "Cloud Expert",
    avatar: "CE",
    views: "2.1M views",
    time: "1 month ago",
    duration: "42:18",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop",
    verified: true
  }
];

// Category filter options
const categories = [
  "All",
  "JavaScript",
  "React",
  "Node.js",
  "Python",
  "Web Development",
  "Mobile Dev",
  "DevOps",
  "Machine Learning",
  "Design",
  "Tutorial",
  "Live"
];

// Sidebar navigation items
const sidebarItems = [
  { icon: Home, label: "Home", active: true },
  { icon: TrendingUp, label: "Trending" },
  { icon: Users, label: "Subscriptions" }
];

const libraryItems = [
  { icon: Library, label: "Library" },
  { icon: History, label: "History" },
  { icon: PlaySquare, label: "Your videos" },
  { icon: Clock, label: "Watch later" },
  { icon: ThumbsUp, label: "Liked videos" }
];

const settingsItems = [
  { icon: Settings, label: "Settings" },
  { icon: Flag, label: "Report history" },
  { icon: HelpCircle, label: "Help" },
  { icon: MessageSquare, label: "Send feedback" }
];

// Mock subscriptions data
const subscriptions = [
  { name: "Tech Channel", avatar: "TC", subscribers: "2.1M" },
  { name: "Music Hub", avatar: "MH", subscribers: "5.8M" },
  { name: "Gaming Pro", avatar: "GP", subscribers: "3.2M" },
  { name: "Education Plus", avatar: "EP", subscribers: "1.7M" },
  { name: "Fitness Guide", avatar: "FG", subscribers: "4.3M" }
];

// Header Component
const Header = ({ onToggleSidebar, onToggleDark, darkMode, isMobile, sidebarOpen }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50 shadow-sm">
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 h-14">
        
        {/* Mobile Search View */}
        {showMobileSearch && isMobile ? (
          <div className="flex items-center w-full space-x-2">
            <button
              onClick={() => setShowMobileSearch(false)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <ChevronLeft size={20} className="text-gray-700 dark:text-gray-200" />
            </button>
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search YouTube"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:border-blue-500 text-gray-700 dark:text-gray-200 dark:bg-gray-700 text-sm"
                autoFocus
              />
            </div>
          </div>
        ) : (
          <>
            {/* Left section */}
            <div className="flex items-center space-x-3">
              <button
                onClick={onToggleSidebar}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                aria-label="Toggle sidebar"
              >
                <Menu size={20} className="text-gray-700 dark:text-gray-200" />
              </button>

              <div className="flex items-center space-x-1 cursor-pointer">
                <div className="text-2xl">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a2.999 2.999 0 0 0-2.111-2.118C19.638 3.5 12 3.5 12 3.5s-7.638 0-9.387.568A3 3 0 0 0 .502 6.186C0 8 0 12 0 12s0 4 .502 5.814a2.999 2.999 0 0 0 2.111 2.118C4.362 20.5 12 20.5 12 20.5s7.638 0 9.387-.568a2.999 2.999 0 0 0 2.111-2.118C24 16 24 12 24 12s0-4-.502-5.814z" fill="red" />
                    <polygon points="9.75,8.5 15.75,12 9.75,15.5" fill="white" />
                  </svg>
                </div>
                <span className="text-xl font-semibold text-gray-900 dark:text-white hidden sm:block">YouTube</span>
              </div>
            </div>

            {/* Center section - Desktop Search */}
            <div className="flex-1 max-w-2xl mx-4 hidden md:block">
              <div className="flex">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-700 dark:text-gray-200 dark:bg-gray-700"
                  />
                </div>
                <button className="px-6 py-2 bg-gray-50 dark:bg-gray-700 border border-l-0 border-gray-300 dark:border-gray-600 rounded-r-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center justify-center">
                  <Search size={20} className="text-gray-600 dark:text-gray-300" />
                </button>
              </div>
            </div>

            {/* Right section */}
            <div className="flex items-center space-x-2">
              {/* Mobile Search Button */}
              <button 
                onClick={() => setShowMobileSearch(true)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 md:hidden"
              >
                <Search size={20} className="text-gray-700 dark:text-gray-200" />
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={onToggleDark} 
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 text-lg"
              >
                {darkMode ? '🌞' : '🌙'}
              </button>

              {/* Video Upload - Hidden on mobile */}
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 hidden sm:block">
                <Video size={20} className="text-gray-700 dark:text-gray-200" />
              </button>

              {/* Notifications */}
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 relative">
                <Bell size={20} className="text-gray-700 dark:text-gray-200" />
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                  3
                </span>
              </button>

              {/* Profile */}
              <button className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  U
                </div>
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

// Mobile Overlay for Sidebar
const MobileOverlay = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
      onClick={onClose}
    />
  );
};

// Sidebar Component
const Sidebar = ({ isOpen, onClose, isMobile }) => {
  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    if (isMobile && isOpen) {
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isMobile, isOpen, onClose]);

  const SidebarSection = ({ title, items, showDivider = true }) => (
    <div className={`${showDivider ? 'border-b border-gray-200 dark:border-gray-700 pb-3 mb-3' : ''}`}>
      {title && isOpen && (
        <h3 className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
          {title}
        </h3>
      )}
      <div className="space-y-1">
        {items.map((item, index) => (
          <button
            key={item.label || item.name || index}
            className={`w-full flex items-center space-x-4 px-3 py-2 rounded-lg transition-colors duration-200 group ${
              item.active
                ? 'bg-gray-100 dark:bg-gray-800 font-medium'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
            onClick={() => {
              if (isMobile) {
                onClose();
              }
            }}
          >
            {item.icon ? (
              <item.icon 
                size={20} 
                className={`flex-shrink-0 ${
                  item.active ? 'text-red-600' : 'text-gray-700 dark:text-gray-300'
                } group-hover:text-gray-900 dark:group-hover:text-white`} 
              />
            ) : (
              <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                {item.avatar}
              </div>
            )}
            {isOpen && (
              <div className="flex-1 text-left min-w-0">
                <span className={`font-medium block truncate ${
                  item.active ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'
                } group-hover:text-gray-900 dark:group-hover:text-white`}>
                  {item.label || item.name}
                </span>
                {item.subscribers && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {item.subscribers} subscribers
                  </div>
                )}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <aside 
      className={`fixed left-0 top-14 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 z-50 overflow-y-auto scrollbar-hide ${
        isMobile 
          ? `${isOpen ? 'w-64' : 'w-0 -translate-x-full'}`
          : `${isOpen ? 'w-60' : 'w-16'}`
      }`}
    >
      {/* Mobile Close Button */}
      {isMobile && isOpen && (
        <div className="flex justify-end p-2 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X size={20} className="text-gray-700 dark:text-gray-200" />
          </button>
        </div>
      )}

      <div className="p-2">
        <SidebarSection items={sidebarItems} />
        <SidebarSection title="Library" items={libraryItems} />
        {isOpen && <SidebarSection title="Subscriptions" items={subscriptions} />}
        <SidebarSection items={settingsItems} showDivider={false} />
      </div>
    </aside>
  );
};

// Category Filter Component
const CategoryFilter = ({ categories, selectedCategory, onCategorySelect }) => {
  const containerRef = React.useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (containerRef.current) {
      const scrollAmount = 200;
      const newScrollLeft = direction === 'left' 
        ? containerRef.current.scrollLeft - scrollAmount
        : containerRef.current.scrollLeft + scrollAmount;
      
      containerRef.current.scrollTo({ 
        left: newScrollLeft, 
        behavior: 'smooth' 
      });
    }
  };

  useEffect(() => {
    updateScrollButtons();
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', updateScrollButtons);
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  return (
    <div className="sticky top-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-30">
      <div className="relative">
        {/* Left scroll button */}
        {canScrollLeft && (
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white dark:bg-gray-900 p-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hidden sm:flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <ChevronLeft size={20} className="text-gray-700 dark:text-gray-200" />
          </button>
        )}

        {/* Categories container */}
        <div 
          ref={containerRef}
          className="flex space-x-3 px-4 py-4 overflow-x-auto scrollbar-hide"
          onScroll={updateScrollButtons}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategorySelect(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all duration-200 flex-shrink-0 ${
                selectedCategory === category
                  ? 'bg-gray-900 text-white shadow-md dark:bg-gray-100 dark:text-gray-900'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:shadow-sm dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Right scroll button */}
        {canScrollRight && (
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white dark:bg-gray-900 p-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hidden sm:flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <ChevronRight size={20} className="text-gray-700 dark:text-gray-200" />
          </button>
        )}
      </div>
    </div>
  );
};

// Video Card Component
const VideoCard = ({ video, isMobile }) => {
  return (
    <div className="group cursor-pointer">
      {/* Thumbnail */}
      <div className="relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-3 shadow-sm">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded font-medium">
          {video.duration}
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
      </div>

      {/* Video info */}
      <div className="flex space-x-3">
        {/* Channel avatar */}
        <div className="flex-shrink-0">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {video.avatar}
          </div>
        </div>

        {/* Video details */}
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium text-gray-900 dark:text-gray-100 line-clamp-2 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 leading-tight ${
            isMobile ? 'text-sm' : 'text-base'
          }`}>
            {video.title}
          </h3>
          <div className="flex items-center space-x-1 mb-1">
            <p className={`text-gray-600 dark:text-gray-400 truncate ${isMobile ? 'text-xs' : 'text-sm'}`}>
              {video.channel}
            </p>
            {video.verified && (
              <div className="w-3 h-3 bg-gray-600 dark:bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            )}
          </div>
          <p className={`text-gray-600 dark:text-gray-400 ${isMobile ? 'text-xs' : 'text-sm'}`}>
            {video.views} • {video.time}
          </p>
        </div>

        {/* More options */}
        <button className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 opacity-0 group-hover:opacity-100">
          <MoreVertical size={16} className="text-gray-600 dark:text-gray-300" />
        </button>
      </div>
    </div>
  );
};

// Main YouTube Clone Component
function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [darkMode, setDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile screen size and handle responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // Auto-open sidebar on desktop, close on mobile
      if (!mobile) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const closeSidebar = () => setSidebarOpen(false);

  // Filter videos based on selected category
  const filteredVideos = selectedCategory === "All"
    ? mockVideos
    : mockVideos.filter(video =>
      video.title.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      video.channel.toLowerCase().includes(selectedCategory.toLowerCase())
    );

  // Dynamic grid columns based on screen size and sidebar state
  const getGridColumns = () => {
    if (isMobile) {
      return "grid-cols-1 sm:grid-cols-2";
    }
    
    if (sidebarOpen) {
      return "grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4";
    }
    
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5";
  };

  // Calculate main content margin
  const getMainMargin = () => {
    if (isMobile) return 'ml-0';
    return sidebarOpen ? 'ml-60' : 'ml-16';
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {/* Header */}
        <Header 
          onToggleSidebar={toggleSidebar} 
          onToggleDark={toggleDarkMode} 
          darkMode={darkMode}
          isMobile={isMobile}
          sidebarOpen={sidebarOpen}
        />

        {/* Mobile Overlay */}
        <MobileOverlay isOpen={sidebarOpen && isMobile} onClose={closeSidebar} />

        <div className="flex">
          {/* Sidebar */}
          <Sidebar 
            isOpen={sidebarOpen} 
            onClose={closeSidebar}
            isMobile={isMobile}
          />

          {/* Main content */}
          <main className={`flex-1 pt-14 transition-all duration-300 ${getMainMargin()} bg-gray-50 dark:bg-gray-900`}>
            {/* Category Filter */}
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategorySelect={setSelectedCategory}
            />

            {/* Video grid */}
            <div className="p-4">
              <div className={`grid ${getGridColumns()} gap-4 lg:gap-6`}>
                {filteredVideos.map((video) => (
                  <VideoCard key={video.id} video={video} isMobile={isMobile} />
                ))}
              </div>

              {/* Load more section */}
              <div className="flex justify-center mt-12 mb-8">
                <button className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 font-medium text-gray-700 dark:text-gray-200 shadow-sm">
                  Load more videos
                </button>
              </div>
            </div>
          </main>
        </div>

        {/* Custom styles */}
        <style jsx>{`
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          
          /* Custom responsive breakpoints */
          @media (min-width: 475px) {
            .sm\\:grid-cols-2 {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }
          
          /* Ensure proper video aspect ratios */
          .aspect-video {
            aspect-ratio: 16 / 9;
          }
          
          /* Mobile-first responsive design */
          @media (max-width: 640px) {
            .mobile-padding {
              padding: 0.75rem;
            }
          }
        `}</style>
      </div>
    </div>
  );
}

export default App;