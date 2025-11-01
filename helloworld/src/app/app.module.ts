import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CollapesComponent } from './collapes/collapes.component';
import { DirectivesComponent } from './directives/directives.component';
@NgModule({
  declarations: [
    AppComponent,
    CollapesComponent,
    DirectivesComponent,

  ],
  imports: [
    BrowserModule,
    NgbModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
