import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
@Injectable({
  providedIn: 'root'
})
export class SignalrService {

  private hubConnection!:signalR.HubConnection;

  public startConnection = () =>{
    this.hubConnection = new signalR.HubConnectionBuilder()
    .withUrl('https://localhost:7239/chathubs',{withCredentials:true})
    .withAutomaticReconnect()
    .build();

    this.hubConnection
    .start()
    .then(() => console.log('connection started'))
    .catch(err => console.log('error while starting connection : ' + err));
  }

  public sendMessage(user:string, message:string){
    this.hubConnection.invoke("SendMessage",user,message)
    .catch(err => console.error(err));
  }

  public addReceivMessageListener(callback: (user:string, message: string) => void){
    this.hubConnection.on("ReceivMessage",callback);
  }
  constructor() { }
}
