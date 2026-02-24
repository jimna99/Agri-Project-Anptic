import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, MessageService, SelectItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { DropdownModule } from 'primeng/dropdown';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { ListboxModule } from 'primeng/listbox';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { RippleModule } from 'primeng/ripple';
import { SliderModule } from 'primeng/slider';
import { SplitButtonModule } from 'primeng/splitbutton';
import { Table, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Accessecole } from 'src/app/demo/api/accessecole';
import { Article } from 'src/app/demo/api/article';
import { Besoins } from 'src/app/demo/api/besoint';
import { Commune } from 'src/app/demo/api/commune';
import { Contrainteabri } from 'src/app/demo/api/contrainteabri';
import { Incidentsurenfant } from 'src/app/demo/api/incidentsurenfant';
import { Menage } from 'src/app/demo/api/menage';
import { Moyensubsistance } from 'src/app/demo/api/moyensubsistance';
import { Raisonnonscolarisation } from 'src/app/demo/api/raison-non-scolarisation';
import { RaisonAgricole } from 'src/app/demo/api/raisonAgricole';
import { Raisontension } from 'src/app/demo/api/raisontension';
import { Sourceeau } from 'src/app/demo/api/source-eau';
import { SourceRevenu } from 'src/app/demo/api/source-revenu';
import { StatutTerre } from 'src/app/demo/api/statutTerre';
import { Typeabri } from 'src/app/demo/api/typeabri';
import { TypeBatiment } from 'src/app/demo/api/typebatiment';
import { TypeConstruction } from 'src/app/demo/api/typeconstruction';
import { AccessecoleService } from 'src/app/demo/service/accessecole.service';
import { ArticleService } from 'src/app/demo/service/article.service';
import { BesoinsUrgentService } from 'src/app/demo/service/besoinsurgent.service';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { ContrainteabriService } from 'src/app/demo/service/contrainteabri.service';
import { DifficulteService } from 'src/app/demo/service/difficulte.service';
import { IncidentsurenfantService } from 'src/app/demo/service/incidentsurenfant.service';
import { MenageService } from 'src/app/demo/service/menage.service';
import { MoyensubsistanceService } from 'src/app/demo/service/moyensubsistance.service';
import { RaisonagricoleService } from 'src/app/demo/service/raisonagricole';
import { RaisonnonscolarisationService } from 'src/app/demo/service/raisonnonscolarisation.service';
import { RaisonTensionService } from 'src/app/demo/service/raisontension.service';
import { SourceeauService } from 'src/app/demo/service/sourceeau.service';
import { SourcerevenueService } from 'src/app/demo/service/sourcerevenue.service';
import { StatutTerreService } from 'src/app/demo/service/statutService.service';
import { TypeabriService } from 'src/app/demo/service/typeabri.service';
import { TypeBatimentService } from 'src/app/demo/service/typeBatiment.service';
import { TypeconstructionService } from 'src/app/demo/service/typeconstruction.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';

@Component({
  selector: 'app-details-menage',
  standalone: true,
  imports: [
    ToolbarModule,
    SplitButtonModule,
    TableModule,
    SliderModule,
    ToastModule,
    TagModule,
    DialogModule,
    FileUploadModule,
    InputNumberModule,
    DividerModule,
    DropdownModule,
    ListboxModule,
    FormsModule,

    CommonModule,
		CrudRoutingModule,
	
		ButtonModule,
		RippleModule,
	
		RatingModule,
		InputTextModule,
		InputTextareaModule,
		
		RadioButtonModule,
		
  ],
  templateUrl: './details-menage.component.html',
  styleUrl: './details-menage.component.scss',
  providers: [MessageService, ConfirmationService],
})
export class DetailsMenageComponent {


  id: number | null = null;


  detailData:Menage={};
  dataCommune: Commune={};
  dataContrainte: Contrainteabri={};
  dataMoyenSubsistance: Moyensubsistance={};
  dataSourceEau: Sourceeau={};
  dataStatutTerre: StatutTerre={};
  dataTypeBatiment: TypeBatiment={};
  dataTypeConstruction: TypeConstruction={};

  besoinsOptions: Besoins[] = []; 
  besoins: any[] = [];
  selectedBesoins: Besoins[] = []; 

  articlesOptions: Article[] = []; 
  articles: any[] = [];
  selectedArticles: Article[] = []; 


  besoinsecoleOptions: Accessecole[] = []; 
  besoinsecoles: any[] = [];
  selectedBesoinsecoles: Accessecole[] = []; 

