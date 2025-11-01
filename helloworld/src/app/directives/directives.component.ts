import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-directives',
  templateUrl: './directives.component.html',
})
export class DirectivesComponent implements OnInit {
  public colors = ['red','blue','green','yellow'];
  public date = new Date()

  @Input('parentData') public name: any;

  @Output() public childEvent = new EventEmitter();
  constructor() { }

  ngOnInit(): void {
  }
  fireEvent(){
    this.childEvent.emit('Hey Veangly')
  }

}
