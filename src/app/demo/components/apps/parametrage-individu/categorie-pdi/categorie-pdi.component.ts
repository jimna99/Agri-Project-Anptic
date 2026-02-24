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
import { TableModule, Table } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Niveauscolaire } from 'src/app/demo/api/niveau-scolaire';
import { NiveauscolaireService } from 'src/app/demo/service/niveauscolaire.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { CategoriePdi } from 'src/app/demo/api/categorie-pdi';
import { CategoriepdiService } from 'src/app/demo/service/categoriepdi.service';

@Component({
  selector: 'app-categorie-pdi',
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
    ReactiveFormsModule
  ],
  templateUrl: './categorie-pdi.component.html',
  styleUrl: './categorie-pdi.component.scss',
  providers: [MessageService, ConfirmationService],
})
export class CategoriePdiComponent {

  catpdi:CategoriePdi={};
  openDialog:boolean=false;
  submitted: boolean = false;
  catpdis:CategoriePdi[]=[];
  deletecatpdiDialog: boolean = false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    
    public catpdiService:CategoriepdiService,
  ) { }

    ngOnInit() {
      this.getcatpdis();
   }



   getcatpdis(){
    this.catpdiService.getAllCatPdi().subscribe({
        next:(result)=>{
            console.log(result)
            this.catpdis=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
}

   showDialog() {
    this.catpdi = {};
    this.submitted = false;
    this.openDialog = true;
  }
  
  
   hideDialog() {
    this.openDialog = false;
    this.submitted = false;
  }
  
  
  create(){
    console.log("user",this.catpdi);
      if(this.catpdi.id){
        this.catpdiService.editCatPdi(this.catpdi).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
              this.getcatpdis();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
    
          }
        })
      }
      else{
        this.catpdi.etat = false;
        this.catpdiService.createCatPdi(this.catpdi).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
              this.getcatpdis();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
    
          }
        })
      }
    
    }
  
  
    editcatpdi(catpdi: CategoriePdi) {
      this.catpdi = catpdi
      this.openDialog = true;
    }


    deletecatpdi(catpdi: CategoriePdi) {
      this.deletecatpdiDialog = true;
      this.catpdi = { ...catpdi };
  
  }

  confirmDelete() {
    this.deletecatpdiDialog = false;
    
      
        this.catpdiService.deleteCatPdi(Number(this.catpdi.id)).subscribe({
          next:(result)=>{
            this.getcatpdis();
            this.messageService.add({severity:'info', summary:'Confirmed', detail:'L\'element a tété archivé avec succès'});
          },
          complete:()=>{},
          error:(error)=>{}
        })
  
      
      
  
  
   
  }
  

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}



}
