import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { CoursesService } from 'src/app/services/courses.service';
import { NotesService } from 'src/app/services/notes.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-ajout-note',
  templateUrl: './ajout-note.component.html',
  styleUrls: ['./ajout-note.component.css']
})
export class AjoutNoteComponent implements OnInit {

  constructor(private uServices: UserService, private router: Router, private formBuilder: FormBuilder, private cServices: CoursesService, private nService: NotesService) { }
  @Input() data!: any
  @Input() title!: String

  readOnly : boolean = false
  courses: any = []
  students: any = []
  myGroup !: FormGroup
  connectedUser: any

  ngOnInit(): void {

    const token = localStorage.getItem('connectedUser')

    if (!token) {
      this.router.navigate(['/login'])
    }
    else {

      const decoded = jwtDecode(token)
      this.connectedUser = decoded
      if (!this.title) {
        this.title = 'Add'
        this.data = { note: '', evaluation: '', idCourse: '', idStudent: '' }
      }
      else if(this.title == 'View'){
        this.readOnly = true
      }

      this.getAllCourses(this.connectedUser.id)
      this.getAllStudents()


      this.myGroup = this.formBuilder.group({

        note: [this.data.note, Validators.required],
        evaluation: [this.data.evaluation, Validators.required],
        idCourse: [this.data.idCourse, Validators.required],
        idStudent: [this.data.idStudent, Validators.required]

      })
    }

  }

  getAllCourses(id:any) {
    if(this.connectedUser.role == 'admin'){
      this.cServices.getAllCourses().subscribe((res) => {
        this.courses = res.courses
      })
    }
    else if( this.connectedUser.role == 'teacher' ){
      this.cServices.getAllCoursesByTeacher(id).subscribe((res) => {
        this.courses = res.courses
      })
    }
    else {
      this.cServices.getAllCourses().subscribe((res) => {
        this.courses = res.courses
      })
    }

    

    
  }

  getAllStudents() {
    this.uServices.getAllStudents().subscribe((res) => {
      this.students = res.users
    })
  }

  addEditNote() {
    if (this.myGroup.invalid) {
      alert('note is invalid')
    }
    else {

      //ADD
      if (this.title == 'Add') {

        this.nService.addNote(this.myGroup.value).subscribe((res) => {
          alert(res.message)
        })
        this.router.navigate(['add-note'])
      }
      else{
        //Edit
        this.data.note = this.myGroup.value.note
        this.data.evaluation = this.myGroup.value.evaluation
        this.data.idCourse = this.myGroup.value.idCourse
        this.data.idStudent = this.myGroup.value.idStudent

        this.nService.updateNote(this.data).subscribe((res)=>{
          alert(res.message)
        })

      }



    }
  }


}
