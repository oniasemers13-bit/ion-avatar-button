import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent,
         IonList, IonItem, IonLabel, IonIcon } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { personCircleOutline, radioButtonOnOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonIcon, RouterLink
  ],
})
export class HomePage {
  constructor() {
    addIcons({ personCircleOutline, radioButtonOnOutline });
  }
}