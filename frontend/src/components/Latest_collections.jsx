import { useSelector } from "react-redux";
import Title from "./Title";
import { useEffect, useState } from "react";
import Productitem from "./Productitem";

const Latest_collections = () => {
    const movielist = useSelector((store) => store.movies);
    let move = movielist.slice(0,24);
    // const [move,setmove] = useState([]);
    // useEffect(()=>{
    //     setmove(movielist.slice(0,24));
    // },[]);
  return (
    <><div className="my-10">
        <div className="text-center py-8 text-3xl">
        <Title text1={"FAVORITE"} text2={"MOVIES"} />
        <p className="w-3/4 m-auto sm:text-sm md:text-base text-xs text-gray-200">
            "MOVIES ON YOUR CHOICE KNOW HERE IS A SOME LIST OF MOVIES HOPE THOSE YOUR FAVORITES".
          </p>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {move.map((data, index) => (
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
};
export default Latest_collections;
