import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListIndividuComponent } from './list-individu.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: ListIndividuComponent }
])],
  exports: [RouterModule]
})
export class ListIndividuRoutingModule { }
