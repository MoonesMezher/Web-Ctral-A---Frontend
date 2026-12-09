import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import useAuth from "./store/auth";
import Product from "./pages/Product";

const App = () => {
  const { accessToken } = useAuth();

  return <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={accessToken? <Navigate to={"/profile"}/>:<Login/>}/>
    <Route path="/profile" element={accessToken? <Profile/>: <Navigate to={"/login"}/>}/>
    <Route path="/products/:id" element={<Product/>}/>
  </Routes>;
}

export default App;