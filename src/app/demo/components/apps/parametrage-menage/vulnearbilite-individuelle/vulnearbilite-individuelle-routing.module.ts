import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VulnearbiliteIndividuelleComponent } from './vulnearbilite-individuelle.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: VulnearbiliteIndividuelleComponent }
])],
  exports: [RouterModule]
})
export class VulnearbiliteIndividuelleRoutingModule { }
