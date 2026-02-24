import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VulnerabiliteComponent } from './vulnerabilite.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: VulnerabiliteComponent }
])],
  exports: [RouterModule]
})
export class VulnerabiliteRoutingModule { }
