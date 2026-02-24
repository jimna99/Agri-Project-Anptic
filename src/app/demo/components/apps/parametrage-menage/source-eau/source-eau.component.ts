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
import { Sourceeau } from 'src/app/demo/api/source-eau';
import { SourceeauService } from 'src/app/demo/service/sourceeau.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';

@Component({
  selector: 'app-source-eau',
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
  providers: [MessageService, ConfirmationService],
  templateUrl: './source-eau.component.html',
  styleUrl: './source-eau.component.scss'
})
export class SourceEauComponent {

  source:Sourceeau={};
  openDialog:boolean=false;
  submitted: boolean = false;
  sources:Sourceeau[]=[];
  deleteSourceDialog: boolean = false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    
    public sourceService:SourceeauService,
  ) { }

    ngOnInit() {
      this.getsources();
   }



   getsources(){
    this.sourceService.getAllSourceeau().subscribe({
        next:(result)=>{
            console.log(result)
            this.sources=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
}

   showDialog() {
    this.source = {};
    this.submitted = false;
    this.openDialog = true;
  }
  
  
   hideDialog() {
    this.openDialog = false;
    this.submitted = false;
  }
  
  
  create(){
    console.log("user",this.source);
      if(this.source.id){
        this.sourceService.editSourceeau(this.source).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
              this.getsources();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
    
          }
        })
      }
      else{
        this.source.etat = false;
        this.sourceService.createSourceeau(this.source).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
              this.getsources();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
    
          }
        })
      }
    
    }
  
  
    editSource(source: Sourceeau) {
      this.source = source
      this.openDialog = true;
    }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}


deletesource(source: Sourceeau) {
  this.deleteSourceDialog = true;
  this.source = { ...source };

}

confirmDelete() {
this.deleteSourceDialog = false;

  
    this.sourceService.deleteSourceeau(Number(this.source.id)).subscribe({
      next:(result)=>{
        this.getsources();
        this.messageService.add({severity:'info', summary:'Confirmed', detail:'L\'element a tété archivé avec succès'});
      },
      complete:()=>{},
      error:(error)=>{}
    })

  
  
  }

}
