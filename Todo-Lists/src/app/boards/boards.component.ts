import { Component, EventEmitter, OnInit } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-boards',
  templateUrl: './boards.component.html'
})
export class BoardsComponent implements OnInit {
  public tast_id: any;
  public isDialog =  false;
  public task_emit_id: any;
  constructor(private _api:ApiService) { }
  public tasks : Array<any> = []
  public sort_tasks: Array<any> = []
  public sub_title = ''
  public due_time = ''
  public isAdd = false;
  public isCard_id = null
  public taskeBeforeUpdated: object | undefined
  public dataSorted = false
  public isUpdated = false
  public task_id  = null
  boarderActivitie = false;
  ngOnInit(): void {
    this.loadTasks()
  }

  // GET TASK FOR SERVICE
  loadTasks(){
    this._api.getAllTasks().subscribe(response =>{
      this.tasks = response

      this.dataSortedTasks(this.tasks)
    }),
    (error: any)=>{
      console.log("Error Occored : ", error)
    }
  }
  // REMOVE TASK
  removeTask(id:any){
    this._api.deleteTask(id)
    .subscribe({
      next:(res) =>{
        console.log('Task deleted successfull', res)
        window.location.reload()
      },
      error:(err)=>{
        console.log('Error while deleting the product')
        console.log(err)
      }
    })
  }

  // OPEN ACTIVITIES OF TASK
  onOpen(id: any){
    this.task_id = id
    this.boarderActivitie = !this.boarderActivitie
  }

  // ADD CARD OF SUBTASK
  addSubTask(id: any){
    var [h,m]: any= this.due_time.split(":");
    let myObject = {title: this.sub_title, timeRounder:h >= 12 ? 'PM' : 'AM', timeDialy: (12-(h%12))+":" + m, status: {todo:true, progress:false, done: false},taskId: id}
    this._api.addTaskCard(myObject)
    .subscribe({
      next:(res) =>{
        console.log('Task deleted successfull', res)
        this.loadTasks()
      },
      error:(err)=>{
        console.log('Error while deleting the product')
        console.log(err)
      }
    })
    this.isAdd = false
    this.sub_title = ''
    this.due_time = ''
  }
  // OPEND DIALOG FORM CREATE TASK
  handleClick(){
    this.isDialog = !this.isDialog
  }

  // OPEN CARD TO CREATE CARD TASK
  openAddSubTask(id:any){
    this.isCard_id = id
    this.isAdd = !this.isAdd
  }

  // ARCHIVE FILE
  archiveTask(id: any){
    this.tasks.forEach(task =>{
      if(task.id == id){
        task.archive = true
        this._api.updataTask(task,id).subscribe({
          next:(res) =>{
            console.log('Task updated successfull', res)
            this.loadTasks()
          },
          error:(err)=>{
            console.log('Error while updating the product')
            console.log(err)
          }
        })
      }
    })
    this.boarderActivitie = false
  }

  // UPDATE TASKS
  updateTask(id: any){
    this.task_emit_id = id
    this.tasks.forEach(task=>{
      if(task.id == id){
        this.taskeBeforeUpdated = task
        console.log(this.taskeBeforeUpdated)
      }
    })
    this.boarderActivitie = false
    this.isDialog = !this.isDialog
    this.isUpdated = true
  }

  // GET DATA FROM CHILD
  sortTasks(e: { isSorted:boolean }){
    this.dataSorted = e.isSorted
  }
  // SORT DATA AS NEEDED
  dataSortedTasks(data: any){
    let i = 0
    data.forEach((item: { priority: string; })=>{
      if(i==0){
        this.sort_tasks.push(item)
      }
      i++
    })
    data.forEach((item: { priority: string; })=>{
      if(item.priority == "3px solid red"){
          this.sort_tasks.push(item)
      }
    })
    data.forEach((item: { priority: string; })=>{
      if(item.priority == "3px solid orange"){
          this.sort_tasks.push(item)
      }
    })
    data.forEach((item: { priority: string; })=>{
      if(item.priority == "3px solid blue"){
          this.sort_tasks.push(item)
      }
    })
    data.forEach((item: { priority: string; })=>{
      if(item.priority == "3px solid gray"){
          this.sort_tasks.push(item)
      }
    })
  }


}
