import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-validation',
  templateUrl: './validation.component.html',
  styleUrls: ['./validation.component.css']
})
export class ValidationComponent implements OnInit {


  users : any = []
  constructor( private uService : UserService, private router : Router ) { }

  ngOnInit(): void {

    this.getInvalidatedTeachers()
  }

  getInvalidatedTeachers(){
    this.uService.getInvalidTeachers().subscribe((res)=>{
      this.users = res.users
    })
  }

  validate(index : Number,id : any){
    
    this.uService.validateTeacher(id).subscribe((res)=>{
      alert(res.message)
    })
   this.users.splice(index , 1)

  }

  delete(index : any, id : any){
    this.uService.deleteUser(id).subscribe((res)=>{
      alert(res.message)
    })
    this.users.splice(index,1)
  }


}
