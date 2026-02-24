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
import { Classe } from 'src/app/demo/api/classe';
import { ClasseFrequenteService } from 'src/app/demo/service/classe-frequente.service';

@Component({
  selector: 'app-classe-frequente',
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
  templateUrl: './classe-frequente.component.html',
  styleUrl: './classe-frequente.component.scss'
})
export class ClasseFrequenteComponent {

 
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  classeFrequente!:Classe;
  classeFrequentes!:Classe[];

detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public provinceService:ProvinceService,
    public communeService:CommuneService,
    public classeService:ClasseFrequenteService,

  ) { }

    ngOnInit() {
      this.getClasseAll();
   }

   getClasseAll(){
    this.classeService.getAllClasse().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.classeFrequentes=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  
  openNew(){
    this.classeFrequente={};
    this.openDialog=true;
  }

  saveClasse(){
    console.log(this.classeFrequente)
    if(this.classeFrequente.id){
      console.log("_--------------------Edit-------------------------")
      this.classeService.editClasse(this.classeFrequente).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getClasseAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")
      this.classeService.createClasse(this.classeFrequente).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getClasseAll()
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

  editClasse(classe:Classe){
    this.classeFrequente=classe;
    this.openDialog=true;
  }

  deleteClasse(classe:Classe){
    this.classeFrequente=classe;
    console.log(this.classeFrequente)
    this.deleteProductDialog = true;
 
   }
 
   confirmDelete() {
     this.deleteProductDialog = false;
     this.classeService.deleteClasse(this.classeFrequente.id || 0).subscribe(
       {
         next:(result)=>{
           console.log(result);
           this.getClasseAll();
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
