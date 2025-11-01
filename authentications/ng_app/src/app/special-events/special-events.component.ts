import { HttpResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../event.service';

@Component({
  selector: 'app-special-events',
  templateUrl: './special-events.component.html',
})
export class SpecialEventsComponent implements OnInit {
 specialEvents = [
  {title: 'Got of the world', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got the monster', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
];
  private _router: any;
  constructor( private _eventService:EventService, private router:Router ) { }

  ngOnInit(): void {
    this._eventService.getEvents()
    .subscribe(
      res => this.specialEvents = res,
      err => {
        if(err instanceof HttpResponse){
          if(err.status === 401){
            this._router.navigate('/login')
          }
        }
      }
    )
  }

}