  difficultesAccesSoinOptions: Accessecole[] = [];
  difficultesAccesSoin: any[] = [];
  selecteddifficultesAccesSoin: Accessecole[] = [];

  incidentsEnfantsOptions: Incidentsurenfant[] = [];
  incidentsEnfants: any[] = [];
  selectedincidentsEnfants: Incidentsurenfant[] = [];

  raisonsNonPratiqueAgricoleOptions: RaisonAgricole[] = [];
  raisonsNonPratiqueAgricole: any[] = [];
  selectedraisonsNonPratiqueAgricole: RaisonAgricole[] = [];

  raisonsNonScolarisationOptions: Raisonnonscolarisation[] = [];
  raisonsNonScolarisation: any[] = [];
  selectedraisonsNonScolarisation: Raisonnonscolarisation[] = [];

  raisonsTensionsOptions: Raisontension[] = [];
  raisonsTensions: any[] = [];
  selectedraisonsTensions: Raisontension[] = [];

  typesAbriOptions: Typeabri[] = [];
  typesAbri: any[] = [];
  selectedtypesAbri: Typeabri[] = [];

  sourceRevenusOptions: SourceRevenu[] = [];
  sourceRevenus: any[] = [];
  selectedtsourceRevenu: SourceRevenu[] = [];




  //
  menage!:Menage;
  menages!:Menage[];

  menageLiesList: Menage[] = [];
  communes: { [key: number]: string } = {};
  typesConstruction: { [key: number]: string } = {};
  typesBatiment: { [key: number]: string } = {};
  stautTerre: { [key: number]: string } = {};

  
  



  constructor(private route: ActivatedRoute,private router: Router, private menageService:MenageService,
    private messageService: MessageService, private communeService:CommuneService,
    private contrainteAbriService: ContrainteabriService , private moyensubsistanceService: MoyensubsistanceService,
    private sourceeauService: SourceeauService,
    private statutTerreService: StatutTerreService,
    private typeBatimentService: TypeBatimentService,
    private typeconstructionService: TypeconstructionService,
    private besoinsurgantService: BesoinsUrgentService,
    private articleService: ArticleService,
    private accesecoleService: AccessecoleService,
    
    private difficultesAccesSoinService: DifficulteService,
    private incidentsEnfanttService: IncidentsurenfantService,
    private raisonsNonPratiqueAgricoleService: RaisonagricoleService,
    private raisonsNonScolarisationService: RaisonnonscolarisationService,
    private raisonsTensionService: RaisonTensionService,
    private typesAbriService: TypeabriService,
    private sourceRevenusService: SourcerevenueService) { }


