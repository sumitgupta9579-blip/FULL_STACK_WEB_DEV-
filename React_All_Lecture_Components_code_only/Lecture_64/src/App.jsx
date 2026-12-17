// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";
import { Link, Outlet, Route, Routes, useParams } from "react-router";
import NotFound from "./Component/NotFound";
import Dashboard from "./Component/Dashboard";
import Login from "./Component/Login";

function Home() {
  return <h1>Home</h1>;
}

function ProductPage() {
  const params = useParams();

  console.log(params); 
  return <h1>Product Page</h1>;
}

function AboutUs() {
  return <h1>About us</h1>;
}
function Navbar() {
  return (
    <>
      <ul>
        <Link to={"/"}>Home</Link><br></br>
        <Link to={"/product-page"}>Product Page</Link><br></br>
        <Link to={"/about-us"}>About us</Link><br></br>
        <Link to={"/login"}>Login</Link><br></br>
      </ul>

      <Outlet />
    </>
  );
}

// {page == "home" && <Home/>}
// {page == "productPage" && <ProductPage/>}
// {page == "aboutus" && <AboutUs/>}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route path="/" element={<Home />} />
        <Route path="/product-page/:id/:title" element={<ProductPage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Route>

      <Route path="/contact-us" element={<h1>Contact Us Page</h1>} />
      <Route path="/login" element={<Login/>}/>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
