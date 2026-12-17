import React from "react"

function HelloWorld (){
    // return React.createElement('h1',null,'Hello World')
    const myElement=<div>
                        <h1>Hello To The World</h1>
                        <h3>Title</h3>
                        <p>Details About The Problem</p>
                    </div> 
    return myElement
}

export default HelloWorld