import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NationaliteComponent } from './nationalite.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: NationaliteComponent }
])],
  exports: [RouterModule]
})
export class NationaliteRoutingModule { }
