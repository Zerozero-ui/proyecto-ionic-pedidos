import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonNote, } from '@ionic/angular/standalone';

/*
  Tipo que define la estructura de un pedido.
  Esto nos ayuda a mantener orden y evitar errores
  cuando trabajamos con los datos.
*/
type Pedido = {
  id: number;
  numero: string;
  cliente: string;
  estado: 'Pendiente' | 'Pagado' | 'Enviado' | 'Cancelado';
  fecha: string;
  total: number;
};

@Component({
  selector: 'app-pedidos',

  // Archivo HTML que contiene la vista de la página
  templateUrl: './pedidos.page.html',
  // Archivo SCSS para estilos de esta página
  styleUrls: ['./pedidos.page.scss'],
  imports: [CommonModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonNote],
})
export class PedidosPage {

  /*
    Arreglo local que simula datos obtenidos desde un backend.
    Más adelante esto puede reemplazarse por una llamada HTTP.
  */
  pedidos: Pedido[] = [
    { id: 1, numero: '0001', cliente: 'Juan Pérez', estado: 'Pendiente', fecha: '2026-02-25', total: 450 },
    { id: 2, numero: '0002', cliente: 'María López', estado: 'Pagado', fecha: '2026-02-24', total: 1299 },
    { id: 3, numero: '0003', cliente: 'Carlos Ruiz', estado: 'Enviado', fecha: '2026-02-23', total: 780 },
    { id: 4, numero: '0004', cliente: 'Ana Torres', estado: 'Cancelado', fecha: '2026-02-22', total: 210 },
  ];

  constructor(private router: Router) {}

  /*
    Cuando el usuario hace click en un pedido,
    navegamos al detalle pasando el id en la URL.
  */
  verDetalle(id: number) {
    this.router.navigate(['/pedido-detalle', id]);
  }
}