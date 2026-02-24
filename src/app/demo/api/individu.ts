export interface Individu{
      id?:number,
      nom?:string;
      prenom?:string;
      numeroCarte?:number;
      dateNaissance?:string;
      sexe?:string;
      telephone?:string;
      nomPere?:string;
      prenomPere?:string;
      nomMere?:string;
      prenomMere?:string;
      revenuMensuel?:string;
      chefMenage?:boolean;
      poFocal?:boolean;
      membre?:boolean;
      quartierProvenance?: number,
      quartierResidence?: number,
      communeProvenanceId?: number,
      communeResidenceId?: number,
      numeroCarteParent?: number,
      profession?:string;
      metier?:string;
      menageId?:number;
      nationaliteId?:number;
      statutMatrimonialId?:number;
      niveauInstructionId?:number;
      classeFrequenteId?:number;
      categoriePersonneId?:number;
      niveauScolaireId?:number;
      lienParenteId?:number;
      communeId?:number;
      vulnerabiliteIds?:number[];
      typeDocumentIds?:number[];
      hasPhoto?: Boolean;
      photo?: Uint8Array;
     isFingerPrinted?:Boolean;
     empreintepoucegauche?: Uint8Array;
     empreinteindexgauche?: Uint8Array;
     empreintemajeurgauche?: Uint8Array;
     empreinteannulairegauche?: Uint8Array;
     empreinteauriculairegauche?: Uint8Array;
     empreintepoucedroit?: Uint8Array;
     empreinteindexdroit?: Uint8Array;
     empreintemajeurdroit?: Uint8Array;
     empreinteannulairedroit?: Uint8Array;
     empreinteauriculairedroit?: Uint8Array;
     empreinte4ddroit?: Uint8Array;
     empreinte4dgauche?: Uint8Array;
     empreinte2pouces?: Uint8Array;
     empreinte4ddroittemplateiso19794_2_2011?: Uint8Array;
     empreinte4dgauchetemplateiso19794_2_2011?: Uint8Array;
     empreinte2poucestemplateiso19794_2_2011?: Uint8Array;
     empreinte4ddroitimageiso19794_4_2011?: Uint8Array;
     empreinte4dgaucheimageiso19794_4_2011?: Uint8Array;
     empreinte2poucesimageiso19794_4_2011?: Uint8Array;
     empreinte4ddroittemplateansiincits_378_2004?: Uint8Array;
     empreinte4dgauchetemplateansiincits_378_2004?: Uint8Array;
     empreinte2poucestemplateansiincits_378_2004?: Uint8Array;
     empreinte4ddroitimageansiincits_381_2004?: Uint8Array;
     empreinte4dgaucheimageansiincits_381_2004?: Uint8Array;
     empreinte2poucesimageansiincits_381_2004?: Uint8Array;
     personneId?:number;
     motivationRetour?:string;
     motivationIntegration?:string;
     motivationReinstallation?:string;
     etatHabitationRetrouvee?:string;
     absenceDocumentIdentite?:boolean; // Absence de document d'identité et/ou état civil
     presenceHandicap ?:boolean; // Présence de handicap
     personneAgeeBesoinsSpecifiques?:boolean; // Personne âgée avec des besoins spécifiques
     autreConditionSpecifique?:boolean; // Champ générique pour le "(Oui/Non)" isolé
     femmeEnceinte?:boolean; // Femme enceinte
     femmeAllaitante?:boolean; // Femme allaitante
     maladieChronique?:boolean; // Maladie chronique
     survivantVSBG?:boolean; // Survivant de Violences Sexuelles ou Basées sur le Genre
     etatHabitationId?:number;
}


export interface Biometrie{
     id?:number;
     hasPhoto?: Boolean;
     photo?: Uint8Array;
    isFingerPrinted?:Boolean;
    empreintepoucegauche?: Uint8Array;
    empreinteindexgauche?: Uint8Array;
    empreintemajeurgauche?: Uint8Array;
    empreinteannulairegauche?: Uint8Array;
    empreinteauriculairegauche?: Uint8Array;
    empreintepoucedroit?: Uint8Array;
    empreinteindexdroit?: Uint8Array;
    empreintemajeurdroit?: Uint8Array;
    empreinteannulairedroit?: Uint8Array;
    empreinteauriculairedroit?: Uint8Array;
    empreinte4ddroit?: Uint8Array;
    empreinte4dgauche?: Uint8Array;
    empreinte2pouces?: Uint8Array;
    empreinte4ddroittemplateiso19794_2_2011?: Uint8Array;
    empreinte4dgauchetemplateiso19794_2_2011?: Uint8Array;
    empreinte2poucestemplateiso19794_2_2011?: Uint8Array;
    empreinte4ddroitimageiso19794_4_2011?: Uint8Array;
    empreinte4dgaucheimageiso19794_4_2011?: Uint8Array;
    empreinte2poucesimageiso19794_4_2011?: Uint8Array;
    empreinte4ddroittemplateansiincits_378_2004?: Uint8Array;
    empreinte4dgauchetemplateansiincits_378_2004?: Uint8Array;
    empreinte2poucestemplateansiincits_378_2004?: Uint8Array;
    empreinte4ddroitimageansiincits_381_2004?: Uint8Array;
    empreinte4dgaucheimageansiincits_381_2004?: Uint8Array;
    empreinte2poucesimageansiincits_381_2004?: Uint8Array;
    personneId?:number;
}