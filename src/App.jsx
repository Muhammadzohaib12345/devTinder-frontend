import Body from "./Body.jsx"
import Login from "./Login.jsx"
import Navbar from "./Navbar.jsx"
import { BrowserRouter, Routes, Route } from "react-router-dom"


function App() {
  return (
    <>
    <BrowserRouter basename="/">
<Routes>
  <Route path="/" element={<Body />}>
  <Route path="/login" element={<Login/>}></Route>
  </Route>
</Routes>
    </BrowserRouter>
    {/* <Navbar />
      <h1 className="text-3xl font-bold">Hello world!</h1> */}
    </>
  )
}

export default App
