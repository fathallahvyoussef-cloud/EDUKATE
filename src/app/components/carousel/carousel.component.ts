import { AfterViewInit, Component, OnInit } from '@angular/core'; 
import { CoursesService } from 'src/app/services/courses.service';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent implements OnInit {
  
  courses : any
  
  customOptions = {
    loop: true,
    margin: 10,
    nav: true,
    responsive: {
      0: {
        items: 1
      },
      600: {
        items: 3
      },
      1000: {
        items: 5
      }
    }
  };
  constructor( private cServices : CoursesService ) { }

  ngOnInit(): void {
this.getAllCourses
 
    
  }

  getAllCourses(){
    this.cServices.getAllCourses().subscribe((res)=>{
      this.courses = res.courses
      console.log(this.courses)
      
    })
  }
  

    

    
  }

     
  

  
  
  

  

