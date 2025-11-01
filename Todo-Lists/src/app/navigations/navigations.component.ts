import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navigations',
  templateUrl: './navigations.component.html',
  styles: [`nav a.active{border-bottom: 3px solid blue}`],
})
export class NavigationsComponent implements OnInit {
  title = 'Todo-Lists';
  public isHelp = false
  constructor() { }

  ngOnInit(): void {
  }

}
