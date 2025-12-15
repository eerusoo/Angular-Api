import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() remove = new EventEmitter<string>();
onImgError(event: Event) {
  (event.target as HTMLImageElement).src =
    'https://via.placeholder.com/640x360?text=Imagen+no+disponible';
}
}
