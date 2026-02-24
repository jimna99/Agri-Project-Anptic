import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriePersonneComponent } from './categorie-personne.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: CategoriePersonneComponent }
])],
  exports: [RouterModule]
})
export class CategoriePersonneRoutingModule { }
