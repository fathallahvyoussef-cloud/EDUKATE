import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MyFilterPipe } from 'src/app/pipes/my-filter.pipe';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-table-users',
  templateUrl: './table-users.component.html',
  styleUrls: ['./table-users.component.css']
})
export class TableUsersComponent implements OnInit {

  private myFilter: MyFilterPipe = new MyFilterPipe
  search : any
  users : any = []

  itemsPerPage = 4;
  currentPage = 1;

  constructor( private uServices : UserService , private router : Router ) {  }

  ngOnInit(): void {
    this.getAllUsers()
  }

  getAllUsers(){
    this.uServices.getAllUsers().subscribe((res)=>{
      this.users = res.users
    })
  }

  get paginatedItems() {
    
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = this.currentPage * this.itemsPerPage;

    const filteredItems = this.myFilter.transform(
      this.users, 
      this.search, 
      ['firstName','lastName','adresse']
    );
      return filteredItems.slice(start, end);


  }

  get totalPages() {
    return Math.ceil(this.users.length / this.itemsPerPage);
  }

  get range() {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}

  moveToEdit(role : any,id : any){
    if (role == ' teacher')
    {
      this.router.navigate(['/edit-teacher/'+id])
    }
  }

  deleteCourse(index: any, id : any){

    this.uServices.deleteUser(id).subscribe((res)=>{
      alert(res.message)
    })
    this.users.splice(index,1)
  }

  courseInfo(id : any){

  }

  
}
