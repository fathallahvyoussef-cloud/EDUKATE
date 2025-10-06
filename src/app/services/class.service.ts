import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClassService {

  constructor( private httpClient : HttpClient ) { }


  classUrl = "http://localhost:3000/classes"

  addClass( data : any){
    return this.httpClient.post<{message : any}>(this.classUrl+'/add', data)

  }

  getAllClasses(){
    return this.httpClient.get<{classes : any}>(this.classUrl)
  }

  deleteClass(id:any){
    return this.httpClient.delete<{message : any}>(this.classUrl+'/'+id)
  }

  getClassById(id:any){
    return this.httpClient.get<{ class : any }>(this.classUrl+'/'+id)
  }

  updateClass(data : any){
    return this.httpClient.put<{ message : any }>(this.classUrl, data)
  }
}
