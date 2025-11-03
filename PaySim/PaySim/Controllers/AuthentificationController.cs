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
    public class AuthentificationController : Controller
    {
        private readonly DataContext dataContext;
        private JwtUtil jwtUtil;

        public AuthentificationController(DataContext dataContext, JwtUtil jwtUtil)
        {
            this.dataContext = dataContext;
            this.jwtUtil = jwtUtil;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody]LoginUtil model)
        {
            if (model is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status400BadRequest,
                        title: "Requete invalide",
                        detail: "La requête est invalide ou manquant"
                    );
            }
            if (dataContext?.Utilisateurs is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur serveur",
                        detail: "Le context de données est introuvable"
                    );
            }

            var utilisateur = await dataContext.Utilisateurs.FirstOrDefaultAsync(u => u.Email!.Equals(model.Email));
            if (utilisateur is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Utilisateur introuvable",
                        detail: "Aucun utilisateur ne correspond à cet email"
                    );
            }

            bool loginOk = Crypt.VerifyPassword(model.Mdp!, utilisateur.Mdp!);

            if (!loginOk)
            {
                return Problem(
                        statusCode: StatusCodes.Status401Unauthorized,
                        title: "Echec de l'authentification",
                        detail: "Mot de passe incorrecte"
                    );
            }
            utilisateur.Mdp = string.Empty;
            utilisateur.IdCarte = string.Empty;
            var token = jwtUtil.GenerateToken(utilisateur.Id, utilisateur.Email);
            if (model.Souvenir)
            {
                Response.Cookies.Append("jwtToken", token, new CookieOptions
                {
                    HttpOnly = true,
                    Secure = true,
                    SameSite = SameSiteMode.None,
                    Expires = DateTime.UtcNow.AddMinutes(30)
                });
            }
            else
            {
                Response.Cookies.Append("jwtToken", token, new CookieOptions
                {
                    HttpOnly = true,
                    Secure = true,
                    SameSite = SameSiteMode.None,

                    Expires = DateTime.UtcNow.AddMinutes(60)
                });
            }
            Response.Headers["Cache-Control"] = "no-store, no-cache,must-revalidate";
            Response.Headers["Pragma"] = "no-cache";
            Response.Headers["Expires"] = "0";
            return Ok(utilisateur);
        }
        [HttpPost("siging")]
        public async Task<IActionResult> Signing([FromBody]Uti model)
        {
            if (model is null) return BadRequest("Requette Invalide");
            if (dataContext?.Utilisateurs is null) return StatusCode(500, "Erreur interne : le context de donnée est introuvable");
            Utilisateur utilisateur = new();
            utilisateur.Nom = model.Nom;
            utilisateur.Prenom = model.Prenom;
            utilisateur.Email = model.Email;
            utilisateur.Mdp = Crypt.HashPassword(model.Mdp!);

            await dataContext.Utilisateurs.AddAsync(utilisateur);
            await dataContext.SaveChangesAsync();
            utilisateur.Mdp = string.Empty;
            utilisateur.IdCarte = string.Empty;
            return Ok(utilisateur);
        }
        [Authorize]
        [HttpGet("me")]
        public async Task<IActionResult> Me()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!Guid.TryParse(userId, out Guid id))
            {
                return Unauthorized(new { message = "Invalid User Id" });
            }
            if (dataContext?.Utilisateurs == null)
                return StatusCode(500, "Erreur interne: le context de donnée est introuvable");

            var utilisateru = await dataContext.Utilisateurs.FirstOrDefaultAsync(u =>
                                u.Id.ToString().ToUpper().Equals(userId.ToUpper()));
            if (utilisateru == null)
                return NotFound("Utilisateur non trouvée");

            return Ok(utilisateru);
        }

        [Authorize]
        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            Response.Cookies.Delete("jwtToken");

            return Ok(new { message = "Déconnexion réussie" });
        }

        [Authorize]
        [HttpPost("suppression")]
        public async Task<IActionResult> DeleteAll([FromBody] SuppressionRequestUtil model)
        {

            if (model is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status400BadRequest,
                        title: "Requette invalide",
                        detail: "La requette est invalide ou manquant"
                    );
            }

            if (dataContext?.Utilisateurs is null && dataContext?.Cartes is null && dataContext?.Moneys is null && dataContext?.Projets is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status500InternalServerError,
                        title: "Erreur serveur",
                        detail: "Le context de données est introuvable"
                    );
            }

            var utilisateur = await dataContext.Utilisateurs.FirstOrDefaultAsync(u => u.Id.Equals(IdAuthentifier()));
            if (utilisateur is null)
            {
                return Problem(
                        statusCode: StatusCodes.Status404NotFound,
                        title: "Utilisateur introuvable",
                        detail: "Aucun utilisateur ne correspond à cet email"
                    );
            }
            var isOk = Crypt.VerifyPassword(model.Mdp!, utilisateur.Mdp!);
            if (!isOk)
            {
                return Problem(
                        statusCode: StatusCodes.Status401Unauthorized,
                        title: "action non autorisé",
                        detail: "Mot de passe invalide"
                    );
            }

            CarteVisa? carte = null;
            if(utilisateur.IdCarte is not null)
            {
                carte = await dataContext.Cartes.FirstOrDefaultAsync(c => c.Id.ToString().ToUpper().Equals(utilisateur.IdCarte!.ToUpper()));
            }
            MobileMoney? mobile = null;
            if(utilisateur.IdMobileMoney is not null)
            {
                mobile = await dataContext.Moneys.FirstOrDefaultAsync(m => m.Id.ToString().ToUpper().Equals(utilisateur.IdMobileMoney!.ToUpper()));
            }
            var projet = await dataContext.Projets.Where(p => p.IdUtilisateur!.ToUpper().Equals(IdAuthentifier().ToString().ToUpper())).ToListAsync();
            if(carte is not null)
            {
                dataContext.Cartes.Remove(carte);
            }
            if(mobile is not null)
            {
                dataContext.Moneys.Remove(mobile);
            }
            if(projet.Count > 0)
            {
                dataContext.Projets.RemoveRange(projet);
            }
            dataContext.Utilisateurs.Remove(utilisateur);
            await dataContext.SaveChangesAsync();
            return Ok();
        }

        [HttpGet("test")]
        public async Task<IActionResult> Index()
        {
            return Ok("test ok");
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
