import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailsMenageComponent } from './details-menage/details-menage.component';
import { UpdaateMenageComponent } from './updaate-menage/updaate-menage.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: 'list', data: { breadcrumb: 'List' }, loadChildren: () => import('./list-menage/list-menage.module').then(m => m.ListMenageModule) },
    { path: 'details/:id', data: { breadcrumb: 'Details' }, component:DetailsMenageComponent },
    { path: 'update/:id', data: { breadcrumb: 'Update' }, component:UpdaateMenageComponent },

    //{ path: '**', redirectTo: '/notfound' }
])],
  exports: [RouterModule]
})
export class MenageRoutingModule { }
