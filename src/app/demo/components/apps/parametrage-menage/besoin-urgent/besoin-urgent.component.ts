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
import { SplitterModule } from 'primeng/splitter';
import { Table, TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { MessageService, ConfirmationService } from 'primeng/api';
import { Commune } from 'src/app/demo/api/commune';
import { Province } from 'src/app/demo/api/province';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { ProvinceService } from 'src/app/demo/service/province.service';
import { Besoins } from 'src/app/demo/api/besoint';
import { BesoinsUrgentService } from 'src/app/demo/service/besoinsurgent.service';

@Component({
  selector: 'app-besoin-urgent',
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
  providers: [MessageService, ConfirmationService],
  templateUrl: './besoin-urgent.component.html',
  styleUrl: './besoin-urgent.component.scss'
})
export class BesoinUrgentComponent {

  
  besoinsurgents!:Besoins[];
  besoinsurgent!:Besoins;
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public besoinsurgantService:BesoinsUrgentService,
    public communeService:CommuneService) { }

    ngOnInit() {
      this.getBesoinsUrgentAll();
   }

  getBesoinsUrgentAll(){
    this.besoinsurgantService.getAllBesoinsurgent().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.besoinsurgents=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  saveBesoinsUrgentAll(){
    console.log(this.besoinsurgent)
    if(this.besoinsurgent.id){
      console.log("_--------------------Edit-------------------------")
      this.besoinsurgantService.editBesoins(this.besoinsurgent).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getBesoinsUrgentAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")

      this.besoinsurgantService.createBesoins(this.besoinsurgent).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getBesoinsUrgentAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
      })
    }
   
    
  }

  detailsBesoinsUrgentAll(besoinsurgent:Besoins){
    this.detailsDialog=true;
    this.besoinsurgent=besoinsurgent;
  }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}

fermerModal(){
  this.openDialog=false;
}

  openNew(){
    this.besoinsurgent={};
    this.openDialog=true;
  
  }

  editBesoinsUrgentAll(besoinsurgent:Besoins){
    this.besoinsurgent=besoinsurgent;
    this.openDialog=true;
  }
  
  
  
 

  deleteBesoinsUrgentAll(besoinsurgent:Besoins){
   this.besoinsurgent=besoinsurgent;
   this.deleteProductDialog = true;


  }

  confirmDelete() {
    this.deleteProductDialog = false;
    this.besoinsurgantService.deleteBesoins(this.besoinsurgent.id || 0).subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.getBesoinsUrgentAll();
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
