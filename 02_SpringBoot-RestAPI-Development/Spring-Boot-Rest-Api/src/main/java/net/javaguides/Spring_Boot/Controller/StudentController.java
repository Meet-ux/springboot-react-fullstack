package net.javaguides.Spring_Boot.Controller;

import net.javaguides.Spring_Boot.bean.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("students")
public class StudentController {

    //http://localhost:8080/student
    @GetMapping("student")
    public ResponseEntity<Student> getStudent(){
            Student student = new Student(
                1,
                "Tony",
                "Stark"
            );
//            return new ResponseEntity<>(student ,HttpStatus.OK);
        return ResponseEntity.ok().header("custom-header","ramesh").body(student);
    }
    //http://localhost:8080/students
    @GetMapping
    public ResponseEntity<List<Student>> getStudents(){
        List<Student> students = new ArrayList<>();
        students.add(new Student(1,"Steve" ,"Rogers"));
        students.add(new Student(2,"Clint" ,"Barton"));
        students.add(new Student(3,"Natasha" ,"Romanoff"));
        students.add(new Student(4,"Thor" ,"Odinson"));
        return ResponseEntity.ok(students);
    };

    //{id} - URI template variable
    //http://localhost:8080/students/1/Tony/Stark
    @GetMapping("{id}/{first-name}/{last-name}")
    public  ResponseEntity<Student> StudentPathVariable(
            @PathVariable("id") int StudentId,
            @PathVariable("first-name") String  firstName,
            @PathVariable("last-name") String  lastName
    ){
        Student student = new Student(StudentId , firstName , lastName);
        return ResponseEntity.ok(student);
    }

    //Spring Boot RestAPI With RequestParameter
    //https://localhost:8080/student/query?id=1&firstName=Steve&lastName=Rogers
    @GetMapping("query")
    public  ResponseEntity<Student> studentRequestVariable(
            @RequestParam int id,
            @RequestParam String firstName,
            @RequestParam String lastName
    ){
        Student student = new Student(id,firstName ,lastName);
        return ResponseEntity.ok(student);
    }

    //Spring Boot REST API that handles HTTP POST Request
    //@PostMapping and @RequestBody

    @PostMapping("create")
//@ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<Student> createStudent(@RequestBody Student student){
        System.out.println(student.getId());
        System.out.println(student.getFirstName());
        System.out.println(student.getLastName());
        return new ResponseEntity<>(student,HttpStatus.CREATED);
    }

    //Spring Boot REST API that handles PUT Request - updating exisisting resource
    @PutMapping("update/{id}")
    public ResponseEntity<Student>  updateStudent(@RequestBody Student student , @PathVariable("id") int studentId){
        System.out.println(student.getFirstName());
        System.out.println(student.getLastName());
        return ResponseEntity.ok(student);
    }

    //Spring Boot REST API that handles HTTP Delelte Request - Deleting the exisitng Resource
    @DeleteMapping("{id}/delete")
    public ResponseEntity<String> deleteStudent(@PathVariable("id") int studentId){
        System.out.println(studentId);
        return ResponseEntity.ok("Student Deleted Successfully");
    }
}
