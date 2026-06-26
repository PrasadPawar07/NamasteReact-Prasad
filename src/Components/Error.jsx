import { useRouteError } from "react-router-dom";
import { error_img } from "../Utils/constant";
const Error = () => {
    const error = useRouteError();
    console.log(error);
    return (
        <div className="errorpg">
            <h1>{`${error.status} - ${error.statusText}`}</h1>
            <img src={error_img} />
            {/* <p>{error.error.message}</p> */}
        </div>
    );
}

export default Error;