import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'calendar', data: { breadcrumb: 'Calendar' }, loadChildren: () => import('./calendar/calendar.app.module').then(m => m.CalendarAppModule) },
        { path: 'tasklist', data: { breadcrumb: 'Task List' }, loadChildren: () => import('./tasklist/tasklist.app.module').then(m => m.TaskListAppModule) },
        { path: 'chat', data: { breadcrumb: 'Chat' }, loadChildren: () => import('./chat/chat.app.module').then(m => m.ChatAppModule) },
        { path: 'files', data: { breadcrumb: 'Files' }, loadChildren: () => import('./file/file.app.module').then(m => m.FileAppModule) },
        { path: 'mail', data: { breadcrumb: 'Mail' }, loadChildren: () => import('./mail/mail.app.module').then(m => m.MailAppModule) },
        { path: 'kanban', data: { breadcrumb: 'Kanban' }, loadChildren: () => import('./kanban/kanban.app.module').then(m => m.KanbanAppModule) },
        { path: 'blog', data: { breadcrumb: 'Blog' }, loadChildren: () => import('./blog/blog.app.module').then(m => m.BlogAppModule) },
        { path: 'user', data: { breadcrumb: 'User' }, loadChildren: () => import('./user/user.module').then(m => m.UserModule) },
        { path: 'parametrage-individu', data: { breadcrumb: 'Individus' }, loadChildren: () => import('./parametrage-individu/parametrage-individu.module').then(m => m.ParametrageIndividuModule) },
        { path: 'parametrage-menage', data: { breadcrumb: 'Menage' }, loadChildren: () => import('./parametrage-menage/parametrage-menage.module').then(m => m.ParametrageMenageModule) },
        { path: 'individu', data: { breadcrumb: 'Individu' }, loadChildren: () => import('./individu/individu.module').then(m => m.IndividuModule) },
        { path: 'menage', data: { breadcrumb: 'Menage' }, loadChildren: () => import('./menage/menage.module').then(m => m.MenageModule) },
        { path: 'gestion-carte', data: { breadcrumb: 'Gestion-carte' }, loadChildren: () => import('./gestion-carte/gestion-carte.module').then(m => m.GestionCarteModule) },
        
        { path: '**', redirectTo: '/notfound' },
       
    ])],
    exports: [RouterModule]
})
export class AppsRoutingModule { }
