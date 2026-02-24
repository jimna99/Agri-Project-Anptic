import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BesoinUrgentComponent } from './besoin-urgent.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: BesoinUrgentComponent }
])],
  exports: [RouterModule]
})
export class BesoinUrgentRoutingModule { }
