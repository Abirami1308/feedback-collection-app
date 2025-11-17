import React from 'react';
import { useSelector } from 'react-redux';
import { selectAnalytics } from '../redux/feedbackSlice';
import { Link } from 'react-router-dom';

export default function Home() {
 const analytics = useSelector(selectAnalytics);

 return (
 <div>
 <div className="card">
 <h3>Overview</h3>
 <p className="small">Total feedback: <strong>{analytics.total}</strong></p>
 <p className="small">Average rating: <strong>{analytics.avg} / 5</strong></p>
 <Link to="/add"><button className="btn-primary">Add Feedback</button></Link>
 </div>

 <div className="card">
 <h4>Rating counts</h4>
 <ul>
 {[1,2,3,4,5].map(r => (
 <li key={r}>{r}★ : {analytics.counts[r] || 0}</li>
 ))}
 </ul>
 </div>
 </div>
 );
}