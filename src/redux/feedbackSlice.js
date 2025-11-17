import { createSlice } from '@reduxjs/toolkit';
import initialData from '../data/feedbackData.json';

const initialState = {
 items: initialData.map(item => ({ ...item })),
 filterRating: null,
 sort: 'newest',
};

const feedbackSlice = createSlice({
 name: 'feedback',
 initialState,
 reducers: {
 addFeedback(state, action) {
 // action.payload should be a feedback object
 state.items.unshift(action.payload); // newest at front
 },
 removeFeedback(state, action) {
 state.items = state.items.filter(i => i.id !== action.payload);
 },
 setFilterRating(state, action) {
 state.filterRating = action.payload; // number or null
 },
 setSort(state, action) {
 state.sort = action.payload; // 'newest' or 'oldest'
 }
 }
});

export const { addFeedback, removeFeedback, setFilterRating, setSort } = feedbackSlice.actions;

export const selectFilteredSorted = (state) => {
 let list = [...state.feedback.items];
 if (state.feedback.filterRating) {
 list = list.filter(i => i.rating === state.feedback.filterRating);
 }
 list.sort((a,b) => {
 if (state.feedback.sort === 'newest') return new Date(b.date) - new Date(a.date);
 return new Date(a.date) - new Date(b.date);
 });
 return list;
};

export const selectAnalytics = (state) => {
 const items = state.feedback.items;
 const total = items.length;
 const counts = [0,0,0,0,0,0]; // index by rating
 let sum = 0;
 items.forEach(it => { counts[it.rating] = (counts[it.rating] || 0) + 1; sum += it.rating; });
 const avg = total ? (sum/total).toFixed(2) : 0;
 return { total, avg, counts };
}

export default feedbackSlice.reducer;