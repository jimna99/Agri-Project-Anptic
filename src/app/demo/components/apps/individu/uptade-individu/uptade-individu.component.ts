import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { FileUploadModule } from 'primeng/fileupload';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { RippleModule } from 'primeng/ripple';
import { ProfileCreateRoutingModule } from '../../../profile/create/profilecreate-routing.module';
import { CategoriepdiService } from 'src/app/demo/service/categoriepdi.service';
import { ClasseFrequenteService } from 'src/app/demo/service/classe-frequente.service';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { IndividuService } from 'src/app/demo/service/individu.service';
import { LienService } from 'src/app/demo/service/lien.service';
import { MatrimonialService } from 'src/app/demo/service/matrimonial.service';
import { MenageService } from 'src/app/demo/service/menage.service';
import { NationaliteService } from 'src/app/demo/service/nationalite.service';
import { NiveauinstructionService } from 'src/app/demo/service/niveauinstruction.service';
import { NiveauscolaireService } from 'src/app/demo/service/niveauscolaire.service';
import { TypedocumentService } from 'src/app/demo/service/typedocument.service';
import { VulnerabiliteService } from 'src/app/demo/service/vulnerabilite.service';
import { CategoriePdi } from 'src/app/demo/api/categorie-pdi';
import { Classe } from 'src/app/demo/api/classe';
import { Commune } from 'src/app/demo/api/commune';
import { Individu } from 'src/app/demo/api/individu';
import { Lien } from 'src/app/demo/api/lien';
import { Menage } from 'src/app/demo/api/menage';
import { NiveauInstruction } from 'src/app/demo/api/niveau-instruction';
import { Niveauscolaire } from 'src/app/demo/api/niveau-scolaire';
import { Statutmatrimoniale } from 'src/app/demo/api/statut-matrimoniale';
import { TypeDocument } from 'src/app/demo/api/typedocument';
import { Vulnerabilite } from 'src/app/demo/api/vulnerabilite';
import { Nationalite } from 'src/app/demo/api/nationalite';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { InputNumberModule } from 'primeng/inputnumber';
import { MultiSelectModule } from 'primeng/multiselect';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { SplitterModule } from 'primeng/splitter';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { ActivatedRoute, Router } from '@angular/router';
import { EtatHabita } from 'src/app/demo/api/etatHabita';
import { EtatHabitaService } from 'src/app/demo/service/etatHabita.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { Handicap } from 'src/app/demo/api/handicap';
import { HandicapService } from 'src/app/demo/service/handicap.service';

@Component({
  selector: 'app-uptade-individu',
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
    ConfirmDialogModule
  ],
  providers: [MessageService, ConfirmationService],

  templateUrl: './uptade-individu.component.html',
  styleUrl: './uptade-individu.component.scss'
})
export class UptadeIndividuComponent {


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
  individu!:Individu;
  individus!:Individu[];
  genre:{ name: string; code: string; }[] | undefined;
  nationalites!:Nationalite[];
  id!:number;
  catpdi!: CategoriePdi;
  etats!:EtatHabita[];
  handicaps!:Handicap[];

  constructor(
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
    private route:ActivatedRoute,
    private router:Router,
    public etatService:EtatHabitaService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    public handicapsService:HandicapService

  ){

  }

  ngOnInit() {
    this.getIndividuAll();
    this.individu={};
    const userData = localStorage.getItem('user');
 
    this.route.params.subscribe(params => {
      this.id = params['id']; 
      console.log(this.id);
      this.getIndividuById(this.id)

     }
    );
    this.genre=[ {name: 'Masculin', code: 'M'},
      {name: 'Feminin', code: 'F'},
    ]
  this.getNationaliteAll();
  this.getmatris();
  this.getNiveau();
  this.getniveaux();
  this.getClasseAll();
  this.getLienAll();
  this.getCommuneAll();
  this.getVulnerabiliteAll();
  this.gettypedocAll();
  this.getcatpdis();
  this.getMenageAll();
  this.getEtat();
 }


 getIndividuById(id?:number){
  this.individuService.getIndividuById(id).subscribe({
    next:(result)=>{
      console.log(result);
      this.individu=result.data;
      this.catpdiService.getCatPdiById(this.individu.categoriePersonneId).subscribe(
        {
          next:(result)=>{
            this.catpdi=result.data;
            console.log(this.catpdi)
          },
          error(err) {
              
          },
        }
      );
      if(this.individu){
        if(this.individu.typeDocumentIds){
          this.typedocumentService.getAllTypedocument().subscribe(
            {
              next:(result)=>{
                console.log(result);
                this.typedocuments=result.data;
                const length = this.individu?.typeDocumentIds?.length ?? 0;
                console.log(length);
                for(let i=0;i<length;i++){
                  this.typedocuments = this.typedocuments.filter(u => u.id == this.individu?.typeDocumentIds?.[i]);
                }
                
              },
              complete:()=>{},
              error:(error)=>{
                console.log(error)
              }
            }
          )
        }
      }
    },
    complete:()=>{},
    error:(erreur)=>{}
  })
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
    this.handicapsService.getAllVulnerabilites().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.handicaps=result.data;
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
  getEtat(){
    this.etatService.getAlletatHabita().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.etats=result.data;
          console.log(this.etats)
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


  setRole(role: 'membre' | 'poFocal' | 'chefMenage') {
    this.individu.membre = role === 'membre';
    this.individu.poFocal = role === 'poFocal';
    this.individu.chefMenage = role === 'chefMenage';
}

   fermerModal(){
    this.router.navigate(['/apps/individu/list'])
  }

  saveIndividu(){
    console.log(this.individu)
    if(this.individu.id){
      console.log("_--------------------Edit-------------------------")
      this.confirmationService.confirm({
        message: 'Voulez-vous modifier les informations de cette personne?',
        acceptLabel:'Oui',
        rejectLabel:'Non',
        header: 'Modifier personne',
        icon: 'pi pi-exclamation-triangle',
        acceptButtonStyleClass:'acceptButton',
      accept: () => {
        this.individuService.editIndividu(this.individu).subscribe({
          next:(result)=>{
            console.log(result);
            //this.openDialog=false;
            this.router.navigate(['/apps/individu/list']);
            this.messageService.add({severity:'success', summary: 'Successful', detail: 'Ok', life: 3000});      

          },
          complete:()=>{},
          error:(erreur)=>{
            console.log(erreur);
            this.messageService.add({severity:'error', summary: "Erreur", detail: ' Modification non effetive', life: 3000});

          }
        })
      },
      reject:()=>{
        this.messageService.add({severity:'error', summary: 'error', detail: ' Annuler', life: 3000});
      }
    });
  
     
    }
    else{
      console.log("_--------------------Create-------------------------")
      this.confirmationService.confirm({
        message: 'Voulez-vous Enregistrer les informations de cette personne?',
        acceptLabel:'Oui',
        rejectLabel:'Non',
        header: 'Modifier personne',
        icon: 'pi pi-exclamation-triangle',
        acceptButtonStyleClass:'acceptButton',
      accept: () => {
        this.individuService.createIndividu(this.individu).subscribe({
          next:(result)=>{
            console.log(result);
            this.router.navigate(['/apps/individu/list'])
          },
          complete:()=>{},
          error:(erreur)=>{
            console.log(erreur)
          }
        })
      },
      reject:()=>{
        this.messageService.add({severity:'error', summary: 'error', detail: ' Annuler', life: 3000});
      }
    });
    
    }
   
    
  }
}
