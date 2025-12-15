import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { uuid } from '../../utils/uuid';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent {
  submitted = false;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    category: ['', [Validators.required, Validators.minLength(3)]],
    image: ['http://peticiones.online/images/products/image01.png', [Validators.required, Validators.pattern(/^https?:\/\//i)]],
    active: [true]
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly productService: ProductService
  ) {}

  get f() { return this.form.controls; }

  add(): void {
    this.submitted = true;
    if (this.form.invalid) return;

    const v = this.form.getRawValue();
    const product: Product = {
      _id: uuid(),
      name: v.name.trim(),
      description: v.description.trim(),
      price: Number(v.price),
      category: v.category.trim().toLowerCase(),
      image: v.image.trim(),
      active: Boolean(v.active)
    };

    this.productService.addLocal(product);
    // opcional: this.productService.persistCurrent();

    this.form.reset({
      name: '',
      description: '',
      price: 0,
      category: '',
      image: 'http://peticiones.online/images/products/image01.png',
      active: true
    });
    this.submitted = false;
  }
}
