import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import store from './redux/store';
import ThemeContextProvider from './components/ThemeContextProvider';

const root = createRoot(document.getElementById('root'));
root.render(
 <Provider store={store}>
 <ThemeContextProvider>
 <BrowserRouter>
 <App />
 </BrowserRouter>
 </ThemeContextProvider>
 </Provider>
);