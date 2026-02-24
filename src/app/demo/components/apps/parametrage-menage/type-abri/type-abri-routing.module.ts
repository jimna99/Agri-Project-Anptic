import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TypeAbriComponent } from './type-abri.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: TypeAbriComponent }
])],
  exports: [RouterModule]
})
export class TypeAbriRoutingModule { }
