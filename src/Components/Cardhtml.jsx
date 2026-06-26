import { Link } from "react-router-dom";
const Cardhtml = (props) => {
  // console.log(props);

  const { resdata } = props;

  return (
    <div className="card">
      <Link to={`restaurant/${resdata.info.id}`}>
          <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${resdata.info.cloudinaryImageId}`} alt="demo img" />
          <div className="tags">
            {/* <ul>
              {resdata.tags.map((data, key)=>(
                <li key={key}>{data}</li>
              ))}
            </ul> */}
            {/* <span>{resdata.tags.join(",")}</span> */}
          </div>
          <div className="content-card">
              <h2 className="font-semibold text-xl">{resdata.info.name}</h2>
              {/* <p>{resdata.description}</p> */}
              <p>{`Location : ${resdata.info.locality}`}</p>
              <span>{resdata.info.cuisines.join(", ")}</span>
          </div>
      </Link>
    </div>
  );
};

export default Cardhtml