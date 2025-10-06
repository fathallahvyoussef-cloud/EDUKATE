import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-view-student',
  templateUrl: './view-student.component.html',
  styleUrls: ['./view-student.component.css']
})
export class ViewStudentComponent implements OnInit {
  @Input() data !: any

  image : any
  students : any = []
  filteredItems : any = []
  SignupForm !: FormGroup
  constructor( private uServices : UserService  ) { }
  
  ngOnInit(): void {

    this.getAllStudent() 
    
    
  }

  getAllStudent(){
    this.uServices.getAllStudents().subscribe((res)=>{
      this.students = res.users

      
      for (let i = 0; i < this.students.length; i++) {

        for (let j = 0; j < this.data.idStudent.length; j++) {
          if (this.students[i]._id == this.data.idStudent[j]) {
            this.filteredItems.push(this.students[i])
            
            
          }
          
        }
        
        
       }
       

      
    })

  }
 

}
