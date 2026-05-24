import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, 
         IonAvatar, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.page.html',
  styleUrls: ['./avatar.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonAvatar, IonList, IonItem, IonLabel, CommonModule
  ],
})
export class AvatarPage implements OnInit {

  usuarios = [
    { nombre: 'Juan Pérez', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { nombre: 'María García', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { nombre: 'Carlos López', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
  ];

  constructor() { }

  ngOnInit() { }
}