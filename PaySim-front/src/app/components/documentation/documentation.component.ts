import { Component } from '@angular/core';

@Component({
  selector: 'app-documentation',
  imports: [],
  templateUrl: './documentation.component.html',
  styleUrl: './documentation.component.css'
})
export class DocumentationComponent {
  retourApi = [
  { key: 'Modèle null ou manquant', code: 400,nom:'BadRequest' , title: 'Requete invalide', detail:'La requête est invalide ou manquant'},
  { key: 'Problème contexte de données', code: 500,nom:'InternalServerError', title: 'Erreur Serveur', detail:'Le contexte de données est introuvable' },
  { key: 'Carte du client et visiteur introuvable', code: 404,nom:'NotFound', title: 'Cartes introuvable', detail:'Aucun carte trouvée' },
  { key: 'Api incorrecte', code: 404,nom:'NotFound', title: 'Api introuvable', detail:'Aucun api ne correspond a votre modele api' },
  { key: 'Cryptograme et Date d\'expiration incorrecte', code: 400,nom:'BadRequest', title: 'Carte invalide', detail:'L\'information entré est invalide' },
  { key: 'Problème de paiment', code: 402,nom:'PaymentRequired', title: 'Echec de paiement', detail:'Solde insuffisant' },
  { key: 'Problème de date d\'éxpiration', code: 422,nom:'UnprocessableEntity', title: 'Date expirée', detail:'Date d\'éxpiration éxpirée' },
];
modeles =[
  {variable:'CleApi', type:'String', description:'Clé API associée à votre projet.'},
  {variable:'NumCarte_Client', type:'String', description:'Numéro de carte Visa de l’utilisateur (client) qui visite votre projet.'},
  {variable:'NumCarte_Site', type:'String', description:'Numéro de carte Visa de votre site où le client transmet le paiement.'},
  {variable:'DateExpire', type:'String', description:'Date d’expiration de la carte du client (format : MM/YY, ex : 08/25).'},
  {variable:'Cvv', type:'int', description:'Code CVV de la carte du client.'},
  {variable:'Montant', type:'Double', description:'Montant du paiement effectué par le client et crédité sur votre compte.'},
]
}
