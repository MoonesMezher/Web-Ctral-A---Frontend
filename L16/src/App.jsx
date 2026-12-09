import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Layout from "./layout/Layout";
import Api from "./pages/Api";

const App = () => {
  return <Layout>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/api" element={<Api/>}/>
    </Routes>
  </Layout>
}

export default App;