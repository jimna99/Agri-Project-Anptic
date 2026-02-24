import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TypeBatimentComponent } from './type-batiment.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: TypeBatimentComponent }
])],
  exports: [RouterModule]
})
export class TypeBatimentRoutingModule { }
