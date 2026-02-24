import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListCarteComponent } from './list-carte.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: ListCarteComponent }
])],
  exports: [RouterModule]
})
export class ListCarteRoutingModule { }
