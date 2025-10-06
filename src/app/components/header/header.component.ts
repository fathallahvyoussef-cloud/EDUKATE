import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  image : any
  connectedUser: any = {}
  admin : any= {}


  constructor( private uServices : UserService, private router : Router ) { }

  ngOnInit(): void {
    
    
    this.admin = { firstName : 'admin', lastName : 'admin', email : 'admin1@gmail.com', phone : '+21658580011', password : 'admin', adresse : 'street 123', status : 'valid', role : 'admin'  }
    this.addAdmin()
    this.isLogged()
    
    

  }

  isLogged() : String {

    const token = localStorage.getItem('connectedUser')

    if (token) {

      const decoded = jwtDecode(token)
      this.connectedUser = decoded

      return this.connectedUser.role
    }
    else {
      return '0'
    }
    
  }

  

  addAdmin(){
    this.image = { lastModified: '1619606642000', lastModifiedDate: 'Wed Apr 28 2021 12:44:02 GMT+0200 (heure d’été d’Europe centrale)' , name: "team-1.jpg", size: 17690, type: "image/jpeg"}
    
    this.uServices.addUser(this.admin, this.image).subscribe((res)=>{
      console.log(res.message)
    })
  }

  logOut(){
    localStorage.removeItem('connectedUser') 

    this.router.navigate(['login'])
  }

}
