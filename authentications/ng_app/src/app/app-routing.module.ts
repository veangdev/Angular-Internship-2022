import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { EventsComponent } from './events/events.component';
import { LoginComponent } from './login/login.component';
import { RegistersComponent } from './registers/registers.component';
import { SpecialEventsComponent } from './special-events/special-events.component';

const routes: Routes = [
  {path: '', redirectTo:'/events', pathMatch: 'full'},
  {path: 'events', component: EventsComponent},
  // {path: 'specails', component: SpecialEventsComponent, canActivate: [AuthGuard]},
  {path: 'specails', component: SpecialEventsComponent},
  {path: 'logins', component: LoginComponent},
  {path: 'registers', component: RegistersComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
