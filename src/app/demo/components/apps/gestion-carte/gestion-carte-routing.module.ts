import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: 'list', data: { breadcrumb: 'List' }, loadChildren: () => import('./list-carte/list-carte.module').then(m => m.ListCarteModule) },
    //{ path: '**', redirectTo: '/notfound' }
])],
  exports: [RouterModule]
})
export class GestionCarteRoutingModule { }
