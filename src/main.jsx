import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import BookManager from './todos/BookManager.jsx'
import UserCard from './todos/card/UserCard.jsx'

createRoot(document.getElementById('root')).render(
   <StrictMode>
    <App/>
   {/* <BookManager/> */}
   <UserCard/>

  </StrictMode>,
)
