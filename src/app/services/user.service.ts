import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor( private httpClient : HttpClient  ) { }

  userUrl = "http://localhost:3000/users"

  addUser(data : any , image : any ){
    
    const formData = new FormData
    formData.append('firstName',data.firstName)
    formData.append('lastName',data.lastName)
    formData.append('email',data.email)
    formData.append('phone',data.phone)
    formData.append('phoneChild',data.phoneChild)
    formData.append('password',data.password)
    formData.append('adresse',data.adresse)
    formData.append('speciality',data.speciality)
    formData.append('status',data.status)
    formData.append('role',data.role)
    

    formData.append('image',image)

    return this.httpClient.post<{message : any}>(this.userUrl+'/inscri', formData)
  }

  login(data : any){
    return this.httpClient.post<{message : any, token : any, role : any}>(this.userUrl+'/login', data)
  }

  getAllUsers(){
    return this.httpClient.get<{users : any}>(this.userUrl)
  }

  getAllStudents(){
    return this.httpClient.get<{users : any}>(this.userUrl+'/students')
  }

  getInvalidTeachers(){
    return this.httpClient.get<{users : any}>(this.userUrl+'/teachers')
  }

  validateTeacher( id : any){
    return this.httpClient.put<{message : any}>(this.userUrl+'/validate/'+id,null)
  }

  deleteUser(id:any){
    return this.httpClient.delete<{message : any}>(this.userUrl+'/'+id)
  }
  

}
