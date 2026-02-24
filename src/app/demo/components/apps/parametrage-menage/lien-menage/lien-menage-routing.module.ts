import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LienMenageComponent } from './lien-menage/lien-menage.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: LienMenageComponent }
])],  exports: [RouterModule]
})
export class LienMenageRoutingModule { }
