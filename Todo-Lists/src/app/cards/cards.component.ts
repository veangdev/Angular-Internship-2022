import { Component, OnInit, Input } from '@angular/core';
import { ApiService } from '../api.service';
@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
})
export class CardsComponent implements OnInit {
  @Input() index = 0;
  @Input() cards:any
  public sub_tasks : Array<any> = []
  public updateStatus  = false
  public status_id = null
  constructor(private API: ApiService) { }

  ngOnInit(): void {
    this.loadCard()
  }
  
  loadCard(){
    this.API.getCard().subscribe(response =>{
      this.sub_tasks = response
    }),
    (error: any)=>{
      console.log("Error Occored : ", error)
    }
}

updateCardStatus(id: any, status:String){
    this.sub_tasks.forEach(task =>{
      if(task.id == id){
        if(status == 'todo'){
          task.status.todo = true
          task.status.progress = false
          task.status.done = false
        }
        if(status == 'progress'){
          task.status.todo = false
          task.status.done = false
          task.status.progress = true
        }
        if(status == 'done'){
          task.status.todo = false
          task.status.progress = false
          task.status.done = true
        }
        this.API.updataCard(task, id).subscribe({
          next:(res) =>{
            console.log('Task updated successfull', res)
            this.loadCard()
            window.location.reload()
          },
          error:(err)=>{
            console.log('Error while updating the product')
            console.log(err)
          }
        })
      }
    })
  }
}


