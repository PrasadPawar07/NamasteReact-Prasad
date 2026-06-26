import React from "react";
import User from "./User.jsx";
import UserClass from "./UserClass.jsx";
// const AboutUs = () => {
//     return (
//         <div className="userprofile">
//             <h1>demo</h1>
//             <User name={"my name is prasad"} />
//             <UserClass name={"my name is prasad pawar"} location={"Mumbai sub"}  />
//         </div>
//     );
// }

class AboutUs extends React.Component{
    constructor(props){
        super(props);
        console.log("parent contructor called")
    }
    componentDidMount(){
        console.log("parent component mounted")
    }

    render(){
        console.log("parent render called");
        return (
            <div className="userprofile">
                <h1>demo</h1>
                <User name={"my name is prasad"} />
                <UserClass name={"my name is prasad pawar"} location={"Mumbai sub"}  />
            </div>
        );
    }
}

export default AboutUs;