import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TypeDocumentComponent } from './type-document.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: TypeDocumentComponent }
])],
  exports: [RouterModule]
})
export class TypeDocumentRoutingModule { }
