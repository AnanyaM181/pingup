import React from 'react'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} >
          <Route index element={<Feed />} />
          <Route path='messages/:userId' element={<Messages />} />
          <Route path='messages' element={<ChatBox />} />
          <Route path='connections' element={<Connections />} />
          <Route path='discover' element={<Discover />} />
          <Route path='profile' element={<Profile />} />
          <Route path='profile/:profileId' element={<Profile />} />
          <Route path='create-post' element={<CreatePost />} />
        </Route>
        /* We have created all the necessary routes that will display different pages based on the different routes */
      </Routes>
    </>
  )
}

export default App
