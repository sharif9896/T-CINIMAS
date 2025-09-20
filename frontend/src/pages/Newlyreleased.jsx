import { useState } from "react";
import { useSelector } from "react-redux";
import Productitem from "../components/Productitem";

const Newlyreleased = () =>{
    const movies = useSelector((store)=> store.movies);
    const [productdata, setproductdata] = useState([]);
    let lengt = movies.filter((store)=> store.startYear === 2024);
    const bookingtic = useSelector((store)=> store.bookticket);
    console.log(bookingtic);
    return (
        <>
        <br />
        <br />
        <br />
        <div className="flex flex-wrap justify-center gap-4">
        {lengt.map((data, index) => (
          <Productitem
            key={index}
            id={data.id}
            name={data.originalTitle}
            image={data.primaryImage}
          ></Productitem>
        ))}
      </div>
        </>
    );
}
export default Newlyreleased;