import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EtatHabitationComponent } from './etat-habitation.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: EtatHabitationComponent }
])],
  exports: [RouterModule]
})
export class EtatHabitationRoutingModule { }
