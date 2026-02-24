import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailsIndividuComponent } from './details-individu/details-individu.component';
import { UptadeIndividuComponent } from './uptade-individu/uptade-individu.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: 'list', data: { breadcrumb: 'List' }, loadChildren: () => import('./list-individu/list-individu.module').then(m => m.ListIndividuModule) },
    { path: 'details/:id', data: { breadcrumb: 'Details' }, component:DetailsIndividuComponent },
    { path: 'update/:id', data: { breadcrumb: 'UPDATE' }, component:UptadeIndividuComponent },


    //{ path: '**', redirectTo: '/notfound' }
])],
  exports: [RouterModule]
})
export class IndividuRoutingModule { }
