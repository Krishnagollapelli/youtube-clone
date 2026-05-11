import React, { useRef } from 'react';
import './CategoryBar.css';

const CATEGORIES = [
  { id: '', label: 'All' },
  { id: '10', label: 'Music' },
  { id: '20', label: 'Gaming' },
  { id: '25', label: 'News' },
  { id: '17', label: 'Sports' },
  { id: '28', label: 'Science & Tech' },
  { id: '1', label: 'Film & Animation' },
  { id: '2', label: 'Autos' },
  { id: '15', label: 'Pets & Animals' },
  { id: '22', label: 'People & Blogs' },
  { id: '23', label: 'Comedy' },
  { id: '24', label: 'Entertainment' },
  { id: '26', label: 'How-to & Style' },
  { id: '27', label: 'Education' },
  { id: '29', label: 'Nonprofits' },
];

const CategoryBar = ({ active, onChange }) => {
  const barRef = useRef(null);

  const scroll = (dir) => {
    barRef.current?.scrollBy({ left: dir * 200, behavior: 'smooth' });
  };

  return (
    <div className="category-bar-wrap">
      <button className="cat-arrow left" onClick={() => scroll(-1)} aria-label="Scroll left">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z"/></svg>
      </button>
      <div className="category-bar" ref={barRef}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`chip${active === cat.id ? ' active' : ''}`}
            onClick={() => onChange(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <button className="cat-arrow right" onClick={() => scroll(1)} aria-label="Scroll right">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
      </button>
    </div>
  );
};

export default CategoryBar;
