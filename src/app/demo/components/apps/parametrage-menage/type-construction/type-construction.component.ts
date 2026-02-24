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
import { TypeconstructionService } from 'src/app/demo/service/typeconstruction.service';
import { TypeConstruction } from 'src/app/demo/api/typeconstruction';

@Component({
  selector: 'app-type-construction',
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
  templateUrl: './type-construction.component.html',
  styleUrl: './type-construction.component.scss'
})
export class TypeConstructionComponent {

  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  typeconstruction!:TypeConstruction;
  typeconstructions!:TypeConstruction[];

detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public typeconstructionService:TypeconstructionService,

  ) { }

    ngOnInit() {
      this.getTypeConstructionAll();
   }

   getTypeConstructionAll(){
    this.typeconstructionService.getAllTypeconstruction().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.typeconstructions=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  
  openNew(){
    this.typeconstruction={};
    this.openDialog=true;
  }

  savetypedtypeConstruction(){
    console.log(this.typeconstruction)
    if(this.typeconstruction.id){
      console.log("_--------------------Edit-------------------------")
      this.typeconstructionService.editTypeconstruction(this.typeconstruction).subscribe({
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
      this.typeconstructionService.createTypeconstruction(this.typeconstruction).subscribe({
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

  editConstruction(typeconstruction:TypeConstruction){
    this.typeconstruction=typeconstruction;
    this.openDialog=true;
  }

  deleteConstruction(typeconstruction:TypeConstruction){
    this.typeconstruction=typeconstruction;
    console.log(this.typeconstruction)
    this.deleteProductDialog = true;
 
   }
 
   confirmDelete() {
     this.deleteProductDialog = false;
     this.typeconstructionService.deleteTypeconstruction(this.typeconstruction.id || 0).subscribe(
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
