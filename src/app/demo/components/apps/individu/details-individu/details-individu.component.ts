import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DividerModule } from 'primeng/divider';
import { SplitterModule } from 'primeng/splitter';
import { retry } from 'rxjs';
import { CategoriePdi } from 'src/app/demo/api/categorie-pdi';
import { Classe } from 'src/app/demo/api/classe';
import { Commune } from 'src/app/demo/api/commune';
import { Individu } from 'src/app/demo/api/individu';
import { Lien } from 'src/app/demo/api/lien';
import { Menage } from 'src/app/demo/api/menage';
import { Nationalite } from 'src/app/demo/api/nationalite';
import { NiveauInstruction } from 'src/app/demo/api/niveau-instruction';
import { Niveauscolaire } from 'src/app/demo/api/niveau-scolaire';
import { Statutmatrimoniale } from 'src/app/demo/api/statut-matrimoniale';
import { TypeDocument } from 'src/app/demo/api/typedocument';
import { Vulnerabilite } from 'src/app/demo/api/vulnerabilite';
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
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { EtatHabita } from 'src/app/demo/api/etatHabita';
import { EtatHabitaService } from 'src/app/demo/service/etatHabita.service';
import { HandicapService } from 'src/app/demo/service/handicap.service';
import { Handicap } from 'src/app/demo/api/handicap';

@Component({
  selector: 'app-details-individu',
  standalone: true,
  imports: [
    SplitterModule,
    DividerModule,
    CommonModule,
    ProgressSpinnerModule
  ],
  templateUrl: './details-individu.component.html',
  styleUrl: './details-individu.component.scss'
})
export class DetailsIndividuComponent {
  id:number | undefined;
  vulnerabilites!:Vulnerabilite[];
  typedocuments!:TypeDocument[];
  individu!:Individu;
  nationalite!:Nationalite;
  matris:Statutmatrimoniale | undefined
  niveaux!: NiveauInstruction;
  niveauxScolaire!: Niveauscolaire;
  classeFrequentes!:Classe
  liens!:Lien
  communeProvenance!:Commune;
  communeResidence!:Commune
  empreinteImage: string = '';
  empreinteImagedroit: string = '';
  empreinteImagepouce: string = '';

  empreinteannulairedroit: string = '';
  empreinteannulairegauche: string = '';
  empreinteauriculairedroit: string = '';
  empreinteauriculairegauche: string = '';
  empreinteindexdroit: string = '';
  empreinteindexgauche: string = '';
  empreintemajeurdroit: string = '';
  empreintemajeurgauche: string = '';
  empreintepoucedroit: string = '';
  empreintepoucegauche: string = '';
  loading=false;
  catpdis!: CategoriePdi;
  menages!:Menage;
  lien!:Lien;
  etat!:EtatHabita;
  handicaps!:Handicap[];

  constructor(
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
    public individuService:IndividuService,
    public etatService:EtatHabitaService,
    public handicapsService:HandicapService


  ){
  
  }

  ngOnInit():void{
    this.loading=true;
    const userData = localStorage.getItem('user');
    this.route.params.subscribe(params => {
      this.id = params['id']; 
      console.log(this.id)
      this.getIndividuById(this.id)
     }
    );
  }



