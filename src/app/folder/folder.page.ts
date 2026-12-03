import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonRefresher,
  IonRefresherContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonList,
  IonItem,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonRadioGroup,
  IonRadio,
  IonBadge,
  AlertController,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cafe, trashOutline, checkmarkCircleOutline, addCircleOutline } from 'ionicons/icons';

// Estado compartido para conservar el producto y carrito al cambiar de pantalla
const estadoApp = {
  productoSeleccionado: 'Café Latte',
  precioSeleccionado: 50,
  carrito: [
    { nombre: '1x Café Latte (GDE, Entera)', precio: 50 },
    { nombre: '1x Muffin de Arándano', precio: 35 },
  ],
};

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonRefresher,
    IonRefresherContent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonList,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonRadioGroup,
    IonRadio,
    IonBadge,
  ],
})
export class FolderPage implements OnInit {
  public folder = 'Catalogo';
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private toastCtrl = inject(ToastController);
  zoomActivo = false;
  escalaImagen = 1;
  private distanciaInicial = 0;

  // Datos Pantalla 1: Catálogo
  textoBusqueda = '';
  productos = [
    { nombre: 'Café Latte', precio: 50, categoria: 'Bebida', desc: 'Espresso suave con leche vaporizada cremosa.' },
    { nombre: 'Americano', precio: 40, categoria: 'Bebida', desc: 'Café de grano recién molido diluido en agua caliente.' },
    { nombre: 'Muffin de Arándano', precio: 35, categoria: 'Panadería', desc: 'Panqué esponjoso horneado con arándanos naturales.' },
    { nombre: 'Muffin de Chocolate', precio: 35, categoria: 'Panadería', desc: 'Panqué de cacao intenso con chispas semiamargas.' },
  ];

  // Datos Pantalla 2: Personalizar
  tamano = 'GDE';
  leche = 'Entera';

  // Datos Pantalla 3: Carrito
  metodoPago = 'Tarjeta';
  private pressTimer: any;

  constructor() {
    addIcons({ cafe, trashOutline, checkmarkCircleOutline, addCircleOutline });
  }

  ngOnInit() {
    // Escucha cada cambio de ruta en tiempo real (menú lateral y botones)
    this.activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (!id || id.toLowerCase() === 'inbox') {
        this.folder = 'Catalogo';
      } else {
        this.folder = id;
      }
    });
  }

  get productoSeleccionado() {
    return estadoApp.productoSeleccionado;
  }

  get precioSeleccionado() {
    return estadoApp.precioSeleccionado;
  }

  get carrito() {
    return estadoApp.carrito;
  }

  get productosFiltrados() {
    return this.productos.filter((p) =>
      p.nombre.toLowerCase().includes(this.textoBusqueda.toLowerCase())
    );
  }

  // Gesto 1: Pull-to-refresh
  async refrescarCatalogo(event: any) {
    setTimeout(async () => {
      event.target.complete();
      const toast = await this.toastCtrl.create({
        message: 'Catálogo actualizado con precios del día',
        duration: 1500,
        color: 'success',
      });
      await toast.present();
    }, 900);
  }

  // Gesto 2: Press / Mantener presionado
  iniciarPresion(producto: any) {
    this.cancelarPresion();
    this.pressTimer = setTimeout(async () => {
      const alert = await this.alertCtrl.create({
        header: producto.nombre,
        subHeader: `Precio: $${producto.precio}`,
        message: producto.desc,
        buttons: ['Cerrar'],
      });
      await alert.present();
    }, 650);
  }

  cancelarPresion() {
    if (this.pressTimer) {
      clearTimeout(this.pressTimer);
    }
  }

  // Navegar a Pantalla 2 (Personalizar)
  irAPersonalizar(producto: any, event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.cancelarPresion();
    estadoApp.productoSeleccionado = producto.nombre;
    estadoApp.precioSeleccionado = producto.precio;
    this.folder = 'Personalizar';
    this.router.navigate(['/folder/Personalizar']);
  }

  // Agregar desde Pantalla 2 y pasar a Pantalla 3 (Carrito)
  agregarAlCarrito() {
    const detalle =
      this.productoSeleccionado.includes('Muffin')
        ? `1x ${this.productoSeleccionado}`
        : `1x ${this.productoSeleccionado} (${this.tamano}, ${this.leche})`;

    estadoApp.carrito.push({ nombre: detalle, precio: this.precioSeleccionado });
    this.folder = 'Carrito';
    this.router.navigate(['/folder/Carrito']);
  }

  // Gesto 3: Swipe para eliminar un artículo del carrito
  eliminarDelCarrito(index: number) {
    estadoApp.carrito.splice(index, 1);
  }

  get totalCarrito() {
    return estadoApp.carrito.reduce((acc, item) => acc + item.precio, 0);
  }

  // Confirmación final del pedido
  async finalizarPedido() {
    const alert = await this.alertCtrl.create({
      header: '¡Pedido confirmado!',
      subHeader: 'Número: #0012 • Listo en: 15 min',
      message: `Total pagado: $${this.totalCarrito} con ${this.metodoPago}.`,
      buttons: [
        {
          text: 'Volver al Catálogo',
          handler: () => {
            this.folder = 'Catalogo';
            this.router.navigate(['/folder/Catalogo']);
          },
        },
      ],
    });
    await alert.present();
  }
}