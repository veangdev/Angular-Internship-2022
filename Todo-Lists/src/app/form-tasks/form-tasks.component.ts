import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../api.service';
@Component({
  selector: 'app-form-tasks',
  templateUrl: './form-tasks.component.html',
})
export class FormTasksComponent implements OnInit {
   // Variable to store shortLink from api response
   isValidTitle = false;
   @Input() task_id = null
   @Input() isUpdated = false
   @Input() taskeBeforeUpdated:any
   public isCreated = this.isUpdated
  constructor(private _api: ApiService) { }
  task_form = new FormGroup({
    title: new FormControl('', Validators.required),
    priority: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required),
    archive: new FormControl(false)
  });

  ngOnInit(): void {
    this.beforeUpdate()
  }

  onSubmit(){}

  addTask(){
    if(this.task_form.valid){
      this._api.createTasks(this.task_form.value)
      .subscribe({
        next:(res) =>{
          console.log('Task added successfull')
          window.location.reload()
        },
        error:(err)=>{
          console.log('Error while adding the product')
          console.log(err)
        }
      })
   }else{
     if(this.task_form.value.title == ''){
       this.isValidTitle = true
     }
   }
  }

  cancel(){
    window.location.reload()
  }


// UPDATE TASK
  upadateTask(){
    if(this.task_form.valid){
      this._api.updataTask(this.task_form.value, this.taskeBeforeUpdated.id)
      .subscribe({
        next:(res) =>{
          console.log('Task updating successfull', res)
          window.location.reload()
        },
        error:(err)=>{
          console.log('Error while updating the product')
          console.log(err)
        }
      })
   }else{
     if(this.task_form.value.title == ''){
       this.isValidTitle = true
     }
   }
  }

// DISPLAY DATA BOFORE UPDATED
  beforeUpdate(){
    console.log(this.isUpdated)
    this.task_form = new FormGroup({
      title: new FormControl(this.taskeBeforeUpdated.title, Validators.required),
      priority: new FormControl(this.taskeBeforeUpdated.priority, Validators.required),
      date: new FormControl(this.taskeBeforeUpdated.date, Validators.required),
      archive: new FormControl(this.taskeBeforeUpdated.archive)
    });
  }
}





