import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressBarModule } from 'primeng/progressbar';
import { RippleModule } from 'primeng/ripple';
import { Table, TableModule } from 'primeng/table';
import { Customer } from 'src/app/demo/api/customer';
import { CustomerService } from 'src/app/demo/service/customer.service';
import { RegionService } from 'src/app/demo/service/region.service';
import { Region } from 'src/app/demo/api/region';

@Component({
  selector: 'app-region',
  standalone: true,
  imports: [
    CommonModule,
    RippleModule,
		ButtonModule,
		InputTextModule,
		TableModule,
		ProgressBarModule,
    DividerModule,     
    DialogModule,
    FormsModule
  ],
  providers: [MessageService],
  templateUrl: './region.component.html',
  styleUrl: './region.component.scss'
})
export class RegionComponent {

    regions:Region[]=[];
    customers: Customer[] = [];
    region:Region={};
    display: boolean = false;
    productDialog: boolean = false;
    submitted: boolean = false;

  constructor( private regionService: RegionService, private router: Router, private customerService: CustomerService, private messageService: MessageService,
    ) {}

    ngOnInit() {

      this.customerService.getCustomersLarge().then(customers => this.customers = customers);
         
      this.getRegions();
     
    }

    getRegions(){
      this.regionService.getAllRegions().subscribe({
          next:(result)=>{
              console.log(result)
              this.regions=result.data;
          },
          complete:()=>{},
          error:(error)=>{}
        })
  }

  showDialog() {
    this.region = {};
    this.submitted = false;
    this.display = true;
  }
  
  
   hideDialog() {
    this.display = false;
    this.submitted = false;
  }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
  }

}
