import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forChild([
    { path: 'region', data: { breadcrumb: 'Region' }, loadChildren: () => import('./region/region.module').then(m => m.RegionModule) },
    { path: 'province', data: { breadcrumb: 'Province' }, loadChildren: () => import('./province/province.module').then(m => m.ProvinceModule) },
    { path: 'commune', data: { breadcrumb: 'Commune' }, loadChildren: () => import('./commune/commune.module').then(m => m.CommuneModule) },
    { path: 'nationalite', data: { breadcrumb: 'Nationalite' }, loadChildren: () => import('./nationalite/nationalite.module').then(m => m.NationaliteModule) },
    { path: 'statut-matrimoniale', data: { breadcrumb: 'Statut-matrimoniale' }, loadChildren: () => import('./satut-matrimonial/satut-matrimonial.module').then(m => m.SatutMatrimonialModule) },
    { path: 'niveau-scolaire', data: { breadcrumb: 'Niveau-scolaire' }, loadChildren: () => import('./niveau-scolaire/niveau-scolaire.module').then(m => m.NiveauScolaireModule) },
    { path: 'categorie-personne', data: { breadcrumb: 'Categorie-personne' }, loadChildren: () => import('./categorie-personne/categorie-personne.module').then(m => m.CategoriePersonneModule) },
    { path: 'categorie-pdi', data: { breadcrumb: 'Categorie-pdi' }, loadChildren: () => import('./categorie-pdi/categorie-pdi.module').then(m => m.CategoriePdiModule) },
    { path: 'classe-frequente', data: { breadcrumb: 'Classe-frequente' }, loadChildren: () => import('./classe-frequente/classe-frequente.module').then(m => m.ClasseFrequenteModule) },
    { path: 'lien-parente', data: { breadcrumb: 'Lien-parente' }, loadChildren: () => import('./lien-parente/lien-parente.module').then(m => m.LienParenteModule) },
    { path: 'niveau-instruction', data: { breadcrumb: 'Niveau-instruction' }, loadChildren: () => import('./niveau-instruction/niveau-instruction.module').then(m => m.NiveauInstructionModule) },
    { path: 'type-document', data: { breadcrumb: 'Type-document' }, loadChildren: () => import('./type-document/type-document.module').then(m => m.TypeDocumentModule) },
    { path: 'vulnerabilite', data: { breadcrumb: 'Vulnerabilite' }, loadChildren: () => import('./vulnerabilite/vulnerabilite.module').then(m => m.VulnerabiliteModule) },
    { path: 'village', data: { breadcrumb: 'Village' }, loadChildren: () => import('./village/village.module').then(m => m.VillageModule) },
    { path: 'etat-habita', data: { breadcrumb: 'Etat-habitation' }, loadChildren: () => import('./etat-habita/etat-habita.module').then(m => m.EtatHabitaModule) },
    { path: 'handicap', data: { breadcrumb: 'Handicap' }, loadChildren: () => import('./handicap/handicap.module').then(m => m.HandicapModule) },

    //{ path: '**', redirectTo: '/notfound' }
])],
  exports: [RouterModule]
})
export class ParametrageIndividuRoutingModule { }
