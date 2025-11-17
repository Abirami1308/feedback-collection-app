import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredSorted, removeFeedback, setFilterRating, setSort } from '../redux/feedbackSlice';

export default function FeedbackList(){
 const dispatch = useDispatch();
 const list = useSelector(selectFilteredSorted);
 const [search, setSearch] = useState('');
 const [localSort, setLocalSort] = useState('newest');

 function onRemove(id){
 if(window.confirm('Remove this feedback?')) dispatch(removeFeedback(id));
 }

 function colorClass(r){
 if (r >= 4) return 'rating-green';
 if (r===3) return 'rating-yellow';
 return 'rating-red';
 }

 function applySearchFilter(items){
 if(!search.trim()) return items;
 return items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));
 }

 return (
 <div>
 <div className="card">
 <h3>Feedback List</h3>
 <div className="search-row">
 <input placeholder="Search by name" value={search} onChange={e=>setSearch(e.target.value)} />
 <select onChange={e=>{dispatch(setFilterRating(e.target.value?parseInt(e.target.value,10):null));}}>
 <option value="">All ratings</option>
 <option value="5">5★</option>
 <option value="4">4★</option>
 <option value="3">3★</option>
 <option value="2">2★</option>
 <option value="1">1★</option>
 </select>
 <select value={localSort} onChange={e=>{setLocalSort(e.target.value);dispatch(setSort(e.target.value));}}>
 <option value="newest">Newest</option>
 <option value="oldest">Oldest</option>
 </select>
 </div>

 {applySearchFilter(list).length === 0 && <div className="small">No feedback found.</div>}

 {applySearchFilter(list).map(item => (
 <div key={item.id} className="feedback-item">
 <div style={{display:'flex', justifyContent:'space-between'}}>
 <strong>{item.name}</strong>
 <span className={colorClass(item.rating)}>{item.rating}★</span>
 </div>
 <div className="small">{new Date(item.date).toLocaleString()}</div>
 <p>{item.message}</p>
 <button onClick={()=>onRemove(item.id)}>Remove</button>
 </div>
 ))}
 </div>
 </div>
 );
}