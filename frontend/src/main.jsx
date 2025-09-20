import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./pages/App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import { Provider } from "react-redux";
import movieStore from "./store/index.js";
import Movie from "./pages/Movie.jsx";
import Newlyreleased from "./pages/Newlyreleased.jsx";

const route = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/About", element: <About /> },
      { path: "/Contact", element: <Contact /> },
      { path: "/Movie/:movietId", element: <Movie /> },
      { path: "/Newlyreleased", element: <Newlyreleased /> },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={movieStore}>
      <RouterProvider router={route}></RouterProvider>
    </Provider>
  </StrictMode>
);
