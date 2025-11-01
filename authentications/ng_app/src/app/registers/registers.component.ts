import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router'
@Component({
  selector: 'app-registers',
  templateUrl: './registers.component.html',
})
export class RegistersComponent implements OnInit {

  registerUserData = {
    email: '',
    password:''

  }
  constructor(private _auth: AuthService, router: Router) { }

  ngOnInit(): void {
  }

  
  registerUser(){
    this._auth.registerUser(this.registerUserData)
    .subscribe(
        res => {
          console.log(res)
          localStorage.setItem('token', res.token)
        },
        err=>console.log(err)
    )
  }
}
