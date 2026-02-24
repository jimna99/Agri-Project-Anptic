import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NiveauScolaireComponent } from './niveau-scolaire.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: NiveauScolaireComponent }
])],
  exports: [RouterModule]
})
export class NiveauScolaireRoutingModule { }
