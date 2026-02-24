import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { CascadeSelectModule } from 'primeng/cascadeselect';
import { CheckboxModule } from 'primeng/checkbox';
import { ChipModule } from 'primeng/chip';
import { ChipsModule } from 'primeng/chips';
import { ColorPickerModule } from 'primeng/colorpicker';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { DropdownModule } from 'primeng/dropdown';
import { FileUploadModule } from 'primeng/fileupload';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputMaskModule } from 'primeng/inputmask';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { KnobModule } from 'primeng/knob';
import { ListboxModule } from 'primeng/listbox';
import { MultiSelectModule } from 'primeng/multiselect';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SliderModule } from 'primeng/slider';
import { SplitButtonModule } from 'primeng/splitbutton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { ToolbarModule } from 'primeng/toolbar';
import { Menage } from 'src/app/demo/api/menage';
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
import { StatutTerreService } from 'src/app/demo/service/statutService.service';
import { TypeabriService } from 'src/app/demo/service/typeabri.service';
import { TypeBatimentService } from 'src/app/demo/service/typeBatiment.service';
import { TypeconstructionService } from 'src/app/demo/service/typeconstruction.service';
import { InputDemoRoutingModule } from '../../../uikit/input/inputdemo-routing.module';
import { Commune } from 'src/app/demo/api/commune';
import { Contrainteabri } from 'src/app/demo/api/contrainteabri';
import { Moyensubsistance } from 'src/app/demo/api/moyensubsistance';
import { Sourceeau } from 'src/app/demo/api/source-eau';
import { StatutTerre } from 'src/app/demo/api/statutTerre';
import { TypeBatiment } from 'src/app/demo/api/typebatiment';
import { TypeConstruction } from 'src/app/demo/api/typeconstruction';
import { CountryService } from 'src/app/demo/service/country.service';
import { Accessecole } from 'src/app/demo/api/accessecole';
import { Article } from 'src/app/demo/api/article';
import { Besoins } from 'src/app/demo/api/besoint';
import { Incidentsurenfant } from 'src/app/demo/api/incidentsurenfant';
import { Raisonnonscolarisation } from 'src/app/demo/api/raison-non-scolarisation';
import { RaisonAgricole } from 'src/app/demo/api/raisonAgricole';
import { Raisontension } from 'src/app/demo/api/raisontension';
import { Typeabri } from 'src/app/demo/api/typeabri';
import { SourceRevenu } from 'src/app/demo/api/source-revenu';
import { SourcerevenueService } from 'src/app/demo/service/sourcerevenue.service';

@Component({
  selector: 'app-updaate-menage',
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
        
        InputDemoRoutingModule,
        AutoCompleteModule,
        CalendarModule,
        ChipsModule,
        
        InputMaskModule,
        
        ColorPickerModule,
        CascadeSelectModule,
        MultiSelectModule,
        ToggleButtonModule,
        
        InputTextareaModule,
        RadioButtonModule,
        InputTextModule,
        RatingModule,
        ChipModule,
        KnobModule,
        InputSwitchModule,
        
        SelectButtonModule,
        CheckboxModule,
        ButtonModule,
        InputGroupModule,
        InputGroupAddonModule,
        
  ],
  templateUrl: './updaate-menage.component.html',
  styleUrl: './updaate-menage.component.scss',
  providers: [MessageService, ConfirmationService],
})
export class UpdaateMenageComponent {

  id: number | null = null;
  detailData:Menage={};

  communes!:Commune[];
  dataContraintes!: Contrainteabri[];
  dataMoyenSubsistances!: Moyensubsistance[];
  dataSourceEaux!: Sourceeau[];
  dataStatutTerres!: StatutTerre[];
  dataTypeBatiments!: TypeBatiment[];
  dataTypeConstructions!: TypeConstruction[];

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
  


  countries: any[] = [];
  selectedMulti: any[] = [];
  filteredCountries: any[] = [];

