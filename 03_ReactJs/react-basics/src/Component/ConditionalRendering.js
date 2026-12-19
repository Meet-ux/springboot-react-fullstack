import { useState } from "react"

const ConditionRendering = () => {

    // Start with false: the user is not logged in.
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    // Choose which message to display based on the login status.
    let message;
    if (isLoggedIn) {
        message = <p>Welcome, User</p>
    } else {
        message = <p>Please Login!</p>
    }

    function handleLogin() {
        // Update the state to true. React will render the component again.
        setIsLoggedIn(true)
    }

    return (
        <div>
            {/* Display the message selected above. */}

            {/* {isLoggedIn ? <p>Welcome, User</p> : <p>Please Login!</p>} */}
            
            {message}

            <br />

            {/* Run handleLogin when the user clicks Login. */}
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}

export default ConditionRendering