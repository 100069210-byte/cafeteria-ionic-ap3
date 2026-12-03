import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonContent,
  IonList,
  IonListHeader,
  IonNote,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  cafeOutline,
  cafeSharp,
  optionsOutline,
  optionsSharp,
  cartOutline,
  cartSharp,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonContent,
    IonList,
    IonListHeader,
    IonNote,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
  ],
})
export class AppComponent {
  public appPages = [
    { title: '1. Catálogo', url: '/folder/Catalogo', icon: 'cafe' },
    { title: '2. Personalizar producto', url: '/folder/Personalizar', icon: 'options' },
    { title: '3. Carrito y pago', url: '/folder/Carrito', icon: 'cart' },
  ];

  constructor() {
    addIcons({
      cafeOutline,
      cafeSharp,
      optionsOutline,
      optionsSharp,
      cartOutline,
      cartSharp,
    });
  }
}