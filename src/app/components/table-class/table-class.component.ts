import { Component, OnInit } from '@angular/core';
import { ClassService } from 'src/app/services/class.service';

import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { AjoutClassComponent } from '../ajout-class/ajout-class.component';
import { StudentComponent } from '../student/student.component';
import { ViewStudentComponent } from '../view-student/view-student.component';
import { MyFilterPipe } from 'src/app/pipes/my-filter.pipe';



@Component({
  selector: 'app-table-class',
  templateUrl: './table-class.component.html',
  styleUrls: ['./table-class.component.css']
})
export class TableClassComponent implements OnInit {

  private myFilter: MyFilterPipe = new MyFilterPipe
  search : any
  classes : any = []
  itemsPerPage = 4;
  currentPage = 1;

  constructor( private cService : ClassService, private modalService : NgbModal, private router : Router ) { }

  ngOnInit(): void {
    this.getAllClasses()
    this.classes = this.paginatedItems

  }

  getAllClasses(){
    this.cService.getAllClasses().subscribe((res)=>{
      console.log(res.classes)
      this.classes = res.classes
    })
  }

  get totalPages() {
    return Math.ceil(this.classes.length / this.itemsPerPage);
  }

  get range() {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}

  get paginatedItems() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = this.currentPage * this.itemsPerPage;

    const filteredItems = this.myFilter.transform(
      this.classes, 
      this.search, 
      ['name','idCourse.name']
    );
      return filteredItems.slice(start, end);

    
    

  }

  openModal(itemId: number) {

    //GET CLASS BY ID
    this.cService.getClassById(itemId).subscribe((res)=>{

      const modalRef = this.modalService.open(AjoutClassComponent, { size: 'lg' });
      modalRef.componentInstance.data = res.class 
      modalRef.componentInstance.title = 'Edit'
    })

    }

  deleteCourse(index : any,id : any){
    this.cService.deleteClass(id).subscribe((res)=>{
      alert(res.message)
    })

    this.classes.splice(index , 1)
  }

  courseInfo(id : any){
    //GET CLASS BY ID
    this.cService.getClassById(id).subscribe((res)=>{

      const modalRef = this.modalService.open(AjoutClassComponent, { size: 'lg' });
      modalRef.componentInstance.data = res.class 
      modalRef.componentInstance.title = 'View'
    })

  }

  showStudent(id:any){
    this.cService.getClassById(id).subscribe((res)=>{

      const modalRef = this.modalService.open(ViewStudentComponent, { size: 'lg' });
      modalRef.componentInstance.data = res.class
      
    })
  }

  add(){
    this.router.navigate(['add-class'])
  }




}
