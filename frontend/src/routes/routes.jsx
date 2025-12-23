import About from "../components/About";
import Layout from "../components/Layout";
import Bookings from "../pages/Bookings";
import Cars from "../pages/Cars";
import Home from "../pages/Home";

const routes = [
  { path: '/',
    element: <Layout />,
    children: [
      { path: '/', element: <Home />},
      { path: 'about', element: <About />},
      { path: 'cars', element: <Cars />},
      { path: 'my-bookings', element: <Bookings />},
    ]
   }
]

export default routes