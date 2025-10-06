import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  courseUrl = "http://localhost:3000/courses"

  constructor( private httpClient : HttpClient ) { }

  addCourse( data : any){
    return this.httpClient.post<{message : any}>(this.courseUrl+'/add', data)
  }

  getAllCourses(){
    return this.httpClient.get<{courses : any}>(this.courseUrl)
  }

  getAllCoursesByStudent(id :any){
    return this.httpClient.get<{ courses : any }>(this.courseUrl+'/byStudent/'+id)
  }

  getAllCoursesByTeacher( id:any){
    return this.httpClient.get<{ courses : any}>(this.courseUrl+'/'+id)
  }

  getCoursById(id : any){
    return this.httpClient.get<{cours : any}>(this.courseUrl+'/course/'+id)
  }

  deleteCourse(id : any){
    return this.httpClient.delete<{message : any}>(this.courseUrl+'/'+id)
  }

  editCourse(data : any){
    return this.httpClient.put<{message : any}>(this.courseUrl+'/'+data._id,data)
  }
  
  
}
