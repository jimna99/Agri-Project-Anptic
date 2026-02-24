import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SourceEauComponent } from './source-eau.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: SourceEauComponent }
])],
  exports: [RouterModule]
})
export class SourceEauRoutingModule { }
