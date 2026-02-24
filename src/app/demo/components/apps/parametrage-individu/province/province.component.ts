import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { RippleModule } from 'primeng/ripple';
import { Table, TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Product } from 'src/app/demo/api/product';
import { ProductService } from 'src/app/demo/service/product.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { ProvinceService } from 'src/app/demo/service/province.service';
import { Province } from 'src/app/demo/api/province';
import { SplitterModule } from 'primeng/splitter';
import { Commune } from 'src/app/demo/api/commune';

@Component({
  selector: 'app-province',
  standalone: true,
  imports: [
    CommonModule,
		CrudRoutingModule,
		TableModule,
		FileUploadModule,
		FormsModule,
		ButtonModule,
		RippleModule,
		ToastModule,
		ToolbarModule,
		RatingModule,
		InputTextModule,
		InputTextareaModule,
		DropdownModule,
		RadioButtonModule,
		InputNumberModule,
		DialogModule,
    SplitterModule
  ],
  templateUrl: './province.component.html',
  styleUrl: './province.component.scss',
  providers: [MessageService, ConfirmationService]

})
export class ProvinceComponent {
 

    selectedProducts: Product[] = [];
    rowsPerPageOptions = [5, 10, 20];
    province!:Province[];
    openCommune:boolean=false;
    provinc!:Province;
    communes!:Commune[];


 constructor(
          private messageService: MessageService,
          private confirmationService: ConfirmationService,
          public provinceService:ProvinceService) { }

    ngOnInit() {
       this.getProvinceAll();
    }

   getProvinceAll(){
    this.provinceService.getAllProvince().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.province=result.data;
          console.log(this.province)
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
   }

voirCommune(province:Province){
  this.provinc=province
  console.log(this.provinc)
  this.communes=this.provinc.communes;
  console.log(this.communes)
  this.openCommune=true;
/*  this.provinceService.getProvinceById(province.id).subscribe(
    {
      next:(result)=>{
        console.log(result);
        this.provinc=result.data;
        console.log(this.province)
      },
      complete:()=>{},
      error:(error)=>{
        console.log(error)
      }
    }
  )*/
}
   

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }
}