   menages!:Menage[];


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
    private sourceRevenusService: SourcerevenueService,
    private countryService: CountryService) { }


  ngOnInit(): void {

    this.countryService.getCountries().then((countries) => {
      this.countries = countries;
  });
    this.getCommuneAll();
    this.getContraiteAll();
    this.getMoyensubsitenceAll();
    this.getSourceeneauAll();
    this.getStatutTerreAll();
    this.getTypebatimentAll();
    this.getSTypeconstructionAll();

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
      this.getMenageById(this.id);
      
    } else {
      console.error('ID non trouvé');
    };
    


    

    
  }

  filterCountry(event: any) {
    const filtered: any[] = [];
    const query = event.query;
    for (let i = 0; i < this.countries.length; i++) {
        const country = this.countries[i];
        if (country.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
            filtered.push(country);
        }
    }

    this.filteredCountries = filtered;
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

  getContraiteAll(){
    this.contrainteAbriService.getAllContrainteabris().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.dataContraintes=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )

  }

  getMoyensubsitenceAll(){
    this.moyensubsistanceService.getAllMoyensubsistances().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.dataMoyenSubsistances=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )

  }

  getSourceeneauAll(){
    this.sourceeauService.getAllSourceeau().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.dataSourceEaux=result.data;
          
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
          this.dataStatutTerres=result.data;
          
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
          this.dataTypeBatiments=result.data;
          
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
          this.dataTypeConstructions=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )

  }



  getBesoinsUrgentAll(){
    this.besoinsurgantService.getAllBesoinsurgent().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.besoinsOptions=result.data;

          this.besoins = this.besoinsOptions.map(b => ({
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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
            libelle: b.libelle, 
            id: b.id       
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



  getMenageById(id: number): void {
    this.menageService.getMenageById(id).subscribe(
      (data) => {
        this.detailData = data; // Stocke les données du ménage récupérées
        console.log('Données du ménage récupérées :', this.detailData);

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

        // contrainte

        if(this.detailData.contrainteAbriId){


          this.contrainteAbriService.getContrainteabriById(this.detailData.contrainteAbriId).subscribe(
            data => {
              this.dataContrainte = data.data; // Stocke les données récupérées
              console.log('Données récupérées :', this.dataContrainte);

             


            },
            error => {
              console.error('Erreur lors de la récupération des détails:', error);
            }
          );
          

        }

        //Moyen subsistence
        if(this.detailData.moyenSubsistanceId){


          this.moyensubsistanceService.getMoyensubsistanceById(this.detailData.moyenSubsistanceId).subscribe(
            data => {
              this.dataMoyenSubsistance = data.data; // Stocke les données récupérées
              console.log('Données récupérées :', this.dataMoyenSubsistance);

             


            },
            error => {
              console.error('Erreur lors de la récupération des détails:', error);
            }
          );
          

        }

         //Source en eau
         if(this.detailData.sourceEauId){


          this.sourceeauService.getSourceeauriById(this.detailData.sourceEauId).subscribe(
            data => {
              this.dataSourceEau = data.data; // Stocke les données récupérées
              console.log('Données récupérées :', this.dataSourceEau);

             


            },
            error => {
              console.error('Erreur lors de la récupération des détails:', error);
            }
          );
          

        }
        

         //statut terre 
         if(this.detailData.statutTerreId){


          this.statutTerreService.getStatutTerreById(this.detailData.statutTerreId).subscribe(
            data => {
              this.dataStatutTerre = data.data; // Stocke les données récupérées
              console.log('Données récupérées :', this.dataStatutTerre);

             


            },
            error => {
              console.error('Erreur lors de la récupération des détails:', error);
            }
          );
          

        }

         //Type Batiment 
         if(this.detailData.typeBatimentId){


          this.typeBatimentService.getTypeBatimentById(this.detailData.typeBatimentId).subscribe(
            data => {
              this.dataTypeBatiment = data.data; // Stocke les données récupérées
              console.log('Données récupérées :', this.dataTypeBatiment);

             


            },
            error => {
              console.error('Erreur lors de la récupération des détails:', error);
            }
          );
          

        }

                 //Type construction 
                 if(this.detailData.typeConstructionId){


                  this.typeconstructionService.getTypeconstructionById(this.detailData.typeConstructionId).subscribe(
                    data => {
                      this.dataTypeConstruction = data.data; // Stocke les données récupérées
                      console.log('Données récupérées :', this.dataTypeConstruction);
        
                     
        
        
                    },
                    error => {
                      console.error('Erreur lors de la récupération des détails:', error);
                    }
                  );
                  
        
                }

                //besoins urgents

                if (this.detailData?.besoinsUrgentsIds && Array.isArray(this.detailData.besoinsUrgentsIds)) {
                  this.selectedBesoins = this.besoins.filter(b => 
                    this.detailData.besoinsUrgentsIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedBesoins);
                } else {
                  this.selectedBesoins = [];
                }

                //artilces 

                if (this.detailData?.articlesPossedesIds && Array.isArray(this.detailData.articlesPossedesIds)) {
                  this.selectedArticles = this.articles.filter(b => 
                    this.detailData.articlesPossedesIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedArticles);
                } else {
                  this.selectedArticles = [];
                }

                //Acces ecole 

                if (this.detailData?.besoinsPourAccesEcoleIds && Array.isArray(this.detailData.besoinsPourAccesEcoleIds)) {
                  this.selectedBesoinsecoles = this.besoinsecoles.filter(b => 
                    this.detailData.besoinsPourAccesEcoleIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedBesoinsecoles);
                } else {
                  this.selectedBesoinsecoles = [];
                }

                //Difficulté acces soins 

                if (this.detailData?.difficultesAccesSoinIds && Array.isArray(this.detailData.difficultesAccesSoinIds)) {
                  this.selecteddifficultesAccesSoin = this.difficultesAccesSoin.filter(b => 
                    this.detailData.difficultesAccesSoinIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selecteddifficultesAccesSoin);
                } else {
                  this.selecteddifficultesAccesSoin = [];
                }


                                //incidents sur enfants 

                if (this.detailData?.incidentsEnfantsIds && Array.isArray(this.detailData.incidentsEnfantsIds)) {
                  this.selectedincidentsEnfants = this.incidentsEnfants.filter(b => 
                    this.detailData.incidentsEnfantsIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedincidentsEnfants);
                } else {
                  this.selectedincidentsEnfants = [];
                }

                                 //Raiosn  non pratiques agricoles 

                if (this.detailData?.raisonsNonPratiqueAgricoleIds && Array.isArray(this.detailData.raisonsNonPratiqueAgricoleIds)) {
                  this.selectedraisonsNonPratiqueAgricole = this.raisonsNonPratiqueAgricole.filter(b => 
                    this.detailData.raisonsNonPratiqueAgricoleIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedraisonsNonPratiqueAgricole);
                } else {
                  this.selectedraisonsNonPratiqueAgricole = [];
                }
        

                                  //Raiosn  non scolarisation  

                if (this.detailData?.raisonsNonScolarisationIds && Array.isArray(this.detailData.raisonsNonScolarisationIds)) {
                  this.selectedraisonsNonScolarisation = this.raisonsNonScolarisation.filter(b => 
                    this.detailData.raisonsNonScolarisationIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedraisonsNonScolarisation);
                } else {
                  this.selectedraisonsNonScolarisation = [];
                }


                                  //Raiosn  tension   

                if (this.detailData?.raisonsTensionsIds && Array.isArray(this.detailData.raisonsTensionsIds)) {
                  this.selectedraisonsTensions = this.raisonsTensions.filter(b => 
                    this.detailData.raisonsTensionsIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedraisonsTensions);
                } else {
                  this.selectedraisonsTensions = [];
                }


                                   //type  abri   

                if (this.detailData?.typesAbriIds && Array.isArray(this.detailData.typesAbriIds)) {
                  this.selectedtypesAbri = this.typesAbri.filter(b => 
                    this.detailData.typesAbriIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedtypesAbri);
                } else {
                  this.selectedtypesAbri = [];
                }


                 //source de   revenu 

                 if (this.detailData?.sourceRevenusIds && Array.isArray(this.detailData.sourceRevenusIds)) {
                  this.selectedtsourceRevenu = this.sourceRevenus.filter(b => 
                    this.detailData.sourceRevenusIds!.includes(b.id)  // Comparaison avec b.value
                  );
        
                  console.log("this.selectedBesoins",this.selectedtsourceRevenu);
                } else {
                  this.selectedtsourceRevenu = [];
                }

      },
      (error) => {
        console.error('Erreur lors de la récupération du ménage :', error);
      }
    );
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


  saveMenage() {
    if (!this.detailData) {
      console.error("Aucune donnée à enregistrer !");
      return;
    }
  
    console.log("Données envoyées :", this.detailData);

    const updatedMenage = {
      ...this.detailData,
      besoinsUrgentsIds: this.selectedBesoins
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),
      articlesPossedesIds: this.selectedArticles
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),
      besoinsPourAccesEcoleIds: this.selectedBesoinsecoles
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),
      difficultesAccesSoinIds: this.selecteddifficultesAccesSoin
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),
      incidentsEnfantsIds: this.selectedincidentsEnfants
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),

      raisonsNonPratiqueAgricoleIds: this.selectedraisonsNonPratiqueAgricole
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),

      raisonsNonScolarisationIds: this.selectedraisonsNonScolarisation
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),

      raisonsTensionsIds: this.selectedraisonsTensions
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),

      typesAbriIds: this.selectedtypesAbri
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),
      
      sourceRevenusIds: this.selectedtsourceRevenu
        .map(b => b.id)
        .filter((id): id is number => id !== undefined),



      
    };
  
    this.menageService.editMenage(updatedMenage).subscribe(
      response => {
        console.log("Mise à jour réussie :", response);

         // Afficher un message de succès
        this.messageService.add({
          severity: 'success',
          summary: 'Succès',
          detail: 'Modification effectuée avec succès !'
        });

    // Redirection après mise à jour (ajouter un délai si nécessaire)
        setTimeout(() => this.router.navigate(['/apps/menage/list']), 2000);
            //this.router.navigate(['/apps/menage/list']); // Redirection après mise à jour
                                          
      },
      error => {
        console.error("Erreur lors de la mise à jour :", error);
      }
    );
  }
  
}
