//const Student=(firstName,lastName,email)=>{   

const Student=(props)=>{   
    
    const {firstName,lastName,email} = props

    return(
        <div>
            <h1>Heading</h1>
            <p>Student First Name :- {firstName}</p>
            <p>Student Last Name :- {lastName}</p>
            <p>Student Email ID :- {email}</p>           

            {/* <p>The techStack is {props.techStack}</p> */}

            
        </div>
    )
}
export default Student