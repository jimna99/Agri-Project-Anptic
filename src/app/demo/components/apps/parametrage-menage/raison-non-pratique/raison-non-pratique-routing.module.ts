import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RaisonNonPratiqueComponent } from './raison-non-pratique.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: RaisonNonPratiqueComponent }
])],
  exports: [RouterModule]
})
export class RaisonNonPratiqueRoutingModule { }
