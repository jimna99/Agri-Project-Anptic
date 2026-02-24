import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BesoinPourAccesEcoleComponent } from './besoin-pour-acces-ecole.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: BesoinPourAccesEcoleComponent }
])],
  exports: [RouterModule]
})
export class BesoinPourAccesEcoleRoutingModule { }
