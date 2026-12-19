import { use, useState } from "react"
// useState lets the component store and update data.
// The imported "use" is not used in this code.

const User=()=>{
    // User is a function component.
    // The commented lines below show another way to store each field separately.
    // const[firstName,setFirstName] = useState('Star')
    // const[lastName,setlastName] = useState('Lord')
    // const[email,setEmail] = useState('Starlord12@gmail.com')

    // user holds the current details.
    // setUser updates those details and tells React to render again.
    const [user,setUser] = useState({
        firstName:"Star",
        lastName:"Lord",
        email:"starlord45@gmail.com"
    })

    // This function runs when the user clicks the button.
    function updateUser(){
        // These setters would be used if each field had its own state.
        // setFirstName('Peter')
        // setlastName('Quill')
        // setEmail('peterquill12@gmail.com')

        // Replace the current user details with the new object.
        setUser({
            firstName:"Peter",
            lastName:"Quill",
            email:"peterquill12@gmail.com"
        });
    }

    // Return the JSX that React displays on the page.
    return(
        <div>
            <h1>User Details</h1>
            {/* Read each field from the current user state. */}
            <p>FirstName is :-{user.firstName}</p>
            <p>lastName is :-{user.lastName}</p>
            <p>email is :-{user.email}</p>
            {/* The arrow function waits for a click before calling updateUser. */}
            <button onClick={()=>updateUser()}>Update Details</button>
        </div>
    )

}

export default User