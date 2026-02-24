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
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { ProfileCreateRoutingModule } from '../../../profile/create/profilecreate-routing.module';
import { Individu } from 'src/app/demo/api/individu';
import { IndividuService } from 'src/app/demo/service/individu.service';
import { MenageService } from 'src/app/demo/service/menage.service';
import { Observable } from 'rxjs';
import { Menage } from 'src/app/demo/api/menage';
import { DividerModule } from 'primeng/divider';
import { NationaliteService } from 'src/app/demo/service/nationalite.service';
import { Nationalite } from 'src/app/demo/api/nationalite';
import { MatrimonialService } from 'src/app/demo/service/matrimonial.service';
import { Statutmatrimoniale } from 'src/app/demo/api/statut-matrimoniale';
import { NiveauinstructionService } from 'src/app/demo/service/niveauinstruction.service';
import { NiveauInstruction } from 'src/app/demo/api/niveau-instruction';
import { Niveauscolaire } from 'src/app/demo/api/niveau-scolaire';
import { NiveauscolaireService } from 'src/app/demo/service/niveauscolaire.service';
import { Classe } from 'src/app/demo/api/classe';
import { ClasseFrequenteService } from 'src/app/demo/service/classe-frequente.service';
import { Lien } from 'src/app/demo/api/lien';
import { LienService } from 'src/app/demo/service/lien.service';
import { Commune } from 'src/app/demo/api/commune';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { Vulnerabilite } from 'src/app/demo/api/vulnerabilite';
import { VulnerabiliteService } from 'src/app/demo/service/vulnerabilite.service';
import { MultiSelectModule } from 'primeng/multiselect';
import { TypeDocument } from 'src/app/demo/api/typedocument';
import { TypedocumentService } from 'src/app/demo/service/typedocument.service';
import { CategoriePdi } from 'src/app/demo/api/categorie-pdi';
import { CategoriepdiService } from 'src/app/demo/service/categoriepdi.service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'app-list-individu',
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
    SplitterModule,
    CommonModule,
		FormsModule,
		ProfileCreateRoutingModule,
		ButtonModule,
		RippleModule,
		InputTextModule,
		DropdownModule,
		FileUploadModule,
		InputTextareaModule,
		InputGroupModule,
		InputGroupAddonModule,
    DividerModule,
    MultiSelectModule,
    ProgressSpinnerModule

  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './list-individu.component.html',
  styleUrl: './list-individu.component.scss'
})
export class ListIndividuComponent {
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  individu!:Individu;
  individus!:Individu[];
  genre:{ name: string; code: string; }[] | undefined;
  
  nationalites!:Nationalite[];

detailsDialog:boolean=false;
  countries: { name: string; code: string; }[] | undefined;
  matris:Statutmatrimoniale[]=[];
  niveaux:NiveauInstruction[]=[];
  niveauxScolaire:Niveauscolaire[]=[];
  classeFrequentes!:Classe[];
  liens!:Lien[];
  communes!:Commune[];
  vulnerabilites!:Vulnerabilite[];
  typedocuments!:TypeDocument[];
  catpdis:CategoriePdi[]=[];
  menages!:Menage[];
  loading=false;

  constructor(
    private messageService: MessageService,
    private router:Router,
    private confirmationService: ConfirmationService,
    public individuService:IndividuService,
    public menageService:MenageService,
    public nationaliteService:NationaliteService,
    public matriService:MatrimonialService,
    public niveauService:NiveauinstructionService,
    public niveauScolaireService:NiveauscolaireService,
    public classeService:ClasseFrequenteService,
    public lienService:LienService,
    public communeService:CommuneService,
    public vulnerabiliteService:VulnerabiliteService,
    public typedocumentService:TypedocumentService,
    public catpdiService:CategoriepdiService,
  ) { }

    ngOnInit() {
      this.loading=true;
      this.getIndividuAll();
      this.genre=[ {name: 'Masculin', code: 'M'},
        {name: 'Feminin', code: 'F'},
      ]
  /*  this.getNationaliteAll();
    this.getmatris();
    this.getNiveau();
    this.getniveaux();
    this.getClasseAll();
    this.getLienAll();
    this.getCommuneAll();
    this.getVulnerabiliteAll();
    this.gettypedocAll();
    this.getcatpdis();
    this.getMenageAll()*/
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


   getVulnerabiliteAll(){
    this.vulnerabiliteService.getAllVulnerabilites().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.vulnerabilites=result.data;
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
          this.communes=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

   getLienAll(){
    this.lienService.getAllLiens().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.liens=result.data;
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
   }
   getIndividuAll(){
    this.individuService.getAllIndividus().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.individus=result.data;
          if(this.individus){
            this.loading=false;
          }
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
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


  getniveaux(){
    this.niveauScolaireService.getAllNiveaux().subscribe({
        next:(result)=>{
            console.log(result)
            this.niveauxScolaire=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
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

  getmatris(){
    this.matriService.getAllMatris().subscribe({
        next:(result)=>{
            console.log(result)
            this.matris=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
}

  getNationaliteAll(){
    this.nationaliteService.getAllNationalites().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.nationalites=result.data;
          console.log(this.nationalites)
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
   }
  
  openNew(){
    this.individu={};
    this.openDialog=true;
  }

  saveIndividu(){
    console.log(this.individu)
    if(this.individu.id){
      console.log("_--------------------Edit-------------------------")
      this.individuService.editIndividu(this.individu).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getIndividuAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")
      this.individuService.createIndividu(this.individu).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getIndividuAll()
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

  editIndividu(individu:Individu){
    this.individu=individu;
   // this.individu={};
    console.log(this.individu)
   // this.openDialog=true;
    this.router.navigate(['/apps/individu/update',individu.id])

  }

  deleteIndividu(individu:Individu){
    this.individu=individu;
    console.log(this.individu)
    this.deleteProductDialog = true;
 
   }
 
   confirmDelete() {
     this.deleteProductDialog = false;
     this.individuService.deleteIndividu(this.individu.id || 0).subscribe(
       {
         next:(result)=>{
           console.log(result);
           this.getIndividuAll();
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

  detailsIndividu(individu:Individu){
    this.router.navigate(['/apps/individu/details',individu.id])

  }

  getMenage(menageId: number): Observable<Menage> {
    return this.menageService.getMenageById(menageId);
  }
  

}
