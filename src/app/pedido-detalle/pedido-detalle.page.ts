import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-pedido-detalle',
  templateUrl: './pedido-detalle.page.html',
  styleUrls: ['./pedido-detalle.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule],
})
export class PedidoDetallePage {
  idPedido: string | null = null;

  constructor(private route: ActivatedRoute) {
    // Obtiene el parámetro "id" de la URL (/pedido-detalle/:id)
    this.idPedido = this.route.snapshot.paramMap.get('id');
  }
}