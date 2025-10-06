import { Component, Directive, EventEmitter, Input, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
import { CoursesService } from 'src/app/services/courses.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AjoutCoursComponent } from '../ajout-cours/ajout-cours.component'; // your modal component
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { MyFilterPipe } from 'src/app/pipes/my-filter.pipe';
import { AjoutNoteComponent } from '../ajout-note/ajout-note.component';
import { NotesService } from 'src/app/services/notes.service';




@Component({
  selector: 'app-table-courses',
  templateUrl: './table-courses.component.html',
  styleUrls: ['./table-courses.component.css']
})
export class TableCoursesComponent implements OnInit {

  private myFilter: MyFilterPipe = new MyFilterPipe;
  disabled : boolean = false
  notes : any
  search : any
  connectedUser : any
  cours : any = {}
  courses : any = []
  
  itemsPerPage = 4;
  currentPage = 1;
	

  
  constructor(private nServices : NotesService , private cServices : CoursesService, private modalService : NgbModal, private router : Router ) { }

  ngOnInit(): void {

    const token = localStorage.getItem('connectedUser')
    if (!token) {
      this.router.navigate(['/login'])
    }
    else{
      const decoded = jwtDecode(token)
      this.connectedUser = decoded

      if(this.connectedUser.role == 'admin'){
        
        this.getAllCourses()   
        
      }
      else if(this.connectedUser.role == 'student'){
        this.disabled = true
        this.getAllCoursesByStudent(this.connectedUser.id)
      }
      else{
        // get courses by idTeacher
        this.getAllCoursesByTeacher(this.connectedUser.id)
      } 

    }
  
  }


  getAllCourses(){
    this.cServices.getAllCourses().subscribe((res)=>{
      this.courses = res.courses

    })   
  }

  getAllCoursesByStudent( id : any ){
    this.cServices.getAllCoursesByStudent(id).subscribe((res)=>{
      this.courses = res.courses
    })
  }

  getAllCoursesByTeacher(id : any){

    this.cServices.getAllCoursesByTeacher(id).subscribe((res)=>{

      this.courses = res.courses
    })
  }

  get paginatedItems() {
    
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = this.currentPage * this.itemsPerPage;
    
    const filteredItems = this.myFilter.transform(
      this.courses, 
      this.search, 
      ['name','period','idTeacher.firstName','idTeacher.lastName']
    );
      return filteredItems.slice(start, end);

      
    
  }

  get totalPages() {
    return Math.ceil(this.courses.length / this.itemsPerPage);
  }

  get range() {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}

  

  deleteCourse(index : any , id : any){
    this.cServices.deleteCourse(id).subscribe((res)=>{
      alert(res.message)
    })
    this.courses.splice(index , 1)

  }

  courseInfo(id : any){
    this.cServices.getCoursById(id).subscribe((res)=>{
    
      const modalRef = this.modalService.open(AjoutCoursComponent, { size: 'lg' });
      modalRef.componentInstance.data = res.cours
      modalRef.componentInstance.title =  'View'
  
      
     })
  
  }

  viewNote(id : any){
    
    this.nServices.getAllNotesByStudent2(this.connectedUser.id).subscribe((res)=>{
    
      this.notes = res.notes
      const filteredItem : any = []
      
      for (let i = 0; i < this.notes.length; i++) {
        
        if(this.notes[i].idCourse == id){
          
          filteredItem.push(this.notes[i])
          break;
        }
        
      }
      
      
      if(filteredItem.length > 0){
      const modalRef = this.modalService.open(AjoutNoteComponent, { size: 'lg' });
      modalRef.componentInstance.data = filteredItem[0]
      modalRef.componentInstance.title =  'View'

      }
      
  
      
     })
  
  }

  


  openModal(itemId: any) {
    
    this.cServices.getCoursById(itemId).subscribe((res)=>{
    
    const modalRef = this.modalService.open(AjoutCoursComponent, { size: 'lg' });
    modalRef.componentInstance.data = res.cours
    modalRef.componentInstance.title =  'Edit'

    
   })

   
  }

  add(){
    this.router.navigate(['add-course'])
  }



}
