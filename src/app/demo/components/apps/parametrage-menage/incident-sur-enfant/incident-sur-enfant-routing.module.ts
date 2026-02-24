import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IncidentSurEnfantComponent } from './incident-sur-enfant.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: IncidentSurEnfantComponent }
])],
  exports: [RouterModule]
})
export class IncidentSurEnfantRoutingModule { }
