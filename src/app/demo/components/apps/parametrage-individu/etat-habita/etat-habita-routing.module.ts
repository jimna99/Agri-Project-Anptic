import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EtatHabitaComponent } from './etat-habita/etat-habita.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: EtatHabitaComponent }
])],  exports: [RouterModule]
})
export class EtatHabitaRoutingModule { }
