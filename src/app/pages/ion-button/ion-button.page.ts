import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent,
         IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { star, heart, trash } from 'ionicons/icons';

@Component({
  selector: 'app-ion-button',
  templateUrl: './ion-button.page.html',
  styleUrls: ['./ion-button.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonIcon
  ],
})
export class IonButtonPage implements OnInit {

  constructor() {
    addIcons({ star, heart, trash });
  }

  ngOnInit() { }

  onClick(tipo: string) {
    console.log('Click en:', tipo);
  }
}