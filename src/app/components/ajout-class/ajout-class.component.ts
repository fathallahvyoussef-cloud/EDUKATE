import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { jwtDecode } from 'jwt-decode';
import { ClassService } from 'src/app/services/class.service';
import { CoursesService } from 'src/app/services/courses.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-ajout-class',
  templateUrl: './ajout-class.component.html',
  styleUrls: ['./ajout-class.component.css']
})
export class AjoutClassComponent implements OnInit {
  @Input() data !: any
  @Input() title !: String

  connectedUser: any
  

  myGroup !: FormGroup
  readOnly : boolean = false
  courses: any = []
  students: any = []
  constructor(private courService: CoursesService, private cService: ClassService, private router: Router, private formBuilder: FormBuilder, private uServices: UserService) { }

  ngOnInit(): void {
    
     const token = localStorage.getItem('connectedUser')

    if (!token) {
      this.router.navigate(['/login'])
    }
    else {
      const decoded = jwtDecode(token)
      this.connectedUser = decoded

      if(!this.title){
        this.title = 'Add'
        this.data = { name : '', idCourse : '', students : '' }
      }
      else if(this.title == 'View'){
        this.readOnly = true
      }


      this.getAllStudents()
      this.getAllCourses()

      

      this.myGroup = this.formBuilder.group({

        name: [this.data.name, Validators.required],
        students : [this.data.idStudent, Validators.required],
        idCourse: [this.data.idCourse, Validators.required]
      })
    }
  }

  getAllStudents() {
    this.uServices.getAllStudents().subscribe((res) => {
      
      this.students = res.users
    })
  }

  getAllCourses() {
    this.courService.getAllCourses().subscribe((res) => {
      this.courses = res.courses
    })
  }


  addEditClass() {

    if (this.myGroup.invalid) {
      alert('invalid form')
    }
    else {
      if(this.title == 'Add'){

        this.cService.addClass(this.myGroup.value).subscribe((res => {
          alert(res.message)
        }))
          this.router.navigate(['/add-class'])
      }
      else{
        // EDIT

        this.data.name = this.myGroup.value.name
        this.data.idStudent = this.myGroup.value.students
        this.data.idCourse = this.myGroup.value.idCourse 

        this.cService.updateClass(this.data).subscribe((res)=>{
          alert(res.message)
        })

        
        
      }

        
    }
  }

}
