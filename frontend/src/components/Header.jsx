import { useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { search_barAction } from "../store/search_bar";

const Header = () => {
//   const showsearch = useSelector((store) => store.search_bar);
//   const setshowsearch = () => {
//     dispatch(search_barAction.showsearch());
//   };
  const [visible, setvisible] = useState();
//   const cart = useSelector((store) => store.cart);
//   const search = useSelector((store) => store.Search_products);
//   const dispatch = useDispatch();
//   const getcartcount = () => {
//     let totalcount = 0;
//     for (const items in cart) {
//       for (const item in cart[items]) {
//         try {
//           if (cart[items][item] > 0) {
//             totalcount += cart[items][item];
//           }
//         } catch (e) {}
//       }
//     }
//     return totalcount;
//   };

  return (
    <>
      <div className="fixed w-[100%] bg-black z-1 flex item-center justify-between gap-15 py-4 px-8 shadow borb">
        <Link to={"/"}>
          <img className="w-36 h-[60px]" src={assets.logo} alt="" />
        </Link>
        <div className="hidden text-white sm:flex  flex-cols gap-6 my-4  font-medium">
        <Link
            className="flex item-center gap-3 text-xm hove cursor-pointer"
            to={"/"}
          >
            <p>Home</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>
          <Link
            className="flex item-center gap-3 text-xm hove cursor-pointer"
            to={"/Newlyreleased"}
          >
            <p>Newly released</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>
          <Link
            className="flex item-center gap-3 text-xm hove cursor-pointer"
            to={"/Collections"}
          >
            <p>My Tickets</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>
          <Link
            className="flex item-center gap-3 text-xm hove cursor-pointer"
            to={"/About"}
          >
            <p>About</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>
          <Link
            className="flex item-center gap-3 text-xm hove cursor-pointer"
            to={"/Contact"}
          >
            <p>Contact</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </Link>
        </div>
        <div className="flex flex-cols gap-2 my-4 text-gray-800 font-medium">
          <div className="flex item-center cursor-pointer text-sm w-16 sm:w-10">
            <Link to={"/Collections"}>
              {" "}
              <img
                // onClick={() => setshowsearch()}
                src={assets.search_icon}
                alt=""
              />
            </Link>
          </div>
          <div className="hidden sm:block cursor-pointer py-1 item-center gap-3 h-8 text-sm px-4  hover:bg-white hover:text-black  text-white bor">
            <input type="submit" className="cursor-pointer " value={"Login in"}/>
          </div>
          <div className="cursor-pointer acti flex item-center gap-3 h-8 text-sm px-4  hover:bg-white hover:text-black  text-white bor">
            <input type="submit" className="cursor-pointer " value={"Sign in"}/>
          </div>
          <img
            onClick={() => setvisible(true)}
            className={`w-8 cursor-pointer sm:hidden`}
            src={assets.menu_icon}
            alt=""
          />
        </div>
      </div>
      <div
        className={` z-2 absolute top-0 bottom-0 h-900 left-0 right-0 w-[100%]  transition-transform ease-out duration:3000  text-xl font-medium bg-white ${
          visible ? "block" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-cols  flex-row py-5 px-5 ">
          <div
            onClick={() => setvisible(false)}
            className="flex item-center gap-5 cursor-pointer"
          >
            <img
              className="w-2 h-5 my-1 rotate-180"
              src={assets.dropdown_icon}
              alt=""
            />
            <div className="flex item-center text-black">Back</div>
          </div>
        </div>

        <hr className="border-gray-300 w-[100%]" />
        <div className="px-10 ">
            
          <NavLink onClick={() => setvisible(false)} to={"/"}>
          {/* <Link to={"/"}> */}
            <div className="flex item-center gap-8 cursor-pointer py-3 text-black">
              Home
            </div>
          </NavLink>

          <hr className="border-gray-300" />
          
          <NavLink onClick={() => setvisible(false)} to={"/Shopping"}>
          {/* <Link to={"/Shopping"}> */}
            <div className="flex item-center gap-8 cursor-pointer py-3 text-black">
              Shopping
            </div>
          </NavLink>

          <hr className="border-gray-300" />
          
          <NavLink onClick={() => setvisible(false)} to={"/Collections"}>
          {/* <Link to={"/Collections"}> */}
            <div className="flex item-center gap-8 cursor-pointer py-3 text-black">
              Collections
            </div>
          </NavLink>

          <hr className="border-gray-300" />
          
          <NavLink onClick={() => setvisible(false)} to={"/About"}>
          {/* <Link to={"/About"}> */}
            <div className="flex item-center gap-8 cursor-pointer py-3 text-black">
              About
            </div>
          </NavLink>

          <hr className="border-gray-300" />
          
          <NavLink onClick={() => setvisible(false)} to={"/Contact"}>
          {/* <Link to={"/Contact"}> */}
            <div className="flex item-center gap-8 cursor-pointer py-3 text-black">
              Contact
            </div>
          </NavLink>

          <hr className="border-gray-300" />
        </div>
      </div>
      <hr className="border" />
      
      <br />
      <br />
      <br />
      <br />
    </>
  );
};
export default Header;
