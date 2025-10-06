import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";
import { CoursesService } from 'src/app/services/courses.service';


@Component({
  selector: 'app-ajout-cours',
  templateUrl: './ajout-cours.component.html',
  styleUrls: ['./ajout-cours.component.css']
})
export class AjoutCoursComponent implements OnInit {
  @Input() title !: String;
  @Input() data !: any

  constructor(private router: Router, private formBuilder: FormBuilder, private cServices: CoursesService) { }
  readOnly : boolean = false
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
      //title 
      if (!this.title) {
        this.title = 'Add'
        this.data = { idTeacher : this.connectedUser.id , name: '', description: '' }
      }
      else if(this.title == 'View'){
        this.readOnly = true
      }
      

      this.myGroup = this.formBuilder.group({
        idTeacher: [this.data.idTeacher],
        name: [this.data.name, Validators.required],
        description: [this.data.description],
        duration: [this.data.duration, Validators.required],
        period: [this.data.period]
      })
    }
  }

  addEditCourse() {
    if (this.myGroup.invalid) {
      alert('course invalid')
    }

    else {
      // ADD
      if (this.title == 'Add') {
        
        this.cServices.addCourse(this.myGroup.value).subscribe((res) => {
          alert(res.message)
          
        })
        this.router.navigate(['add-course'])

        
      }
      // EDIT
      else{

        this.data.name = this.myGroup.value.name
        this.data.description = this.myGroup.value.description
        this.data.duration = this.myGroup.value.duration
        this.data.period = this.myGroup.value.period
        
        this.cServices.editCourse(this.data).subscribe((res)=>{
          alert(res.message)
        })
      }
    
    }
  }
}



    

    




