import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent implements OnInit {

    image : any
    showError : boolean = true
    SignupForm !: FormGroup
    constructor(private formBuilder: FormBuilder, private uServices : UserService) { }
  
  
    ngOnInit(): void {
      
      this.SignupForm = this.formBuilder.group({
        firstName: ['', [Validators.pattern(/^[A-Za-z]+$/), Validators.required, Validators.minLength(3)]],
        lastName: ['', [Validators.pattern(/^[A-Za-z]+$/), Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.email, Validators.required]],
        phone: ['', [Validators.required, Validators.pattern(/^(\+\d{1,2}\s?)?1?\-?\.?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/)]],
        phoneChild: ['', [Validators.required, Validators.pattern(/^(\+\d{1,2}\s?)?1?\-?\.?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/)]],
        password: ['',Validators.required],
        adresse: ['', [Validators.pattern(/^\s*\S+(?:\s+\S+){2}/), Validators.required]],
        status : ['valid'],
        role : ['parent']
  
      })
  
      
    }
  
    addUser() {
      
      if (this.SignupForm.status == 'INVALID') {
        alert('please check invalid form')
      }
      else{
        console.log(this.SignupForm.value)
        this.uServices.addUser(this.SignupForm.value, this.image).subscribe((res)=>{
          alert(res.message)
        })
      }
    }
  
    onImageSelected(event: any) {
      const file = event.target.files[0]
      this.image = file
      this.showError = false
      
    }
  

}
