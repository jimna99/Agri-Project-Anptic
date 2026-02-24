import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClasseFrequenteComponent } from './classe-frequente.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: ClasseFrequenteComponent }
])],
  exports: [RouterModule]
})
export class ClasseFrequenteRoutingModule { }
