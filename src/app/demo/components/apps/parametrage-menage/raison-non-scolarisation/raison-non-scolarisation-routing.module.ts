import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RaisonNonScolarisationComponent } from './raison-non-scolarisation.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: RaisonNonScolarisationComponent }
])],
  exports: [RouterModule]
})
export class RaisonNonScolarisationRoutingModule { }
