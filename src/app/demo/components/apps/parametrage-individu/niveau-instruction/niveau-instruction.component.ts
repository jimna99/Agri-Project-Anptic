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
import { CategoriePdi } from 'src/app/demo/api/categorie-pdi';
import { CategoriepdiService } from 'src/app/demo/service/categoriepdi.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { NiveauInstruction } from 'src/app/demo/api/niveau-instruction';
import { NiveauinstructionService } from 'src/app/demo/service/niveauinstruction.service';

@Component({
  selector: 'app-niveau-instruction',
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
  templateUrl: './niveau-instruction.component.html',
  styleUrl: './niveau-instruction.component.scss',
  providers: [MessageService, ConfirmationService]
})
export class NiveauInstructionComponent {

  niveau:NiveauInstruction={};
  openDialog:boolean=false;
  submitted: boolean = false;
  niveaux:NiveauInstruction[]=[];
  deleteNiveauDialog: boolean = false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    
    public niveauService:NiveauinstructionService,
  ) { }

    ngOnInit() {
      this.getNiveau();
   }



   getNiveau(){
    this.niveauService.getAllNiveau().subscribe({
        next:(result)=>{
            console.log(result)
            this.niveaux=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
}

   showDialog() {
    this.niveau = {};
    this.submitted = false;
    this.openDialog = true;
  }
  
  
   hideDialog() {
    this.openDialog = false;
    this.submitted = false;
  }
  
  
  create(){
    console.log("user",this.niveau);
      if(this.niveau.id){
        this.niveauService.editNiveau(this.niveau).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
              this.getNiveau();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
    
          }
        })
      }
      else{
        this.niveau.etat = false;
        this.niveauService.createNiveau(this.niveau).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
              this.getNiveau();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
    
          }
        })
      }
    
    }
  
  
    editcatpdi(niveau: NiveauInstruction) {
      this.niveau = niveau
      this.openDialog = true;
    }


    deletecatpdi(niveau: NiveauInstruction) {
      this.deleteNiveauDialog = true;
      this.niveau = { ...niveau };
  
  }

  confirmDelete() {
    this.deleteNiveauDialog = false;
    
      
        this.niveauService.deleteNiveau(Number(this.niveau.id)).subscribe({
          next:(result)=>{
            this.getNiveau();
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
