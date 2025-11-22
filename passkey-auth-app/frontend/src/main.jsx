/**
 * Main Entry Point
 *
 * This is the entry point for the React application.
 * It renders the App component into the DOM and sets up React Router.
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
