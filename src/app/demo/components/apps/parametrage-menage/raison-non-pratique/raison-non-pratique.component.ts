import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { SplitterModule } from 'primeng/splitter';
import { Table, TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Commune } from 'src/app/demo/api/commune';
import { Province } from 'src/app/demo/api/province';
import { RaisonAgricole } from 'src/app/demo/api/raisonAgricole';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { ProvinceService } from 'src/app/demo/service/province.service';
import { RaisonagricoleService } from 'src/app/demo/service/raisonagricole';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';

@Component({
  selector: 'app-raison-non-pratique',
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
  templateUrl: './raison-non-pratique.component.html',
  providers: [MessageService, ConfirmationService],
  styleUrl: './raison-non-pratique.component.scss'
})
export class RaisonNonPratiqueComponent {
  raison!:RaisonAgricole;
  raisons!:RaisonAgricole[]

  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public provinceService:ProvinceService,
    public raisonService:RaisonagricoleService) { }

    ngOnInit() {
      this.getRaisonAll();
   }

  getRaisonAll(){
    this.raisonService.getAllRaison().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.raisons=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  saveRaison(){
    console.log(this.raison)
    if(this.raison.id){
      console.log("_--------------------Edit-------------------------")
      this.raisonService.editRaison(this.raison).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getRaisonAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")

      this.raisonService.createRaison(this.raison).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getRaisonAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
      })
    }
   
    
  }

  detailsRaison(raison:RaisonAgricole){
    this.detailsDialog=true;
    this.raison=raison;
  }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}

fermerModal(){
  this.openDialog=false;
}

  openNew(){
    this.raison={};
    this.openDialog=true;
  
  }

  editRaison(raison:RaisonAgricole){
    this.raison=raison;
    this.openDialog=true;
  }
  
  
  
 

  deleteRaison(raison:RaisonAgricole){
   this.raison=raison;
   this.deleteProductDialog = true;


  }

  confirmDelete() {
    this.deleteProductDialog = false;
    this.raisonService.deleteRaison(this.raison.id || 0).subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.getRaisonAll();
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
