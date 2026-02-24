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
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { TypeBatiment } from 'src/app/demo/api/typebatiment';
import { TypeBatimentService } from 'src/app/demo/service/typeBatiment.service';

@Component({
  selector: 'app-type-batiment',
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
  templateUrl: './type-batiment.component.html',
  styleUrl: './type-batiment.component.scss'
})
export class TypeBatimentComponent {

  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  typebatiment!:TypeBatiment;
  typebatiments!:TypeBatiment[];

detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public typebatimentService:TypeBatimentService,

  ) { }

    ngOnInit() {
      this.getTypeBatimentAll();
   }

   getTypeBatimentAll(){
    this.typebatimentService.getAllTypeBatiment().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.typebatiments=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  
  openNew(){
    this.typebatiment={};
    this.openDialog=true;
  }

  savetypedBatiment(){
    console.log(this.typebatiment)
    if(this.typebatiment.id){
      console.log("_--------------------Edit-------------------------")
      this.typebatimentService.editTypedBatiment(this.typebatiment).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getTypeBatimentAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")
      this.typebatimentService.createTypeBatiment(this.typebatiment).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getTypeBatimentAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
      })
    }
   
    
  }
  fermerModal(){
    this.openDialog=false;
  }

  editBatiment(typebatiment:TypeBatiment){
    this.typebatiment=typebatiment;
    this.openDialog=true;
  }

  deleteBatimentt(typebatiment:TypeBatiment){
    this.typebatiment=typebatiment;
    console.log(this.typebatiment)
    this.deleteProductDialog = true;
 
   }
 
   confirmDelete() {
     this.deleteProductDialog = false;
     this.typebatimentService.deleteTypeBatiment(this.typebatiment.id || 0).subscribe(
       {
         next:(result)=>{
           console.log(result);
           this.getTypeBatimentAll();
         },
         complete:()=>{},
         error:(erreur)=>{
           console.log(erreur)
         }
   
       }
     )
     this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'classe supprimée', life: 3000 });
 }

   onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}


}
