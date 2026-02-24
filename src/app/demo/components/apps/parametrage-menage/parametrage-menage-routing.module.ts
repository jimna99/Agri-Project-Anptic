import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: 'article', data: { breadcrumb: 'Article' }, loadChildren: () => import('./article/article.module').then(m => m.ArticleModule) },
    { path: 'raison-non-pratique-agricole', data: { breadcrumb: 'Raison-non-pratique-agricole' }, loadChildren: () => import('./raison-non-pratique/raison-non-pratique.module').then(m => m.RaisonNonPratiqueModule) },
    { path: 'besoin-pour-acces-ecole', data: { breadcrumb: 'Besoin-pour-acces-ecole' }, loadChildren: () => import('./besoin-pour-acces-ecole/besoin-pour-acces-ecole.module').then(m => m.BesoinPourAccesEcoleModule) },
    { path: 'besoin-urgent', data: { breadcrumb: 'Besoin-urgent' }, loadChildren: () => import('./besoin-urgent/besoin-urgent.module').then(m => m.BesoinUrgentModule) },
    { path: 'difficulte-acces-soin', data: { breadcrumb: 'Difficulte-acces-soin' }, loadChildren: () => import('./difficulte-acces-soin/difficulte-acces-soin.module').then(m => m.DifficulteAccesSoinModule) },
    { path: 'incident-sur-enfant', data: { breadcrumb: 'Incident-sur-enfant' }, loadChildren: () => import('./incident-sur-enfant/incident-sur-enfant.module').then(m => m.IncidentSurEnfantModule) },
    { path: 'raison-non-scolarisation', data: { breadcrumb: 'Raison-non-scolarisation' }, loadChildren: () => import('./raison-non-scolarisation/raison-non-scolarisation.module').then(m => m.RaisonNonScolarisationModule) },
    { path: 'raison-tension', data: { breadcrumb: 'Raison-tension' }, loadChildren: () => import('./raison-tension/raison-tension.module').then(m => m.RaisonTensionModule) },
    { path: 'source-eau', data: { breadcrumb: 'Source-eau' }, loadChildren: () => import('./source-eau/source-eau.module').then(m => m.SourceEauModule) },
    { path: 'type-abri', data: { breadcrumb: 'Type-abri' }, loadChildren: () => import('./type-abri/type-abri.module').then(m => m.TypeAbriModule) },
    { path: 'type-batiment', data: { breadcrumb: 'Type-batiment' }, loadChildren: () => import('./type-batiment/type-batiment.module').then(m => m.TypeBatimentModule) },
    { path: 'type-construction', data: { breadcrumb: 'Type-construction' }, loadChildren: () => import('./type-construction/type-construction.module').then(m => m.TypeConstructionModule) },
    { path: 'statut-terre', data: { breadcrumb: 'Statut-terre' }, loadChildren: () => import('./statut-terre/statut-terre.module').then(m => m.StatutTerreModule) },
    { path: 'moyen-subsistance', data: { breadcrumb: 'Moyen-subsistance' }, loadChildren: () => import('./moyen-subsistance/moyen-subsistance.module').then(m => m.MoyenSubsistanceModule) },
    { path: 'contrainte-abri', data: { breadcrumb: 'Contrainte-abri' }, loadChildren: () => import('./contrainte-abri/contrainte-abri.module').then(m => m.ContrainteAbriModule) },
    { path: 'source-revenu', data: { breadcrumb: 'Source-revenu' }, loadChildren: () => import('./source-revenu/source-revenu.module').then(m => m.SourceRevenuModule) },
    { path: 'lien-menage', data: { breadcrumb: 'Lien-menage' }, loadChildren: () => import('./lien-menage/lien-menage.module').then(m => m.LienMenageModule) },
    { path: 'vulnerabilite-individuelle', data: { breadcrumb: 'Vulnerabilite-individuelle' }, loadChildren: () => import('./vulnearbilite-individuelle/vulnearbilite-individuelle.module').then(m => m.VulnearbiliteIndividuelleModule) },
    { path: 'etat-habitation', data: { breadcrumb: 'Etat-habitation' }, loadChildren: () => import('./etat-habitation/etat-habitation.module').then(m => m.EtatHabitationModule) },

    //{ path: '**', redirectTo: '/notfound' }
])],
  exports: [RouterModule]
})
export class ParametrageMenageRoutingModule { }
