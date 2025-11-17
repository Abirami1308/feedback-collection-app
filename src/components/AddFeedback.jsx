import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addFeedback } from '../redux/feedbackSlice';
import { v4 as uuidv4 } from 'uuid';

export default function AddFeedback(){
  const dispatch = useDispatch();
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [rating,setRating] = useState('5');
  const [message,setMessage] = useState('');
  const [emoji, setEmoji] = useState('');
  const [success,setSuccess] = useState('');
  const [errors,setErrors] = useState({});

  function validate(){
    const e = {};
    if(!name.trim()) e.name='Name required';
    if(!email.includes('@')) e.email='Enter valid email';
    if(message.trim().length < 10) e.message='Message must be 10+ chars';
    return e;
  }

  function onSubmit(ev){
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if(Object.keys(e).length) return;

    const fb = {
      id: uuidv4(),
      name: name.trim(),
      email: email.trim(),
      rating: parseInt(rating,10),
      message: message.trim(),
      emoji: emoji || '🙂',
      date: new Date().toISOString()
    };

    dispatch(addFeedback(fb));
    setSuccess('Feedback submitted successfully!');
    setName(''); setEmail(''); setRating('5'); setMessage(''); setEmoji('');
    setTimeout(()=>setSuccess(''), 2600);
  }

 
  return (
    <div className="card">
      <h2 className="page-title" style={{textAlign:'left'}}>Add Feedback</h2>
      <form onSubmit={onSubmit}>
        <div className="form-field">
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" />
          {errors.name && <div style={{color:'#ef4444'}}>{errors.name}</div>}
        </div>

        <div className="form-field">
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)}placeholder="you@example.com" />
          {errors.email && <div style={{color:'#ef4444'}}>{errors.email}</div>}
        </div>

        <div className="form-field">
          <label>Rating</label>
          <select value={rating} onChange={e=>setRating(e.target.value)}>
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Very good</option>
            <option value="3">3 - Okay</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Terrible</option>
          </select>
        </div>

        <div className="form-field">
          <label>Message</label>
          <textarea rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us more..."/>
          {errors.message && <div style={{color:'#ef4444'}}>{errors.message}</div>}
        </div>

        <div style={{marginBottom:12}}>
          <label>How did it feel?</label>
          <div className="emoji-row">
            {['😄','🙂','😐','😕','😡'].map(x => (
              <span key={x}
                className={`emoji ${emoji===x?'selected':''}`}
                onClick={()=>setEmoji(x)}>{x}</span>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-submit">Submit Feedback</button>
        {success && <div style={{color:'#10b981', marginTop:10}}>{success}</div>}
      </form>
    </div>
  );
}
