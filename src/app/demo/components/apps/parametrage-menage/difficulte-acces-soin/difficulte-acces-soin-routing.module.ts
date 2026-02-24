import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DifficulteAccesSoinComponent } from './difficulte-acces-soin.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: DifficulteAccesSoinComponent }
])],
  exports: [RouterModule]
})
export class DifficulteAccesSoinRoutingModule { }
