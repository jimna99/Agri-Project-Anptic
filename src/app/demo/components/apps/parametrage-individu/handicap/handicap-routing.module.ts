import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HandicapComponent } from './handicap/handicap.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: HandicapComponent }
])],  exports: [RouterModule]
})
export class HandicapRoutingModule { }
