import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StatutMatrimonialeComponent } from './statut-matrimoniale.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: StatutMatrimonialeComponent }
])],
  exports: [RouterModule]
})
export class SatutMatrimonialRoutingModule { }
