import { Component, OnInit } from '@angular/core';
@Component({
  selector: '[app-collapes]',
  template: `
    <h1 [class]="successClass">{{ text }}</h1>
    <h2>{{ isYour()}}</h2>
    <h2>{{ arrays == 6 + 6 }}</h2>
    <h3>{{ localhost }}</h3>
    <input [id]="myId" type="text" value="Veangly">
    <input bind-disabled="isDisable" id="{{ myId }}" type="text" value="Veangly">
    <!-- Bind class -->
    <h4 [class.text-danger]="hasEror"> Ohh me pipi</h4>
    <h2 [ngClass]="messageClasses">Which color am I now?</h2>

    <!-- Bind color -->
    <h5 [style.color]="hasEror ?'orange':'red' "> I am color ..<h5>

    <!-- Bind Event-->
    <button (click)="onClick($event)">Green now</button>
    <button (click)="greeting='Sick latet'">Latet</button>
    <p>{{ greeting }}</p>

    <!-- Template references variables-->

    <input #myInput type="text">
    <button (click) ="logMessage(myInput.value)">Log</button>
    <p>{{ greeting}}</p>
    <!--
    <form>
    <input [(ngModel)]="name" type="text">
    </form>
    <p>{{ name }}</p>
    -->
    `
    ,
  styles: [`h1{color:red} h3{color:green}`],
})


export class CollapesComponent {
  public text = 'I am a staff of Zination Comapny.';
  public arrays = 11;
  public myId = "testId";
  public isDisable = true;
  public successClass= 'text-success';
  public localhost = window.location.href;
  public hasEror = false;
  public isSpecial = false;
  public greeting = '';
  public messageClasses = {
    'text-success': !this.hasEror,
    'text-danger':this.hasEror,
    'text-special': this.isSpecial
  };
  public name = ''
  isYour(){
    return "Hello "+ this.text
  }
  onClick(event: any){
    console.log(event)
    this.greeting = event.type
  }


  logMessage(value: any){
    console.log(value)
    this.greeting = value;
  }
}
