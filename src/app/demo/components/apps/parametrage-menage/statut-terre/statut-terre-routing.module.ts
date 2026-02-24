import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StatutTerreComponent } from './statut-terre.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: StatutTerreComponent }
])],
  exports: [RouterModule]
})
export class StatutTerreRoutingModule { }
