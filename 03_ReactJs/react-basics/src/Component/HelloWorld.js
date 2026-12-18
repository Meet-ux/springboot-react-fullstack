import React from "react"

function HelloWorld (){
    // return React.createElement('h1',null,'Hello World')

    function handleClick(){
        alert("Button Clicked")
    }
    const name = "Tony";
    const age  = 40+11;
    return(
        <div>
            <h1 className="title">Heading 1 This is My Title</h1>
            <h3>Heading 3</h3>
            <h5>Heading 5</h5>
            <p>This is the Paragraph</p>
            <p> My name is {name}</p>
            <p> My age is {age}</p>
            <button onClick={handleClick}>Button to Click</button>
        </div>
    )
    
}

export default HelloWorld