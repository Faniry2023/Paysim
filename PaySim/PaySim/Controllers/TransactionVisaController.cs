using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PaySim.Data;
using PaySim.Models;
using PaySim.Utiles;
using System.Security.Claims;
using System.Threading.Tasks;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace PaySim.Controllers
{
    public class TransactionVisaController : Controller
    {
        private readonly DataContext dataContext;
        private JwtUtil jwtUtil;

        public TransactionVisaController(DataContext dataContext, JwtUtil jwtUtil)
        {
            this.dataContext = dataContext;
            this.jwtUtil = jwtUtil;
        }
        [HttpPost("transaction")]
        public async Task<IActionResult> Transaction([FromBody]TransCarte model)
        {
            if (model is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status400BadRequest,
                        title: "Requete invalide",
                        detail: "La requête est invalide ou manquant"
                    );
            }
            if (dataContext?.Cartes is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }
            var carte_CLient = await dataContext.Cartes.FirstOrDefaultAsync(c => c.NumCarte!.Equals(model.NumCarte_CLient));
            var carte_SIte = await dataContext.Cartes.FirstOrDefaultAsync(c => c.NumCarte!.Equals(model.NumCarte_Site));
            if(carte_CLient is null && carte_SIte is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Cartes introuvable",
                        detail: "Aucun carte trouvée"
                    );
            }
            Projet? projet = null;
            projet = await dataContext.Projets.FirstOrDefaultAsync(p => p.CleApi!.Equals(model.CleApi));
            if(projet is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Api introuvable",
                        detail: "Aucun api ne correspond a votre modele api"
                    );
            }
            var token = jwtUtil.GenerateToken(carte_CLient!.Id, carte_CLient.Nom);
            Response.Cookies.Append("jwtToken", token, new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict,
                Expires = DateTime.UtcNow.AddMinutes(5)
            });
            if(!(carte_CLient!.Cryptogramme == model.Cvv && carte_CLient.DateExpire!.Equals(model.DateExpire)))
            {
                return Problem(
                        statusCode: StatusCodes.Status400BadRequest,
                        title: "Carte invalide",
                        detail: "L'information entré est invalide"
                    );
            }
            if (carte_CLient!.Montant < model.Montant)
            {
                return Problem(
                        statusCode: StatusCodes.Status402PaymentRequired,
                        title: "Echec de paiement",
                        detail: "Solde insuffisant"
                    );
            }
            if (!DateExpireUtil.isExpire(carte_CLient.DateExpire!))
            {
                return Problem(
                        statusCode: StatusCodes.Status422UnprocessableEntity,
                        title: "Date expirée",
                        detail: "Date d'éxpiration éxpirée"
                    );
            } 
            carte_CLient.Montant = carte_CLient.Montant - model.Montant;
            carte_SIte!.Montant = carte_SIte.Montant + model.Montant;

            await dataContext.SaveChangesAsync();
            return Ok("OK");
        }
        [Authorize]
        [HttpGet("initializeVisa")]
        public async Task<IActionResult> InitializeVisa()
        {
            if (dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }
            var utilisateur = await dataContext.Utilisateurs.FirstOrDefaultAsync(u => u.Id.Equals(IdAuthentifier()));
            if(utilisateur is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Utilisateur non trouvée",
                        detail: "Aucun utilisateur trouvée"
                    );
            }
            CarteVisa carteV = new()
            {
                NumCarte = NumCarte.GenerateNumCarte(),
                Nom = utilisateur.Nom,
                Prenom = utilisateur.Prenom,
                DateExpire = DateExpireUtil.GenerateDateExpire(),
                Cryptogramme = 123,
                Montant = 0,
                IsDateExpire = false,
            };

            await dataContext.Cartes.AddAsync(carteV);
            utilisateur.IdCarte = carteV.Id.ToString().ToUpper();
            await dataContext.SaveChangesAsync();

            return Ok(carteV);
        }
        [Authorize]
        [HttpPost("depotVisa")]
        public async Task<IActionResult> DepotVisa([FromBody]double montant)
        {
            if (dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }
            var utilisateur = await dataContext.Utilisateurs.FirstOrDefaultAsync(u => u.Id.Equals(IdAuthentifier()));
            if (utilisateur is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Utilisateur non trouvée",
                        detail: "Aucun utilisateur trouvée"
                    );
            }
            //var carteUtilisateur = await dataContext.Cartes.FirstOrDefaultAsync(c => c.NumCarte!.Equals(IdCarteUtilisateur()));
            var carteUtilisateur = await dataContext.Cartes.FirstOrDefaultAsync(c => c.Id.ToString().Equals(utilisateur.IdCarte!.ToUpper()));

            if (carteUtilisateur is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Carte non trouvée",
                        detail: "Aucune carte ne correspond à cette id"
                    );
            }

            if (DateExpireUtil.isExpire(carteUtilisateur.DateExpire!))
            {
                carteUtilisateur.IsDateExpire = true;
                await dataContext.SaveChangesAsync();
                return Problem(
                        statusCode: StatusCodes.Status422UnprocessableEntity,
                        title: "Date expirée",
                        detail: "La date d'expiration de la carte est expirée"
                    );
            }

            carteUtilisateur.Montant += montant;

            await dataContext.SaveChangesAsync();

            return Ok(carteUtilisateur);
        }


        [HttpGet("maCarte")]
        public async Task<IActionResult> MaCarte()
        {
            if(dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }

            var utilisateur = await dataContext.Utilisateurs.FirstOrDefaultAsync(u => u.Id.Equals(IdAuthentifier()));
            if(utilisateur is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Utilisateur introuvable",
                        detail: "Aucun utilisateur trouvée"
                    );
            }

            var carte = await dataContext.Cartes.FirstOrDefaultAsync(c => c.Id.ToString().Equals(utilisateur.IdCarte.ToUpper()));
            if (carte is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Carte introuvable",
                        detail: "Aucun Carte trouvée"
                    );
            }

            if (DateExpireUtil.isExpire(carte.DateExpire!))
            {
                carte.IsDateExpire = true;
                await dataContext.SaveChangesAsync();
            }

            return Ok(carte);
        }

        [HttpGet("ActiveCarte")]
        public async Task<IActionResult> ActiveCarte()
        {
            if (dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }

            var utilisateur = await dataContext.Utilisateurs.FirstOrDefaultAsync(u => u.Id.Equals(IdAuthentifier()));
            if (utilisateur is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Utilisateur introuvable",
                        detail: "Aucun utilisateur trouvée"
                    );
            }

            var carte = await dataContext.Cartes.FirstOrDefaultAsync(c => c.Id.ToString().Equals(utilisateur.IdCarte.ToUpper()));
            if (carte is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Carte introuvable",
                        detail: "Aucun Carte trouvée"
                    );
            }

            if (DateExpireUtil.isExpire(carte.DateExpire!))
            {
                carte.IsDateExpire = false;
                carte.DateExpire = DateExpireUtil.GenerateDateExpire();
                await dataContext.SaveChangesAsync();
            }

            return Ok(carte);
        }
        private Guid IdAuthentifier()
        {
            var idUti = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if(!Guid.TryParse(idUti, out Guid id))
            {
                return id;
            }
            return id;
        }
    }
}
