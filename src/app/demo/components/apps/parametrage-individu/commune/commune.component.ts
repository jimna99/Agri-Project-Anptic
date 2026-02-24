import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ProvinceService } from 'src/app/demo/service/province.service';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { Province } from 'src/app/demo/api/province';
import { Commune } from 'src/app/demo/api/commune';
import { SplitterModule } from 'primeng/splitter';
import { Observable, catchError, map, throwError } from 'rxjs';

@Component({
  selector: 'app-commune',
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
    ReactiveFormsModule,
    SplitterModule
  ],
  templateUrl: './commune.component.html',
  providers: [MessageService, ConfirmationService],
  styleUrl: './commune.component.scss'
})
export class CommuneComponent {
  provinces!:Province[];
  communes!:Commune[];
  commune!:Commune;
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
detailsDialog:boolean=false;
  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public provinceService:ProvinceService,
    public communeService:CommuneService) { }

    ngOnInit() {
      this.getCommuneAll();
   }

  getCommuneAll(){
    this.communeService.getAllCommune().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.communes=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
   this.provinceService.getAllProvince().subscribe(
     {
       next:(result)=>{
         console.log(result);
         this.provinces=result.data;
         
       },
       complete:()=>{},
       error:(error)=>{
         console.log(error)
       }
     }
   )
  }

  saveCommune(){
    console.log(this.commune)
    if(this.commune.id){
      console.log("_--------------------Edit-------------------------")
      this.communeService.editCommune(this.commune).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getCommuneAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")

      this.communeService.createCommune(this.commune).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getCommuneAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
      })
    }
   
    
  }

  detailsCommune(commune:Commune){
    this.detailsDialog=true;
    this.commune=commune;
  }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}

fermerModal(){
  this.openDialog=false;
}

  openNew(){
    this.commune={};
    this.openDialog=true;
  
  }

  editCommune(commune:Commune){
    this.commune=commune;
    this.openDialog=true;
  }
  
  
  
 

  deleteCommune(commune:Commune){
   this.commune=commune;
   this.deleteProductDialog = true;


  }

  confirmDelete() {
    this.deleteProductDialog = false;
    this.communeService.deleteCommune(this.commune.id || 0).subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.getCommuneAll();
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      }
    )
    this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
}

}
