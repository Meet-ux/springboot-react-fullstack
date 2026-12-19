import { useState } from "react" // Import the hook for storing state

const EventHandling = () => {

    // count is the current number. It starts at 0.
    // setCount updates the number and tells React to render again.
    const [count, setCount] = useState(0)

    function handleClick(){
        // Add 1 to the current count.
        setCount(count + 1);
    }

    function handleReset(){
        // Set the count back to 0. 
        setCount(0)
    }

    // Return what React should display on the page.
    return (
        <div>
            <h1>Event Handling Example</h1>

            {/* Show the current count. */}
            <p>Count: {count}</p>

            {/* Pass the function to onClick so it runs when clicked. */}
            <button onClick={handleClick}>Increment</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    )

}

export default EventHandling