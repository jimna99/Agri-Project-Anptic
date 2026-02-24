import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MoyenSubsistanceComponent } from './moyen-subsistance.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: MoyenSubsistanceComponent }
])],
  exports: [RouterModule]
})
export class MoyenSubsistanceRoutingModule { }
