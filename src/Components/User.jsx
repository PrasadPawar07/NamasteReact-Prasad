import { useState } from "react";

const User = ({name}) => {
    const[count, usecount] = useState(0);
    const[count2, usecount2] = useState(2);

    return (
    <div className="userprofile">
        <p>Count : {count}</p>
        <p>Count2 : {count2}</p>
        <button onClick={()=>(usecount((prev) => prev + 1))}>increment count</button>
        <button onClick={()=>(usecount2(count2 + 1))}>increment count2</button>
        <h1>Name : {name}</h1>
        <h2>Location : Mumbai</h2>
        <h3>Nationality : India</h3>
    </div>
    );
}

export default User;