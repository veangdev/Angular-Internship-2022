import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BoardsComponent } from './boards/boards.component';
import { ListsComponent } from './lists/lists.component';

const routes: Routes = [
  {path:'', redirectTo: 'board', pathMatch: 'full'},
  {path:'boards', component: BoardsComponent},
  {path:'lists', component: ListsComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
export const routingComponents = [
  BoardsComponent, ListsComponent
]
