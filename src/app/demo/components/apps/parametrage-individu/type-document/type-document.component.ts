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
import { Classe } from 'src/app/demo/api/classe';
import { ClasseFrequenteService } from 'src/app/demo/service/classe-frequente.service';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { ProvinceService } from 'src/app/demo/service/province.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { TypeDocument } from 'src/app/demo/api/typedocument';
import { TypedocumentService } from 'src/app/demo/service/typedocument.service';

@Component({
  selector: 'app-type-document',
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
  templateUrl: './type-document.component.html',
  styleUrl: './type-document.component.scss'
})
export class TypeDocumentComponent {


  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  typedocument!:TypeDocument;
  typedocuments!:TypeDocument[];

detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public provinceService:ProvinceService,
    public typedocumentService:TypedocumentService,

  ) { }

    ngOnInit() {
      this.gettypedocAll();
   }

   gettypedocAll(){
    this.typedocumentService.getAllTypedocument().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.typedocuments=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  
  openNew(){
    this.typedocument={};
    this.openDialog=true;
  }

  savetypedocument(){
    console.log(this.typedocument)
    if(this.typedocument.id){
      console.log("_--------------------Edit-------------------------")
      this.typedocumentService.editTypedocument(this.typedocument).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.gettypedocAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")
      this.typedocumentService.createTypedocument(this.typedocument).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.gettypedocAll()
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

  edittypedocument(typedocument:TypeDocument){
    this.typedocument=typedocument;
    this.openDialog=true;
  }

  deletetypedocument(typedocument:TypeDocument){
    this.typedocument=typedocument;
    console.log(this.typedocument)
    this.deleteProductDialog = true;
 
   }
 
   confirmDelete() {
     this.deleteProductDialog = false;
     this.typedocumentService.deleteTypedocument(this.typedocument.id || 0).subscribe(
       {
         next:(result)=>{
           console.log(result);
           this.gettypedocAll();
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
