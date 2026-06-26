import { useState, useEffect } from "react";
import { home_Res } from "./constant";

const useRestaurantFetchAPI = () => {
  const [resinfodetail, setresinfodetail] = useState(null);

  useEffect(() => {
    fetchdetail();
  }, []);

  const fetchdetail = async () => {
    const data = await fetch(home_Res);
    const jsondata = await data.json();
    const restaurants =
      jsondata?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
    setresinfodetail(restaurants);
  };
  return resinfodetail;
};
export default useRestaurantFetchAPI;