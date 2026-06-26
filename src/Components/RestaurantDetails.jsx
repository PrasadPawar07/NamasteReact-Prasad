import { useEffect, useState } from "react";
import { home_Res} from "../Utils/constant";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantFetchAPI from "../Utils/useRestaurantFetchAPI.js"

const RestaurantDetails = () => {
    // const [resinfodetail, setresinfodetail] = useState(null);
    // useEffect(() => {
    //     fetchdetail();
    // }, []);
    // const fetchdetail = async () => {
    //     const data = await fetch(home_Res);
    //     const jsondata = await data.json();
    //     const resdatamain = jsondata?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    //     // console.log(jsondata);
    //     setresinfodetail(resdatamain);
    // }
    // -----took this above api calling inside another component custom component

    const { resId } = useParams();
    // console.log("res id" ,resId);

    const resinfodetail = useRestaurantFetchAPI(); //custon hook (fetching the data)
    
    if(resinfodetail === null) return <Shimmer />;
    // console.log(resId);

    const restaurantfiltered = resinfodetail.find((res) =>{
        return res.info.id === resId;
    });
    // console.log(restaurantfiltered);

    return (
        <div className="restaurantdetailsinner">
            <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${restaurantfiltered.info.cloudinaryImageId}`} alt="demo img" />
            <div>
                <h1>{restaurantfiltered?.info?.name} <span>{restaurantfiltered?.info?.aggregatedDiscountInfoV3?.discountCalloutInfo?.message}</span></h1>
                <div className="cuisines">
                    <h3>Cuisines :</h3>
                    <ul>
                        {restaurantfiltered?.info?.cuisines?.map((cuisine) =>{
                            return <li key={cuisine}>{cuisine}</li>
                        })}
                    </ul>
                </div>
                
                <h3>Delivery Time : <p>{restaurantfiltered?.info?.sla?.slaString}</p></h3>
                <h3>Overall Rating : {restaurantfiltered?.info?.avgRatingString} ★</h3>
            </div>
        </div>
    );
}

export default RestaurantDetails;