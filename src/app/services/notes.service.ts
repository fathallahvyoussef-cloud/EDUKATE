import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  noteUrl = "http://localhost:3000/notes"


  constructor( private httpClient : HttpClient  ) { }

  addNote( data : any){
    return this.httpClient.post<{message : any}>(this.noteUrl, data)

  }

  getAllNotes(){
    return this.httpClient.get<{notes : any}>(this.noteUrl)
  }

  getAllNotesByTeacher(id:any){
    
    return this.httpClient.get<{notes : any}>(this.noteUrl+'/byTeacher/'+id)
  }

  

  deleteNote(id:any){
    return this.httpClient.delete<{message : any}>(this.noteUrl+'/'+id)
  }

  getNoteById( id : any){
    return this.httpClient.get<{ note : any}>(this.noteUrl+'/'+id)
  }

  getAllNotesByChild(id : any){
    return this.httpClient.get<{ notes : any}>(this.noteUrl+'/byChild/'+id)
  }

  getAllNotesByStudent(id:any){
    return this.httpClient.get<{ notes : any }>(this.noteUrl+'/byStudent/'+id)
  }
  getAllNotesByStudent2(id:any){
    return this.httpClient.get<{ notes : any }>(this.noteUrl+'/byStudent2/'+id)
  }

  updateNote( data: any){
    return this.httpClient.put<{message : any}>(this.noteUrl,data)
  }
}
