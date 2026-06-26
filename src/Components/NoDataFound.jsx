import imgnodata from "../../public/Assets/img/restaurant.png";
import { nodata_found } from "../Utils/constant";

const NoDataFound = () => (
  <div className="nodatafound-data">
    <h2>No Data Found</h2>
    <p>Try with some different filter search...</p>
    <img src={nodata_found} alt="nodatafound" />
  </div>
);

export default NoDataFound