import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListStudentsComponent } from './list-students/list-students.component'
import { ListDirectorsComponent } from './list-directors/list-directors.component'
import { ListTeachersComponent } from './list-teachers/list-teachers.component'
import { PageNotFoundComponent } from './page-not-found/page-not-found.component'
import { DetailComponent } from './detail/detail.component'
import { OverviewComponent } from './overview/overview.component';
import { ContactsComponent } from './contacts/contacts.component';
import { RegisterFormsComponent } from './register-forms/register-forms.component';
const routes: Routes = [
  {path: '', redirectTo: 'students', pathMatch: 'full'},
  {path: 'students', component: ListStudentsComponent},
  {
    path: 'students/:id',
    component: DetailComponent,
    children:[
      {path: 'overviews', component: OverviewComponent},
      {path:'contacts', component: ContactsComponent}
    ]
  },
  { path: 'teachers', component: ListTeachersComponent },
  { path: 'directors', component: ListDirectorsComponent },
  { path: 'cooks', component: RegisterFormsComponent },
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
export const routingComponents = [
  ListStudentsComponent, PageNotFoundComponent,
  ListDirectorsComponent, ListTeachersComponent, DetailComponent,
  OverviewComponent, ContactsComponent, RegisterFormsComponent,
]
