import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from './ThemeContextProvider';

export default function Navbar(){
 const { theme, toggle } = useContext(ThemeContext);
 return (
 <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', width:'100%'}}>
 <div style={{display:'flex', alignItems:'center'}}>
 <div style={{width:48, height:48, borderRadius:12, background:'linear-gradient(135deg,#6366f1,#3b82f6)', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontWeight:700, marginRight:12}}>FR</div>
 <div>
 <div style={{fontWeight:700, fontSize:18}}>Feedback & Reviews</div>
 <div style={{fontSize:12, color:'gray'}}>Collect, analyze & improve</div>
 </div>
 </div>

 <nav className="nav-links">
 <NavLink to="/" end className={({isActive})=> isActive? 'active' : ''}>Home</NavLink>
 <NavLink to="/add" className={({isActive})=> isActive? 'active' : ''}>Add Feedback</NavLink>
 <NavLink to="/list" className={({isActive})=> isActive? 'active' : ''}>List</NavLink>
 <NavLink to="/analytics" className={({isActive})=> isActive? 'active' : ''}>Analytics</NavLink>
 </nav>

 <div style={{display:'flex', gap:12, alignItems:'center'}}>
 <button className="primary" onClick={toggle}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
 </div>
 </div>
 );
}