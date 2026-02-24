import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LienParenteComponent } from './lien-parente.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: LienParenteComponent }
])],
  exports: [RouterModule]
})
export class LienParenteRoutingModule { }
