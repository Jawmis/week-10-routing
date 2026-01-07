import { useState } from 'react'
import { BrowserRouter,Route, Routes, Link, Navigate } from 'react-router-dom'




function App() {


  return (
    <>
      <div>
       
       

        <BrowserRouter>
           <Link to="/">Enrole</Link> |
        <Link to="/FaceBookAds">FaceBook Ads</Link> |
        <Link to="/InstaAds">Insta Ads</Link>
          <Routes>
              <Route path='/' element={<Landing></Landing>}></Route>
              <Route path='/FaceBookAds' element={<FacebookM></FacebookM>}></Route>
              <Route path='/InstaAds' element={<InstaM></InstaM>}></Route>
          </Routes>
        </BrowserRouter>

      </div>
    </>
  )
}
function Landing() {
  return (<div>
    Welcome to Enrole !
  </div>)
}
function FacebookM() {
  return (<div>
    Market your FaceBook Page with Enrole !
  </div>)
}
function InstaM() {
  return (<div>
    Market your Instagram Page with Enrole !
  </div>)
}
export default App
