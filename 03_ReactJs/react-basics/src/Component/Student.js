const Student=(props)=>{    
    return(
        <div>
            <h1>Heading</h1>
            {/* <p>Student First Name {props.student.firstName}</p>
            <p>Student Last Name :- {props.student.lastName}</p>
            <p>Student Email ID :- {props.student.studentEmail}</p>            */}

            <p>The techStack is {props.techStack}</p>
        </div>
    )
}
export default Student