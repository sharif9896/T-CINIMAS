import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { movieAction } from "../store/movieSlice";

const Fetchingmovies = () =>{
    const dispatchn = useDispatch();

    useEffect(()=>{
        const controller = new AbortController();
        const signal = controller.signal;
        fetch('http://localhost:8080/items',{signal})
        .then(res => res.json())
        .then(({items})=>{(
            dispatchn(movieAction.addmovies(items[0].slice())))
        });
        return()=>{
            // controller.abort();
        }
    },[])
    return <></>;
};
export default Fetchingmovies;