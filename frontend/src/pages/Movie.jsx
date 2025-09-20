import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import { BookingAction } from "../store/BookingdataSlice";
import { bookAction } from "../store/BookingticketSlice";
// import { assets } from "../assets/assets";

const Movie = () => {
  const { movietId } = useParams();
  const movies = useSelector((store) => store.movies);
  const [productdata, setproductdata] = useState(false);
  const [image, setimage] = useState("");
  const bookingtic = useSelector((store) => store.Booking);
  const dispatch = useDispatch();
  const [visible, setvisible] = useState(false);
  const [visibility,setvisibility] = useState(false);
  const name = useRef();
  const day = useRef();
  const date = useRef();
  const time = useRef();
  const quan = useRef();

  const fetchproduct = async () => {
    movies.map((data) => {
      if (data.id === movietId) {
        setproductdata(data);
        setimage(data.primaryImage);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchproduct();
  }, [movietId, movies]);

  const booktoticket = (name) => {
    dispatch(BookingAction.addtobook(name));
    setvisible(true);
  };

  const submitdata = () => {
    let num = name.current.value;
    let days = day.current.value;
    let dates = date.current.value;
    let times = time.current.value;
    let quans = quan.current.value;
    let temp = [];
    temp.push(num, days, dates, times, quans);
    dispatch(bookAction.addtobook(temp));
    setvisibility(true);
    setvisible(false);
  };

  return productdata ? (
    <>
    
    <div
        className={`absolute top-0 left-0 right-0 min-h-[100%] w-[100%] bg-black opacity-93 shadow-white flex flex-wrap justify-center items-center ${
            visibility ? "block" : "hidden"
        }`}
      >
        <div className="relative opacity-200 py-4 px-4 my-35 bg-white w-fit-content h-fit-content">
          <img className=" w-56 h-55" src={image} alt="" />
          <div
            onClick={() => setvisibility(false)}
            className="absolute top-3 right-5 text-2xl cursor-pointer"
          >
            X
          </div>
          <input
            className="border-black outline-0 rounded px-2 py-1 text-black w-[100%] "
            type="text"
            ref={name}
            value={bookingtic}
            readOnly
          />
          <br />

          {/* <div className="flex items-center gap-2 flex-wrap"> */}
          <select
            className="border-black outline-1 rounded px-2 py-2 my-2 text-black w-[100%]"
            ref={day}
            name=""
            id=""
            required
          >
            <option value="Sunday">Iam Rayan</option>
            <option value="Sunday">Monday</option>
            <option value="Sunday">Tuesday</option>
            <option value="Sunday">Wednesday</option>
            <option value="Sunday">Thursday</option>
            <option value="Sunday">Friday</option>
          </select>
          <br />
          <input
            className="border-black outline-1 rounded px-2 py-2 my-2 w-[100%] text-black"
            type="date"
            ref={date}
            placeholder="00"
            required
          />
          <br />
          <input
            className="border-black outline-1 rounded px-2 py-2 my-2 w-[100%]   text-black"
            type="time"
            ref={time}
            placeholder="00"
            required
          />
          <br />
          <input
            className="border-black outline-1 rounded px-2 py-2 my-2 w-[100%]   text-black"
            type="number"
            ref={quan}
            placeholder="00"
            required
          />
          <br />
          <input
            onClick={() => submitdatas()}
            className="border-black bg-orangered outline-1 rounded px-2 py-2 my-2 w-[100%]   text-white"
            type="submit"
            placeholder="Book"
          />
          <br />
        </div>
      </div>
    
      <div
        className={`absolute top-0 left-0 right-0 min-h-[100%] w-[100%] bg-black opacity-93 shadow-white flex flex-wrap justify-center items-center ${
          visible ? "block" : "hidden"
        }`}
      >
        <div className="relative opacity-200 py-4 px-4 my-35 bg-white w-fit-content h-fit-content">
          <img className=" w-56 h-55" src={image} alt="" />
          <div
            onClick={() => setvisible(false)}
            className="absolute top-3 right-5 text-2xl cursor-pointer"
          >
            X
          </div>
          <input
            className="border-black outline-0 rounded px-2 py-1 text-black w-[100%] "
            type="text"
            ref={name}
            value={bookingtic}
            readOnly
          />
          <br />

          {/* <div className="flex items-center gap-2 flex-wrap"> */}
          <select
            className="border-black outline-1 rounded px-2 py-2 my-2 text-black w-[100%]"
            ref={day}
            name=""
            id=""
            required
          >
            <option value="Sunday">Sunday</option>
            <option value="Sunday">Monday</option>
            <option value="Sunday">Tuesday</option>
            <option value="Sunday">Wednesday</option>
            <option value="Sunday">Thursday</option>
            <option value="Sunday">Friday</option>
          </select>
          <br />
          <input
            className="border-black outline-1 rounded px-2 py-2 my-2 w-[100%] text-black"
            type="date"
            ref={date}
            placeholder="00"
            required
          />
          <br />
          <input
            className="border-black outline-1 rounded px-2 py-2 my-2 w-[100%]   text-black"
            type="time"
            ref={time}
            placeholder="00"
            required
          />
          <br />
          <input
            className="border-black outline-1 rounded px-2 py-2 my-2 w-[100%]   text-black"
            type="number"
            ref={quan}
            placeholder="00"
            required
          />
          <br />
          <input
            onClick={() => submitdata()}
            className="border-black bg-orangered outline-1 rounded px-2 py-2 my-2 w-[100%]   text-white"
            type="submit"
            placeholder="Book"
          />
          <br />
        </div>
      </div>
      {/* </div> */}
      <div className="border-t-gray-200 pt-10 transition-opacity ease-in duration-500 opacity-100 mx-5">
        {/* prodata */}
        <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
          {/* proimg */}
          <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
            {/* <div className="flex flex-row gap-1  sm:flex sm:flex-col overflow-x-auto sm:overflow-y-scroll  sm:justify-normal  sm:w-[18.7%] w-full">
              {productdata.image.map((data, index) => (
                <img
                  src={data}
                  key={index}
                  onClick={() => setimage(data)}
                  className="w-[24%]  border-1 sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                />
              ))}
            </div> */}
            <div className="sm:ml-15 w-full sm:w-[80%]">
              <img className="w-full h-auto" src={image} alt="" />
            </div>
          </div>
          {/* produinfo */}
          <div className="flex-1">
            <div className="font-medium text-2xl mt-2">
              {productdata.originalTitle}
            </div>
            <div className="flex items-center flex-wrap gap-1 mt-2">
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_dull_icon} alt="" className="w-3 5" />
              <p className="pl-2">
                contentRating : {productdata.contentRating} - averageRating :{" "}
                {productdata.averageRating}
              </p>
            </div>
            {/* <p className="mt-5 text-3xl font-medium">₹{productdata.price}.00</p> */}
            <p className="mt-5 text-gray-500 md:w-4/5">
              {productdata.description}
            </p>
            <div className="flex gap-4 flex-wrap my-8">
              <div className="flex gap-2">
                <p>Released Date :</p>
                {productdata.releaseDate}
              </div>

              <div className="flex gap-2">
                <p>language :</p>
                {productdata.language}
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => booktoticket(productdata.originalTitle)}
                className="bg-black text-white px-8 py-3 text-sm bg-orangered"
              >
                BOOK TICKETS
              </button>
              <Link to={productdata.youtubeurl}>
                <button className="bg-black text-white px-8 py-3 text-sm bg-orangered">
                  TRAILER
                </button>
              </Link>
            </div>
            <hr className="border-t-gray-500 mt-8 sm:w-4/5" />
            <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
              <p>
                Film released from - {productdata.countriesOfOrigin.join(" , ")}
              </p>
              <p>
                Film Shooting taken - {productdata.filmingLocations.join(" , ")}
              </p>
              <p>Film Scenes are - {productdata.interests.join(" , ")}</p>
              <p>Film Budget or Expenses - {productdata.budget}</p>
              <p>Film Gross world wide - {productdata.grossWorldwide}</p>
            </div>
          </div>
        </div>
        {/* dis view */}
        <div className="mt-20 my-10 sm:mx-10">
          <div className="flex">
            <p className="border py-3 px-5 text-sm">Sescription</p>
            <p className="border py-3 px-5 text-sm">
              {/* Riews ({productdata.rating.stars},{productdata.rating.count}) */}
            </p>
          </div>
          <div className="flex flex-col gap-4 border px-6 text-sm text-gray-500 py-4">
            <p>
              Premium Quality Leather: Made from authentic, high-grade leather
              that offers both style and longevity. Exceptional Craftsmanship:
              Every detail is carefully designed and finished for a flawless
              appearance. Care Instructions: To preserve its beauty and
              durability, avoid exposure to extreme moisture, clean with a soft
              cloth, and use a leather conditioner as needed. Western Leathers –
              Where Style Meets Legacy.
            </p>
            <p>
              Durable & Versatile: Built to withstand daily use while
              maintaining its elegance and functionality. Sophisticated Design:
              A classic yet modern aesthetic that complements every occasion.
              Care Instructions: To preserve its beauty and durability, avoid
              exposure to extreme moisture, clean with a soft cloth, and use a
              leather conditioner as needed. Western Leathers – Where Style
              Meets Legacy.
            </p>
          </div>
        </div>
      </div>
    </>
  ) : null;
};
export default Movie;
