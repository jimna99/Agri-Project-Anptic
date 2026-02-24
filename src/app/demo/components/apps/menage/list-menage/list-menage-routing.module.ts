import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListMenageComponent } from './list-menage.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: ListMenageComponent }
])],
  exports: [RouterModule]
})
export class ListMenageRoutingModule { }
