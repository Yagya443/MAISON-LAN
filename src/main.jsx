import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './lib/enhancements.js'; // new line

createRoot(document.getElementById('root')).render(<App />);
