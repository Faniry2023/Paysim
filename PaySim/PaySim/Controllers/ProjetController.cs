using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PaySim.Data;
using PaySim.Models;
using PaySim.Utiles;
using System.Security.Claims;
using System.Threading.Tasks;

namespace PaySim.Controllers
{
    [Authorize]
    public class ProjetController : Controller
    {
        private readonly DataContext dataContext;
        public ProjetController(DataContext dataContext)
        {
            this.dataContext = dataContext;
        }
        public IActionResult Index()
        {
            return View();
        }
        [HttpPost("addProjet")]
        public async Task<IActionResult> AddProjet([FromBody]ProjetUtil model)
        {
            if (model is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status400BadRequest,
                        title: "Requete invalide",
                        detail: "La requête est invalide ou manquant"
                    );
            }
            if (dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }

            Projet projet = new();
            projet.IdUtilisateur = IdAuthentifier().ToString().ToUpper();
            projet.CleApi = ApiUtil.GenerateApi();
            projet.NomProjet = model.NomProjet;
            projet.Description = model.Description;
            projet.Lien = model.Lien;

            await dataContext.Projets.AddAsync(projet);
            await dataContext.SaveChangesAsync();

            return Ok(projet);
        }
        [HttpGet("GetAllProjet")]
        public async Task<IActionResult> GetAllProjetUtilisateur()
        {
            if (dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }

            List<Projet> projets = new();
            projets = await dataContext.Projets.Where(p => p.IdUtilisateur!.Equals(IdAuthentifier().ToString().ToUpper())).ToListAsync();
            if(projets.Count > 0 || projets is not null)
            {
                return Ok(projets);
            }
            return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Projet non trouvée",
                        detail: "Aucun projet trouvée"
                    );
        }
        [HttpGet("getOneProjet/{id}")]
        public async Task<IActionResult> GetOneProjet(string id)
        {
            if (dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }
            var projet = await dataContext.Projets.FirstOrDefaultAsync(p =>
                p.Id.ToString().Equals(id.ToString()) &&
                p.IdUtilisateur!.Equals(IdAuthentifier().ToString())
            );
            if(projet is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Projet introuvable",
                        detail: "Aucun projet trouvée"
                    );
            }
            return Ok(projet);
        }
        [HttpDelete("deleteProjet/{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            if (dataContext?.Cartes is null && dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur Serveur",
                        detail: "Le contexte de données est introuvable"
                    );
            }

            var projet = await dataContext.Projets.FirstOrDefaultAsync(p => p.Id.ToString().Equals(id));
            if(projet is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Projet introuvable",
                        detail: "Aucun projet trouvée"
                    );
            }

            dataContext.Projets.Remove(projet);
            await dataContext.SaveChangesAsync();

            return Ok();
        }


        private Guid IdAuthentifier()
        {
            var idUti = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!Guid.TryParse(idUti, out Guid id))
            {
                return id;
            }
            return id;
        }
    }
}
