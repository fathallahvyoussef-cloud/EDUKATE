import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private uServices: UserService , private router : Router) { }
  user: any = {}
  ngOnInit(): void {
    
  }

  login() {

    this.uServices.login(this.user).subscribe((res) => {

      if(res.message == "2"){
        
        localStorage.setItem('connectedUser',res.token)
        if(res.role == 'admin'){
          this.router.navigate(['dashboardAdmin'])
        }
        else if(res.role == 'teacher'){
          this.router.navigate(['dashboardTeacher'])
        }
        else if(res.role == 'student'){
          this.router.navigate(['dashboardStudent'])
        }
        else if(res.role == 'parent'){
          this.router.navigate([''])
        }
        
      }
      else if(res.message == "-1"){
        alert('invalid user, activation request still pending')
      }
      else{
        alert('invalid Number or password ')
      }
    })
  }

}
