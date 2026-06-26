import resobj from "../Utils/mockdata.js";
import productobj from "../Utils/mockdatablinkit.js";
import Cardhtml from "./Cardhtml.jsx";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer.jsx";
import NoDataFound from "./NoDataFound.jsx";
import { home_Res } from "../Utils/constant.js";
import useOnlineStatus from "../Utils/useOnlineStatus.js";

const Body = () => {

  const [listofrestobj, setlistofrestobj] = useState([]);
  const [filteredlistofres, setfilteredlistofres] = useState([])
  const [searchtxt, setsearchtxt] = useState("");
  
  // fetching the data
  useEffect(() => {
    fetchdata();
  }, []);

  // const fetchdata = async () => {
  //   const data = await fetch("https://dummyjson.com/products");
  //   const jsondata = await data.json();
  //   //console.log(jsondata);
  //   setlistofrestobj(jsondata.products || []);
  //   setfilteredlistofres(jsondata.products || []);
  //   //console.log(jsondata.products[0]);
  // }

  const fetchdata = async () => {
    const data = await fetch(home_Res);
    const jsondata = await data.json();
    const restaurantdata = jsondata?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || []
    //console.log(jsondata);
    setlistofrestobj(restaurantdata);
    setfilteredlistofres(restaurantdata);
    //console.log(restaurantdata[0]);
  }

  const onlinestatus = useOnlineStatus();

  if (onlinestatus == false) return <h1>internet is offline</h1>;


  // shimmer condition
  if (!listofrestobj.length) {
    return <Shimmer />;
  }

  // main data
  return (
    <div className="maindata">
      <div className="search">
        <div class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input id="price" value={searchtxt} type="text" name="price" placeholder="Search..." onChange={(e) =>{setsearchtxt(e.target.value);}} className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6" />
        </div>

        <button className="searchBtn" onClick={() =>{
          const searchfilteredres = listofrestobj.filter((product) =>
            product.info.name.toLowerCase().includes(searchtxt.toLowerCase()) || 
             product.info.cuisines?.some((cuisine) =>
              cuisine.toLowerCase().includes(searchtxt.toLowerCase())
            )
          );
          console.log("Filtered:", searchfilteredres);
          setfilteredlistofres(searchfilteredres);
        }}>Search</button>
      </div>
      {/* <div className="filtebtn">
        <button onClick={() => {
          const filterlist = listofrestobj.filter((restnamelist) => restnamelist.rating > 4);
          setfilteredlistofres(filterlist);}}
          >filter product</button>
      </div>   */}
      <div className="card-container">
        {filteredlistofres.length === 0 ? (
          <NoDataFound />
        ) : (
        filteredlistofres.map((restname) => (
          <Cardhtml key={restname.info.id} resdata={restname} />
        )))}
      </div>
    </div>
  );
};

export default Body