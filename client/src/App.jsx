import React from 'react'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} >
        <Route index element={<Feed />} />
        <Route path='messages' element={<Messages />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