  ngOnInit(): void {

    this.getBesoinsUrgentAll();
    this.getArticlesAll();
    this.getAccesEcoleAll();
    this.getdifficultesAccesSoinAll();
    this.getincidentsurenfantAll();
    this.getraisononagricoleAll();
    this.getraisononscolarisationAll();
    this.getraisontensionAll();
    this.gettypeAbriAll();
    this.getsourceRevenusAll();
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id) {
      this.loadDetailData(this.id);
      
    } else {
      console.error('ID non trouvé');
    };
    


    

    
  }



  getBesoinsUrgentAll(){
    this.besoinsurgantService.getAllBesoinsurgent().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.besoinsOptions=result.data;

          this.besoins = this.besoinsOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.besoins);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }


  getArticlesAll(){
    this.articleService.getAllArticles().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.articlesOptions=result.data;

          this.articles = this.articlesOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.articlesOptions);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  getAccesEcoleAll(){
    this.accesecoleService.getAllAccessecoles().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.besoinsecoleOptions=result.data;

          this.besoinsecoles = this.besoinsecoleOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.besoinsecoleOptions);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  getdifficultesAccesSoinAll(){
    this.difficultesAccesSoinService.getAllDifficulte().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.difficultesAccesSoinOptions=result.data;

          this.difficultesAccesSoin = this.difficultesAccesSoinOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.difficultesAccesSoin);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  getincidentsurenfantAll(){
    this.incidentsEnfanttService.getAllIncidentsurenfants().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.incidentsEnfantsOptions=result.data;

          this.incidentsEnfants = this.incidentsEnfantsOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.incidentsEnfants);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  getraisononagricoleAll(){
    this.raisonsNonPratiqueAgricoleService.getAllRaison().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.raisonsNonPratiqueAgricoleOptions=result.data;

          this.raisonsNonPratiqueAgricole = this.raisonsNonPratiqueAgricoleOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.raisonsNonPratiqueAgricole);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }


  getraisononscolarisationAll(){
    this.raisonsNonScolarisationService.getAllscolarisation().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.raisonsNonScolarisationOptions=result.data;

          this.raisonsNonScolarisation = this.raisonsNonScolarisationOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.raisonsNonScolarisation);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }


  getraisontensionAll(){
    this.raisonsTensionService.getAllRaison().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.raisonsTensionsOptions=result.data;

          this.raisonsTensions = this.raisonsTensionsOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.raisonsTensions);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }
 
 
  gettypeAbriAll(){
    this.typesAbriService.getAllTypeabris().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.typesAbriOptions=result.data;

          this.typesAbri = this.typesAbriOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.typesAbri);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }


  getsourceRevenusAll(){
    this.sourceRevenusService.getAllSourcerevenue().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.sourceRevenusOptions=result.data;

          this.sourceRevenus = this.sourceRevenusOptions.map(b => ({
            label: b.libelle, 
            value: b.id       
          }));
          console.log("this.besoinsOptions",this.sourceRevenus);
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  
  loadDetailData(id: number): void {
    this.menageService.getMenageById(id).subscribe(
      data => {
        this.detailData = data; // Stocke les données récupérées
        console.log('Données récupérées:', this.detailData);

        //Commune
        if(this.detailData.communeId){


          this.communeService.getCommuneById(this.detailData.communeId).subscribe(
            data => {
              this.dataCommune = data.data; // Stocke les données récupérées
              console.log('Données récupérées :', this.dataCommune);

              



            },
            error => {
              console.error('Erreur lors de la récupération des détails:', error);
            }
          );


        }
        // contrainte abri

        if (this.detailData.contrainteAbriId) {
          this.contrainteAbriService.getContrainteabriById(this.detailData.contrainteAbriId).subscribe(
            data => {
              this.dataContrainte = data.data; // Stocke les données récupérées
              console.log('Données contrainte abri:', this.dataContrainte);
            },
            error => {
              console.error('Erreur lors de la récupération des détails de la contrainte abri:', error);
            }
          );
        }

        //Moyen subsistence

        if (this.detailData.moyenSubsistanceId) {
          this.moyensubsistanceService.getMoyensubsistanceById(this.detailData.moyenSubsistanceId).subscribe(
            data => {
              this.dataMoyenSubsistance = data.data; // Stocke les données récupérées
              console.log('Données contrainte abri:', this.dataMoyenSubsistance);
            },
            error => {
              console.error('Erreur lors de la récupération des détails de la contrainte abri:', error);
            }
          );
        }

        //Source eau

        if (this.detailData.sourceEauId) {
          this.sourceeauService.getSourceeauriById(this.detailData.sourceEauId).subscribe(
            data => {
              this.dataSourceEau = data.data; // Stocke les données récupérées
              console.log('Données contrainte sourceeauService:', this.dataSourceEau);
            },
            error => {
              console.error('Erreur lors de la récupération des détails de la contrainte abri:', error);
            }
          );
        }

        //Statut Terre
        if (this.detailData.statutTerreId) {
          this.statutTerreService.getStatutTerreById(this.detailData.statutTerreId).subscribe(
            data => {
              this.dataStatutTerre = data.data; // Stocke les données récupérées
              console.log('Données contrainte abri:', this.dataStatutTerre);
            },
            error => {
              console.error('Erreur lors de la récupération des détails de la contrainte abri:', error);
            }
          );
        }

        // type batiment

        if (this.detailData.typeBatimentId) {
          this.typeBatimentService.getTypeBatimentById(this.detailData.typeBatimentId).subscribe(
            data => {
              this.dataTypeBatiment = data.data; // Stocke les données récupérées
              console.log('Données contrainte abri:', this.dataTypeBatiment);
            },
            error => {
              console.error('Erreur lors de la récupération des détails de la contrainte abri:', error);
            }
          );
        }

        // Type construction
        if (this.detailData.typeConstructionId) {
          this.typeconstructionService.getTypeconstructionById(this.detailData.typeConstructionId).subscribe(
            data => {
              this.dataTypeConstruction = data.data; // Stocke les données récupérées
              console.log('Données contrainte abri:', this.dataTypeConstruction);
            },
            error => {
              console.error('Erreur lors de la récupération des détails de la contrainte abri:', error);
            }
          );
        }

        //besoins urgents
        if (this.detailData?.besoinsUrgentsIds && Array.isArray(this.detailData.besoinsUrgentsIds)) {
          this.selectedBesoins = this.besoins.filter(b => 
            this.detailData.besoinsUrgentsIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedBesoins);
        } else {
          this.selectedBesoins = [];
        }
        

        //articles

        if (this.detailData?.articlesPossedesIds && Array.isArray(this.detailData.articlesPossedesIds)) {
          this.selectedArticles = this.articles.filter(b => 
            this.detailData.articlesPossedesIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedArticles);
        } else {
          this.selectedArticles = [];
        }

        //besoins pour acces ecoles

         if (this.detailData?.besoinsPourAccesEcoleIds && Array.isArray(this.detailData.besoinsPourAccesEcoleIds)) {
          this.selectedBesoinsecoles = this.besoinsecoles.filter(b => 
            this.detailData.besoinsPourAccesEcoleIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedBesoinsecoles);
        } else {
          this.selectedBesoinsecoles = [];
        }

        //difficulte acces soins

        if (this.detailData?.difficultesAccesSoinIds && Array.isArray(this.detailData.difficultesAccesSoinIds)) {
          this.selecteddifficultesAccesSoin = this.difficultesAccesSoin.filter(b => 
            this.detailData.difficultesAccesSoinIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selecteddifficultesAccesSoin);
        } else {
          this.selecteddifficultesAccesSoin = [];
        }

        //Incodent sur enfant

        if (this.detailData?.incidentsEnfantsIds && Array.isArray(this.detailData.incidentsEnfantsIds)) {
          this.selectedincidentsEnfants = this.incidentsEnfants.filter(b => 
            this.detailData.incidentsEnfantsIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedincidentsEnfants);
        } else {
          this.selectedincidentsEnfants = [];
        }

        //Raison  pratique non argicole

        if (this.detailData?.raisonsNonPratiqueAgricoleIds && Array.isArray(this.detailData.raisonsNonPratiqueAgricoleIds)) {
          this.selectedraisonsNonPratiqueAgricole = this.raisonsNonPratiqueAgricole.filter(b => 
            this.detailData.raisonsNonPratiqueAgricoleIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedraisonsNonPratiqueAgricole);
        } else {
          this.selectedraisonsNonPratiqueAgricole = [];
        }


        //Raison  non non scolaristaion

        if (this.detailData?.raisonsNonScolarisationIds && Array.isArray(this.detailData.raisonsNonScolarisationIds)) {
          this.selectedraisonsNonScolarisation = this.raisonsNonScolarisation.filter(b => 
            this.detailData.raisonsNonScolarisationIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedraisonsNonScolarisation);
        } else {
          this.selectedraisonsNonScolarisation = [];
        }


        //Raison  tnsion n

        if (this.detailData?.raisonsTensionsIds && Array.isArray(this.detailData.raisonsTensionsIds)) {
          this.selectedraisonsTensions = this.raisonsTensions.filter(b => 
            this.detailData.raisonsTensionsIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedraisonsTensions);
        } else {
          this.selectedraisonsTensions = [];
        }

        //type  abri  

        if (this.detailData?.typesAbriIds && Array.isArray(this.detailData.typesAbriIds)) {
          this.selectedtypesAbri = this.typesAbri.filter(b => 
            this.detailData.typesAbriIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedtypesAbri);
        } else {
          this.selectedtypesAbri = [];
        }

        //Source de revenus

        if (this.detailData?.sourceRevenusIds && Array.isArray(this.detailData.sourceRevenusIds)) {
          this.selectedtsourceRevenu = this.sourceRevenus.filter(b => 
            this.detailData.sourceRevenusIds!.includes(b.value)  // Comparaison avec b.value
          );

          console.log("this.selectedBesoins",this.selectedtsourceRevenu);
        } else {
          this.selectedtsourceRevenu = [];
        }


         //Menages liés

         if (this.detailData?.menagesLies && this.detailData.menagesLies.length > 0) {
          this.menageLiesList = this.detailData.menagesLies;  
          console.log("this.menageLiesList", this.menageLiesList);
        } else {
          this.menageLiesList = [];  // Sinon, on l'initialise à un tableau vide
        }

         

         
      },
      error => {
        console.error('Erreur lors de la récupération des détails:', error);
      }
    );

  }


  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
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
}
