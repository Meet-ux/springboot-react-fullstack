import React  from "react";
class Greeting extends React.Component{
    render(){
        return <h1>Greeting to {this.props.name}</h1>
    }
}

export default Greeting