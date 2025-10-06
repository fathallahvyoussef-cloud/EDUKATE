import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-edit-teacher',
  templateUrl: './edit-teacher.component.html',
  styleUrls: ['./edit-teacher.component.css']
})
export class EditTeacherComponent implements OnInit {


  SignupForm !: FormGroup
  image : any
  showError : any
  constructor(private formBuilder: FormBuilder, private uServices: UserService) { }

  ngOnInit(): void {
    
    this.SignupForm = this.formBuilder.group({
          firstName: ['', [Validators.pattern(/^[A-Za-z]+$/), Validators.required, Validators.minLength(3)]],
          lastName: ['', [Validators.pattern(/^[A-Za-z]+$/), Validators.required, Validators.minLength(3)]],
          email: ['', [Validators.email, Validators.required]],
          phone: ['', [Validators.required, Validators.pattern(/^(\+\d{1,2}\s?)?1?\-?\.?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/)]],
          password: ['', Validators.required],
          adresse: ['', [Validators.pattern(/^\s*\S+(?:\s+\S+){2}/), Validators.required]],
          speciality: ['', [Validators.pattern(/^[a-zA-Z\s]*$/), Validators.required]],
          status: ['invalid'],
          role: ['teacher']
  })

}

onImageSelected(event: any) {
  const file = event.target.files[0]
  this.image = file
  this.showError = false

}


}
