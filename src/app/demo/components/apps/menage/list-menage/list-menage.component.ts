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
import { Router } from '@angular/router';
import { Menage } from 'src/app/demo/api/menage';
import { MenageService } from 'src/app/demo/service/menage.service';
import { StatutTerreService } from 'src/app/demo/service/statutService.service';
import { TypeBatimentService } from 'src/app/demo/service/typeBatiment.service';
import { TypeconstructionService } from 'src/app/demo/service/typeconstruction.service';
import { CommuneService } from 'src/app/demo/service/commune.service';

@Component({
  selector: 'app-list-menage',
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
  templateUrl: './list-menage.component.html',
  styleUrl: './list-menage.component.scss'
})
export class ListMenageComponent {
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  menage!:Menage;
  menages!:Menage[];

  communes: { [key: number]: string } = {};
  typesConstruction: { [key: number]: string } = {};
  typesBatiment: { [key: number]: string } = {};
  stautTerre: { [key: number]: string } = {};

detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private router:Router,
    private confirmationService: ConfirmationService,
    public menageService:MenageService,
    private statutTerreService: StatutTerreService,
    private typeBatimentService: TypeBatimentService,
    private typeconstructionService: TypeconstructionService,
    private communeService:CommuneService,

  ) { }

    ngOnInit() {
      this.getMenageAll();
      this.getCommuneAll();
    
    this.getStatutTerreAll();
    this.getTypebatimentAll();
    this.getSTypeconstructionAll();
   }

   getMenageAll(){
    this.menageService.getAllMenages().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.menages=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  getCommuneAll(){
    this.communeService.getAllCommune().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.communes = this.convertArrayToDict(result.data);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )

  }

  getStatutTerreAll(){
    this.statutTerreService.getAllStatutTerre().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.stautTerre = this.convertArrayToDict(result.data);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )

  }


  getTypebatimentAll(){
    this.typeBatimentService.getAllTypeBatiment().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.typesBatiment=this.convertArrayToDict(result.data);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )

  }

  getSTypeconstructionAll(){
    this.typeconstructionService.getAllTypeconstruction().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.typesConstruction=this.convertArrayToDict(result.data);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )

  }


   // Convertit un tableau [{id: number, libelle: string}] en dictionnaire {id: libelle}
   convertArrayToDict(array: { id?: number; libelle?: string }[]): { [key: number]: string } {
    return array.reduce((acc, item) => {
      if (item.id !== undefined && item.libelle !== undefined) { // Vérifie que les valeurs existent
        acc[item.id] = item.libelle;
      }
      return acc;
    }, {} as { [key: number]: string });
  }
  
  

  // Récupère le libellé correspondant à un ID donné

  getLibelle(id: number | undefined, dictionnaire: { [key: number]: string }): string {
    if (id === undefined || id === null) {
      return 'Néant'; 
    }
    return dictionnaire[id] || 'Néant'; 
  }
  
 

  
  openNew(){
    this.menage={};
    this.openDialog=true;
  }

  savetypedMenage(){
    console.log(this.menage)
    if(this.menage.id){
      console.log("_--------------------Edit-------------------------")
      this.menageService.editMenage(this.menage).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getMenageAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")
      this.menageService.createMenage(this.menage).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getMenageAll()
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

  editMenage(menage:Menage){
    this.router.navigate(['/apps/menage/update',menage.id])
  
  }

  deleteMenaget(menage:Menage){
    this.menage=menage;
    console.log(this.menage)
    this.deleteProductDialog = true;
 
   }
 
   confirmDelete() {
     this.deleteProductDialog = false;
     this.menageService.deleteMenage(this.menage.id || 0).subscribe(
       {
         next:(result)=>{
           console.log(result);
           this.getMenageAll();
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

detailsMenage(menage:Menage){
  this.router.navigate(['/apps/menage/details',menage.id])

}
}
