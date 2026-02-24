import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SourceRevenuComponent } from './source-revenu.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: SourceRevenuComponent }
])],
  exports: [RouterModule]
})
export class SourceRevenuRoutingModule { }
