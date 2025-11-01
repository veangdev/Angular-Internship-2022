import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // URL From Backend
  private _registerUrl = 'http://localhost:4200/registers'
  private _loginUrl = 'http://localhost:4200/logins'

  constructor(private http:HttpClient, private _router: Router) {}

  // Register account
  registerUser(user: any){
    return this.http.post<any>(this._registerUrl, user)
  }

  // Login User account
  loginUser(user: any){
    return this.http.post<any>(this._loginUrl, user)
  }
  // Save token
  loggedIn(){
    return !!localStorage.getItem('token')
  }

  // Get token
  getToken(){
    return localStorage.getItem('token')
  }
  // Logout Account
  logoutUser(){
    localStorage.removeItem('token')
    this._router.navigate(['/events'])
  }
}

