import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // 1. Import the main App component
import './index.css';         // 2. Import global CSS styles (if you have them)

// 3. Find the HTML element where the app will be rendered (usually <div id="root"></div>)
ReactDOM.createRoot(document.getElementById('root')).render(
  // Use <React.StrictMode> for helpful warnings during development
  <React.StrictMode>
    <App /> {/* 4. Render the App component */}
  </React.StrictMode>,
);
