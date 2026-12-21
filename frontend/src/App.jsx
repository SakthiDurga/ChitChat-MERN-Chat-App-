import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import ChatPage from './pages/ChatPage'
import websiteBG from './assets/websiteBG.jpg'
import { useAuthStore } from './store/useAuthStore'
import PageLoader from './components/PageLoader'
import { Toaster } from 'react-hot-toast'

const App = () => {
  const { checkAuth, isCheckingAuth, authUser } = useAuthStore();
  useEffect(() => {
    checkAuth()
  }, [checkAuth]);
  console.log({ authUser });
  if (isCheckingAuth) return <PageLoader />
  return (
    <div
      style={{ backgroundImage: `url(${websiteBG})` }}
      className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-cover bg-center bg-no-repeat ">
      <Routes>
        <Route path="/" element={authUser ? <ChatPage /> : <Navigate to={"/login"} />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to={"/"} />} />
        <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to={"/"} />} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App
