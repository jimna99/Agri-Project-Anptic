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
import { TypeconstructionService } from 'src/app/demo/service/typeconstruction.service';
import { StatutTerre } from 'src/app/demo/api/statutTerre';
import { StatutTerreService } from 'src/app/demo/service/statutService.service';

@Component({
  selector: 'app-statut-terre',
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
  templateUrl: './statut-terre.component.html',
  styleUrl: './statut-terre.component.scss'
})
export class StatutTerreComponent {

  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  statutTerre!:StatutTerre;
  statutTerres!:StatutTerre[];

detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public statutTerreService:StatutTerreService,

  ) { }

    ngOnInit() {
      this.getTypeConstructionAll();
   }

   getTypeConstructionAll(){
    this.statutTerreService.getAllStatutTerre().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.statutTerres=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  
  openNew(){
    this.statutTerre={};
    this.openDialog=true;
  }

  savetypedtypeConstruction(){
    console.log(this.statutTerre)
    if(this.statutTerre.id){
      console.log("_--------------------Edit-------------------------")
      this.statutTerreService.editStatutTerre(this.statutTerre).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getTypeConstructionAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")
      this.statutTerreService.createStatutTerre(this.statutTerre).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getTypeConstructionAll()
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

  editStatutTerre(statutTerre:StatutTerre){
    this.statutTerre=statutTerre;
    this.openDialog=true;
  }

  deleteStatutTerre(statutTerre:StatutTerre){
    this.statutTerre=statutTerre;
    console.log(this.statutTerre)
    this.deleteProductDialog = true;
 
   }
 
   confirmDelete() {
     this.deleteProductDialog = false;
     this.statutTerreService.deleteStatutTerre(this.statutTerre.id || 0).subscribe(
       {
         next:(result)=>{
           console.log(result);
           this.getTypeConstructionAll();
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
