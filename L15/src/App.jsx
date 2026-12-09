import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Layout from "./layout/Layout";
import NotFound from "./pages/NotFound";
import { useState } from "react";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

const App = () => {
  const [allowed, setAllowed] = useState(false);

  return <Layout>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/login" element={allowed? npm:<Login setAllowed={setAllowed}/>}/>
      <Route path="/profile" element={allowed? <Profile/>: <Navigate to={"/login"}/>} />
      <Route path="*" element={<Navigate to={"/404"}/>}/>
      <Route path="/404" element={<NotFound/>}/>
    </Routes>
  </Layout>
}

export default App;