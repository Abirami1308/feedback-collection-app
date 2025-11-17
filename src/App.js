import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AddFeedback from './components/AddFeedback';
import FeedbackList from './components/FeedbackList';
import Analytics from './components/Analytics';
import { ThemeContext } from './components/ThemeContextProvider';
import './App.css';

export default function App(){
 const { theme } = useContext(ThemeContext);

 return (
 <div className={theme === 'dark' ? 'dark-mode' : ''}>
 <header className="navbar">
 <Navbar />
 </header>
 <main className="container" style={{maxWidth:1100, margin:'30px auto', padding:'0 20px'}}>
 <Routes>
 <Route path="/" element={<Home />} />
 <Route path="/add" element={<AddFeedback />} />
 <Route path="/list" element={<FeedbackList />} />
 <Route path="/analytics" element={<Analytics />} />
 <Route path="*" element={<Navigate to="/" replace />} />
 </Routes>
 </main>
 </div>
 );
}