import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommuneComponent } from './commune.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: CommuneComponent }
])],
  exports: [RouterModule]
})
export class CommuneRoutingModule { }
