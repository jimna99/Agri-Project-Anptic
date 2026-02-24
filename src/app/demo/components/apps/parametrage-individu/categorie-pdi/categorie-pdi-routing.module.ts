import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriePdiComponent } from './categorie-pdi.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: CategoriePdiComponent }
])],
  exports: [RouterModule]
})
export class CategoriePdiRoutingModule { }
