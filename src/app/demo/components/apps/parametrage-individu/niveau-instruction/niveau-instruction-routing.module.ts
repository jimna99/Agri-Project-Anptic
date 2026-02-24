import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NiveauInstructionComponent } from './niveau-instruction.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: NiveauInstructionComponent }
])],
  exports: [RouterModule]
})
export class NiveauInstructionRoutingModule { }
