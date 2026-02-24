import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContrainteAbriComponent } from './contrainte-abri.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: ContrainteAbriComponent }
])],
  exports: [RouterModule]
})
export class ContrainteAbriRoutingModule { }
