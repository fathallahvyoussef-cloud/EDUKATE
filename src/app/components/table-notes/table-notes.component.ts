import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NotesService } from 'src/app/services/notes.service';
import { AjoutNoteComponent } from '../ajout-note/ajout-note.component';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { MyFilterPipe } from 'src/app/pipes/my-filter.pipe';

@Component({
  selector: 'app-table-notes',
  templateUrl: './table-notes.component.html',
  styleUrls: ['./table-notes.component.css']
})
export class TableNotesComponent implements OnInit {

  connectedUser : any
  disabled :boolean = false

  notes : any = []
  constructor( private nService : NotesService,  private modalService : NgbModal, private router : Router ) { }

  private myFilter: MyFilterPipe = new MyFilterPipe
  search : any
  itemsPerPage = 4;
  currentPage = 1;

  ngOnInit(): void {
    
    const token = localStorage.getItem('connectedUser')
        if (!token) {
          this.router.navigate(['/login'])
        }
        else{
          const decoded = jwtDecode(token)
          this.connectedUser = decoded
    
          if(this.connectedUser.role == 'admin'){
            
            this.getAllNotes()   
          }
          else if(this.connectedUser.role == 'parent' ){
            this.disabled = true
            this.getAllNotesByChild(this.connectedUser.id)
          }
          else if(this.connectedUser.role == 'student' ){
            this.disabled =true
            this.getAllNotesByStudent(this.connectedUser.id)
          }
          else{
            // get notes by idTeacher
            this.getAllNotesByTeacher(this.connectedUser.id)
          }
        
        }
  }

  getAllNotes(){

    this.nService.getAllNotes().subscribe((res)=>{
      this.notes = res.notes
    })
  }

  getAllNotesByStudent(id : any){
    this.nService.getAllNotesByStudent(id).subscribe((res)=>{
      this.notes = res.notes
    })
  }

  getAllNotesByChild(id : any){
    this.nService.getAllNotesByChild(id).subscribe((res)=>{
      this.notes = res.notes
    })
  }


  getAllNotesByTeacher(id:any){
    this.nService.getAllNotesByTeacher(id).subscribe((res)=>{
      this.notes = res.notes
      console.log(res.notes)
    })

  }

  get paginatedItems() {

    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = this.currentPage * this.itemsPerPage;

    const filteredItems = this.myFilter.transform(
      this.notes, 
      this.search, 
      ['note','idCourse.name','idStudent.lastName','idStudent.firstName']
    );
      return filteredItems.slice(start, end);

  }

  get totalPages() {
    return Math.ceil(this.notes.length / this.itemsPerPage);
  }

  get range() {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}

  openModal(id:any){
    this.nService.getNoteById(id).subscribe((res)=>{
      const modalRef = this.modalService.open(AjoutNoteComponent, { size: 'lg' });
        modalRef.componentInstance.data = res.note
        modalRef.componentInstance.title = 'Edit'


    })     
  
  }

  deleteNote( index : any,id:any){
    this.nService.deleteNote(id).subscribe((res)=>{
      alert(res.message)
    })

    this.notes.splice(index,1)
  }

  NoteInfo(id:any){

      this.nService.getNoteById(id).subscribe((res)=>{
      const modalRef = this.modalService.open(AjoutNoteComponent, { size: 'lg' });
        modalRef.componentInstance.data = res.note
        modalRef.componentInstance.title = 'View'


    })
  }

  add(){
    
    this.router.navigate(['add-note'])
  }

}
