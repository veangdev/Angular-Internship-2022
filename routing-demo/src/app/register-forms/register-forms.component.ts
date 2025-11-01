import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-register-forms',
  templateUrl: './register-forms.component.html',
  styles:[`.ng-invalid:not(form)  {
    border: 2px solid red;
  }`]
  })

export class RegisterFormsComponent implements OnInit {
  profileForm = new FormGroup({

    name: new FormControl('', Validators.required),
    email: new FormControl('',[Validators.required, Validators.email]),
    password: new FormControl('', Validators.pattern(/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*#?&^_-]).{8,}/)),
    confirm: new FormControl('', Validators.pattern(/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*#?&^_-]).{8,}/)),
  //   checked_radio: new FormControl(''),
  //   selected: new FormControl(''),
  //   checked_box: new FormControl(''),
  //   rank: new FormControl(''),
  //   message: new FormControl('')
  });
  public isConfirmed: any;
  constructor() { }

  ngOnInit(): void {
    this.profileForm;
  }

  onSubmit() {
    console.log(this.profileForm)
    // console.log(this.profileForm.controls.name.errors)
    this.isConfirmed = this.profileForm.value.password == this.profileForm.value.confirm
    if(this.profileForm.status == "VALID"){
      alert('Seuccessfull')
    }
    console.log(this.isConfirmed)
  }
}

