import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private _http: HttpClient) { }
  public taskURL = 'http://localhost:3000/tasks/'
  public subTaskURL = 'http://localhost:3000/subtasks/'
  // GET TASK
  getAllTasks(){
    return this._http.get<any>('http://localhost:3000/tasks/?_embed=subtasks');
  }
  //ADD TASK TO SERVER
  createTasks(data: any){
    return this._http.post<any>(this.taskURL, data);
  }
// UPDATE TASK
  updataTask(data:any, id:number){
    return this._http.put<any>(this.taskURL+id, data);
  }
 // DELET TASK
  deleteTask(id: number){
    return this._http.delete<any>(this.taskURL+id);
  }

  // GET TASK BY ONE
  getOneTasks(id:number){
    return this._http.delete<any>(this.taskURL+id);
  }
// __________________sub Task _________

// CREATE CARD
  addTaskCard(data: any){
    return this._http.post<any>(this.subTaskURL, data);
  }
  // GET CARD
  getCard(){
    return this._http.get<any>(this.subTaskURL)
  }
  // CARD UPDATING
  updataCard(data:any, id:number){
    return this._http.put<any>(this.subTaskURL+id, data);
  }

}
