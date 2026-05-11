import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Sidebar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg> },
  { to: '/shorts', label: 'Shorts', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17.77 10.32l-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.23-2.53-5.06-1.56L6 6.94c-1.29.68-2.07 2.01-2 3.44.07 1.42.93 2.67 2.22 3.25l1.2.5L6 14.93c-1.84.97-2.53 3.23-1.56 5.07.97 1.83 3.23 2.53 5.06 1.56l8.5-4.5c1.29-.68 2.07-2.01 2-3.44-.07-1.42-.93-2.68-2.23-3.3zM10 14.65v-5.3L15 12l-5 2.65z"/></svg> },
  { to: '/subscriptions', label: 'Subscriptions', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M10 18v-2.26l7-3.74V8l-7-3.74L3 8v5.65c0 2.33 1.43 4.36 3.57 5.21L10 20.28V18zm2-14.68l5.43 2.9L12 9.12 6.57 6.22 12 3.32zm-7 5.57l5 2.67v4.56c-1.54-.95-2.56-2.55-2.56-4.32v-.62L5 8.89zm7 7.33l-1.52-.81c.01-.08.02-.17.02-.25 0-1.1-.9-2-2-2-.19 0-.37.03-.54.08L8.5 12.6 14 15.38v2.49l-2-.68V13.9z"/></svg> },
];

const LIBRARY_ITEMS = [
  { to: '/history', label: 'History', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg> },
  { to: '/liked', label: 'Liked videos', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z"/></svg> },
  { to: '/saved', label: 'Watch Later', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M22 3H2C.9 3 0 3.9 0 5v14c0 1.1.9 2 2 2h20c1.1 0 1.99-.9 1.99-2L24 5c0-1.1-.9-2-2-2zM8 15H6v-2H4v-2h2V9h2v2h2v2H8v2zm7-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/></svg> },
];

const EXPLORE_ITEMS = [
  { to: '/trending', label: 'Trending', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17.53 11.2c-.23-.3-.5-.56-.77-.82-.81-.73-1.75-1.22-2.6-1.9-.75-.6-1.44-1.68-1.09-2.71.26-.74.96-1.13 1.47-1.68C13.22 3.5 12.14 3.08 11 3c-.5 1.96.95 3.66 1.42 5.52.15.6.26 1.34-.38 1.73-.37.24-.76.05-1.01-.24-.32-.39-.39-.87-.43-1.35-.14-1.45-.52-3.12-1.6-4.15-.57 1.37-.69 3.46.41 4.66.19.21.41.42.57.65.27.4.5 1 .21 1.43-.36.55-1.15.37-1.64.04C6.47 10.35 5.7 8.68 5.7 7.06c0-.9.26-1.83.58-2.66-.97.77-1.9 1.73-2.57 2.76-.59.9-.97 1.93-1.05 3.04-.13 1.76.46 3.5 1.47 4.93 1.01 1.39 2.42 2.57 4.04 3.15 1.85.66 3.88.76 5.79.22 1.81-.51 3.49-1.62 4.56-3.21.36-.54.65-1.15.82-1.79l-1.31 1.4-.5-3.7z"/></svg> },
  { to: '/search?q=music', label: 'Music', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg> },
  { to: '/search?q=gaming', label: 'Gaming', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M15 7.5V2H9v5.5l3 3 3-3zM7.5 9H2v6h5.5l3-3-3-3zM9 16.5V22h6v-5.5l-3-3-3 3zM16.5 9l-3 3 3 3H22V9h-5.5z"/></svg> },
  { to: '/search?q=news', label: 'News', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z"/></svg> },
  { to: '/search?q=sports', label: 'Sports', icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l1.92 4.53 4.92.42-3.73 3.23L16.23 18z"/></svg> },
];

const Sidebar = () => {
  const { sidebarOpen } = useApp();
  const location = useLocation();

  const isWatchPage = location.pathname.startsWith('/watch');

  if (isWatchPage && !sidebarOpen) return null;

  return (
    <aside className={`sidebar${sidebarOpen ? ' open' : ' mini'}`}>
      <nav className="sidebar-nav">
        <div className="sidebar-section">
          {NAV_ITEMS.map(item => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}>
              <span className="sidebar-icon">{item.icon}</span>
              {sidebarOpen && <span className="sidebar-label">{item.label}</span>}
            </NavLink>
          ))}
        </div>

        {sidebarOpen && (
          <>
            <div className="sidebar-divider" />
            <div className="sidebar-section">
              <p className="sidebar-heading">You</p>
              {LIBRARY_ITEMS.map(item => (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}>
                  <span className="sidebar-icon">{item.icon}</span>
                  <span className="sidebar-label">{item.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="sidebar-divider" />
            <div className="sidebar-section">
              <p className="sidebar-heading">Explore</p>
              {EXPLORE_ITEMS.map(item => (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}>
                  <span className="sidebar-icon">{item.icon}</span>
                  <span className="sidebar-label">{item.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="sidebar-divider" />
            <div className="sidebar-footer">
              <p>© 2024 YouTube Clone</p>
              <p>Built with YouTube Data API v3</p>
            </div>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
