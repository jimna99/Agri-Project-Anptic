import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NationaliteRoutingModule } from './nationalite-routing.module';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressBarModule } from 'primeng/progressbar';
import { RippleModule } from 'primeng/ripple';
import { TableModule } from 'primeng/table';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NationaliteRoutingModule,
    RippleModule,
		ButtonModule,
		InputTextModule,
		TableModule,
		ProgressBarModule
  ]
})
export class NationaliteModule { }
