import React from "react";

class UserClass extends React.Component{
    constructor(props){
        super(props);

        this.state = {
            count: 0,
            count2: 2,
        }
        console.log("child contructor called")
    }

    componentDidMount(){
        console.log("child component mounted")
    }
    
    render(){
        console.log("child render called");
        const {name, location} = this.props;
        return (
            <div className="userprofile">
                <p>Count : {this.state.count}</p>
                <p>Count : {this.state.count2}</p>
                <button onClick={()=>(
                    this.setState({
                        count: this.state.count + 1,
                })
                )}>increment value</button>
                <h1>Name : {name}</h1>
                <h2>Location : {location}</h2>
                <h3>Nationality : India</h3>
            </div>
        );
        
    }
}
export default UserClass;