import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  constructor() { }
  count : any = 0
  private intervalId: any;

  ngOnInit(): void {
    this.startCounting()
  }

  


  startCounting(): void {
    this.intervalId = setInterval(() => {
      this.count++;
      if(this.count == 100){
        clearInterval(this.intervalId);
      }
    }, 50); // Increment the count every second
  }
}
