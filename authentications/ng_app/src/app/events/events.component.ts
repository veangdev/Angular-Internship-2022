import { Component, OnInit } from '@angular/core';
import { EventService } from '../event.service';
@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
})
export class EventsComponent implements OnInit {
  events = [
     {title: 'Got of the world', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got the monster', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  {title: 'Got of son', name:'Lorem ipsum dolor sit amet consectetur, adipisicing necessitatibus repellendus deserunt, distinctio,',data: new Date},
  ];
  // constructor() { }
  constructor(private _eventService: EventService) { }
  ngOnInit(): void {
    this._eventService.getEvents()
    .subscribe(
      res => this.events = res,
      err =>console.log(err)
    )
  }


}
