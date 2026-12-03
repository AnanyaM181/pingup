import React from 'react'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} >
          <Route index element={<Feed />} />
          <Route path='messages' element={<Messages />} />
          <Route path='messages' element={<ChatBox />} />
          <Route path='connections' element={<Connections />} />
          <Route path='discover' element={<Discover />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
