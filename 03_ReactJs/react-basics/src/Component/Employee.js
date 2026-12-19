import React from "react";

class Employee extends React.Component{

    constructor(props){
        super(props)

        this.state={
            firstName:"Stepehen",
            lastName:"Strange",
            email:"stephenstrange12@gmail.com"
        }
    }

    updateEmployee(){
        this.setState({
            firstName:"Doctor",
            lastName:"Strange",
            email:"doctorstrange123@gmail.com"
        })
    }

    render(){
        return(
            <div>
                <h1>Employee Details</h1>
                <p>First Name is :- {this.state.firstName}</p>
                <p>last Name is :- {this.state.lastName}</p>
                <p>Email is :- {this.state.email}</p>
                <button onClick={()=>this.updateEmployee()}>Click Button</button>
            </div>
        )
    }
}

export default Employee