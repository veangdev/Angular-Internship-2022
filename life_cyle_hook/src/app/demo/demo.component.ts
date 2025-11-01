import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-demo',
  templateUrl: './demo.component.html',
})
export class DemoComponent implements OnInit {
  @Input() value: string = " procademy"


  constructor() {
    console.log('Constructor called!')
    console.log(this.value)
  }

  ngOnInit(): void {
    console.log('ngOnInit called!')
  }

}
