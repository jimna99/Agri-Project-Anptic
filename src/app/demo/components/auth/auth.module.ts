import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@NgModule({
    declarations: [],
    imports: [
        CommonModule,
        AuthRoutingModule,
        ProgressSpinnerModule
    ],
    providers: [
        ConfirmationService ,
        MessageService ,
      ]
})
export class AuthModule { }
