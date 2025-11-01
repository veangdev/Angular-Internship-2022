import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ApiService } from '../api.service';
@Component({
  selector: 'app-task-infos',
  templateUrl: './task-infos.component.html',
})
export class TaskInfosComponent implements OnInit {
  @Output() sortTasks = new EventEmitter<{ isSorted:boolean }>()
  public tasks:Array<any> = [];
  public lenghOfTask = 0;
  constructor(private service: ApiService) { };
  public isTaskSorted = false;
  ngOnInit(): void {
    this.loadTasks()
  }
//  GET ALL DATA
  loadTasks(){
    this.service.getAllTasks().subscribe(response =>{
      this.tasks = response
      this.tasks.forEach((elemen) => {
        if(!elemen.archive){
          this.lenghOfTask +=1
        }
    });
    }),
    (error: any)=>{
      console.log("Error Occored : ", error)
    }
  }
// SORT DATA AS ORDER TASK NEEDEDD
  sorted(){
    console.log('good sorted')
    this.isTaskSorted = !this.isTaskSorted
    this.sortTasks.emit({isSorted: this.isTaskSorted})
  }
}
