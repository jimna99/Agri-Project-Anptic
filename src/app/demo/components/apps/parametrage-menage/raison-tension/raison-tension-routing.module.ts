import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RaisonTensionComponent } from './raison-tension.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: RaisonTensionComponent }
])],
  exports: [RouterModule]
})
export class RaisonTensionRoutingModule { }
