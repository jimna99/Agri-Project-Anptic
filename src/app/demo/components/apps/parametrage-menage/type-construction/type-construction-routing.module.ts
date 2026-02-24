import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TypeConstructionComponent } from './type-construction.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: TypeConstructionComponent }
])],
  exports: [RouterModule]
})
export class TypeConstructionRoutingModule { }
