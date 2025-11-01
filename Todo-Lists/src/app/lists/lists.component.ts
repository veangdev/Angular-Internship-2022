import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
@Component({
  selector: 'app-lists',
  templateUrl: './lists.component.html',
})
export class ListsComponent implements OnInit {
  tasks:Array<any> = []
  public lenghOfHistory = 0
  constructor(private API:ApiService) { }

  ngOnInit(): void {
    this.loadTasks()
  }
  // GET DATA TO DISPLAY
  loadTasks(){
    this.API.getAllTasks().subscribe(response =>{
      this.tasks = response
      this.tasks.forEach((elemen) => {
          if(elemen.archive){
            this.lenghOfHistory +=1
          }
      });
    }),
    (error: any)=>{
      console.log("Error Occored : ", error)
    }
  }

}
