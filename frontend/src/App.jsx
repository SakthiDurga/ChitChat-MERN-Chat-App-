import React from 'react'
import { Route, Routes } from 'react-router'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import ChatPage from './pages/ChatPage'
import websiteBG from './assets/websiteBG.jpg'

const App = () => {
  return (
    <div
      style={{ backgroundImage: `url(${websiteBG})` }}
      className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-cover bg-center bg-no-repeat ">
      <Routes>
        <Route path="/" element={ChatPage} />
        <Route path="/login" element={LoginPage} />
        <Route path="/signup" element={SignUpPage} />
      </Routes>
    </div>
  )
}

export default App
