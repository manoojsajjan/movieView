import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import App from './NetFlixeClone/App'
import { MyContext } from './NetFlixeClone/Context/Context';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(  
 <React.StrictMode>
  <MyContext>
  <App/>
  </MyContext>
 </React.StrictMode>  

);
reportWebVitals()

