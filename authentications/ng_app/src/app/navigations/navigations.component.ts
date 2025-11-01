import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-navigations',
  templateUrl: './navigations.component.html',

})
export class NavigationsComponent implements OnInit {


  constructor(public _authService: AuthService){}

  ngOnInit(): void {
  }

}
