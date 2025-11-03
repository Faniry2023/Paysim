import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule ,FormBuilder, Validators} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UtilisateurStore } from '../../store/utilisateur.store';
import { SignalrService } from '../../services/signalr.service';
@Component({
  selector: 'app-chat',
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent implements OnInit {
  user : string = '';
  message : string = '';
  messages : {user: string; message:string}[] = [];

  constructor(private signalRService: SignalrService){}

  ngOnInit(): void {
    this.signalRService.startConnection();
    this.signalRService.addReceivMessageListener((user, message) =>{
      this.messages.push({user,message});
    });
  }
  sendMessage(){
    this.signalRService.sendMessage(this.user,this.message);
    this.message = ''
  }
}
