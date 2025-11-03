using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using PaySim.Models;

namespace PaySim
{
    [Authorize]
    public class ChatHub:Hub
    {
        public async Task SendMessage(string nom, string message)
        {
            await Clients.All.SendAsync("ReceiveMessage", nom, message);
        }
        public override async Task OnConnectedAsync()
        {
            Console.WriteLine("Client connecté");
            await base.OnConnectedAsync();
        }
        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            Console.WriteLine("Client déconnecter");
            await base.OnDisconnectedAsync(exception);
        }
    }
}