  getIndividuById(id?:number){
    this.individuService.getIndividuById(id).subscribe({
      next:(result)=>{
        console.log(result);
        this.individu=result.data;
        this.empreinteImage = 'data:image/png;base64,' + this.individu.empreinte4dgauche;
        this.empreinteImagedroit = 'data:image/png;base64,' + this.individu.empreinte4ddroit;
        this.empreinteImagepouce = 'data:image/png;base64,' + this.individu.empreinte2pouces;
        this.empreinteannulairedroit = 'data:image/png;base64,' + this.individu.empreinteannulairedroit;
        this.empreinteannulairegauche = 'data:image/png;base64,' + this.individu.empreinteannulairegauche;
        this.empreinteauriculairedroit = 'data:image/png;base64,' + this.individu.empreinteauriculairedroit;
        this.empreinteauriculairegauche = 'data:image/png;base64,' + this.individu.empreinteauriculairegauche;
        this.empreinteindexdroit = 'data:image/png;base64,' + this.individu.empreinteindexdroit;
        this.empreinteindexgauche = 'data:image/png;base64,' + this.individu.empreinteindexgauche;
        this.empreintemajeurdroit = 'data:image/png;base64,' + this.individu.empreintemajeurdroit;
        this.empreintemajeurgauche = 'data:image/png;base64,' + this.individu.empreintemajeurgauche;
        this.empreintepoucedroit = 'data:image/png;base64,' + this.individu.empreintepoucedroit;
        this.empreintepoucegauche = 'data:image/png;base64,' + this.individu.empreintepoucegauche;


        this.nationaliteService.getNationaliteById(this.individu.nationaliteId).subscribe(
          response => {
            // Récupérer la nationalité et la stocker
            this.nationalite = response.data;
            console.log('Nationalité récupérée :', this.nationalite);
          },
          error => {
            // Gérer l'erreur si la requête échoue
            console.error('Erreur lors de la récupération de la nationalité:', error);
          }
        );
        this.catpdiService.getCatPdiById(this.individu.categoriePersonneId).subscribe(
          {
            next:(result)=>{
              this.catpdis=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.matriService.getMatriById(this.individu.statutMatrimonialId).subscribe(
          {
            next:(result)=>{
              this.matris=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.niveauScolaireService.getNiveauById(this.individu.niveauScolaireId).subscribe(
          {
            next:(result)=>{
              this.niveauxScolaire=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.niveauService.getNiveauById(this.individu.niveauInstructionId).subscribe(
          {
            next:(result)=>{
              this.niveaux=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.menageService.getMenageById(this.individu.menageId || 0).subscribe({
          next:(result)=>{
            this.menages=result;
            console.log(this.menages)
          },
          error(err) {
              
          },
        });
        this.classeService.getClasseById(this.individu.classeFrequenteId).subscribe(
          {
            next:(result)=>{
              this.classeFrequentes=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.etatService.getEtatById(this.individu.etatHabitationId || 0).subscribe({
          next:(result)=>{
            this.etat=result.data;
          },
          error(err) {
              
          },
        });
        this.communeService.getCommuneById(this.individu.communeProvenanceId || 0).subscribe(
          {
            next:(result)=>{
              this.communeProvenance=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.communeService.getCommuneById(this.individu.communeResidenceId || 0).subscribe(
          {
            next:(result)=>{
              this.communeResidence=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.lienService.getLienById(this.individu.lienParenteId).subscribe(
          {
            next:(result)=>{
              this.lien=result.data;
            },
            error(err) {
                
            },
          }
        );
        this.loading=false;
        if(this.individu){
          if(this.individu.typeDocumentIds){
            this.typedocumentService.getAllTypedocument().subscribe(
              {
                next:(result)=>{
                  console.log(result);
                 // Assumons que 'typedocuments' est une liste de documents et 'individu' contient 'typeDocumentIds'.
                this.typedocuments = result.data;  // Assignation des documents récupérés
                console.log(this.typedocuments);
                console.log(this.individu?.typeDocumentIds);

                // Vérification si typeDocumentIds existe et est non vide
                if (this.individu?.typeDocumentIds?.length) {
                  // Filtrer pour garder seulement les documents dont les IDs sont dans typeDocumentIds
                  this.typedocuments = result.data.filter(doc =>
                    (this.individu?.typeDocumentIds?.includes(doc.id ?? -1))  // Remplace `undefined` par -1
                  );
                  console.log(this.typedocuments);
                }

                  
                },
                complete:()=>{},
                error:(error)=>{
                  console.log(error)
                }
              }
            );
            this.handicapsService.getAllVulnerabilites().subscribe(
              {
                next:(result)=>{
                  console.log(result);
                  this.handicaps=result.data;
                  console.log(this.handicaps)
                  if (this.individu?.vulnerabiliteIds?.length) {
                    // Filtrer pour garder seulement les documents dont les IDs sont dans typeDocumentIds
                    this.vulnerabilites = result.data.filter(doc =>
                      (this.individu?.vulnerabiliteIds?.includes(doc.id ?? -1))  // Remplace `undefined` par -1
                    );
                    console.log(this.vulnerabilites);
                  }
                },
                complete:()=>{},
                error:(error)=>{
                  console.log(error)
                }
              }
            );
          }
        }
      },
      complete:()=>{},
      error:(erreur)=>{}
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

   
 
}
