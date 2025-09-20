import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Newsletter from "../components/Newsletter";
import Fetchingmovies from "../components/Fetchingmovies";

function App() {
  return (
    <>
      <Header />
      <Fetchingmovies />
      <div className="max-w-[1340px] mx-auto">
        <Outlet />
        <Newsletter />
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
