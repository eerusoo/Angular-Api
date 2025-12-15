import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, from, map, of, switchMap, tap, catchError } from 'rxjs';
import { Product, ProductFilter } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = 'https://jsonblob.com/api/1313446273633935360';

  private readonly productsSubject = new BehaviorSubject<Product[]>([]);
  readonly products$ = this.productsSubject.asObservable();

  private readonly filterSubject = new BehaviorSubject<ProductFilter>({
    name: '',
    category: '',
    maxPrice: null,
    active: ''
  });
  readonly filter$ = this.filterSubject.asObservable();

  readonly filteredProducts$ = combineLatest([this.products$, this.filter$]).pipe(
    map(([products, f]) => {
      const name = f.name.trim().toLowerCase();
      const cat = f.category.trim().toLowerCase();
      const max = f.maxPrice;
      const active = f.active;

      return products.filter(p => {
        const okName = !name || p.name.toLowerCase().includes(name);
        const okCat = !cat || p.category.toLowerCase().includes(cat);
        const okPrice = max === null || Number.isNaN(max) ? true : p.price <= max;
        const okActive = active === '' ? true : String(p.active) === active;
        return okName && okCat && okPrice && okActive;
      });
    })
  );

  private readonly loadingSubject = new BehaviorSubject<boolean>(false);
  readonly loading$ = this.loadingSubject.asObservable();

  private readonly errorSubject = new BehaviorSubject<string>('');
  readonly error$ = this.errorSubject.asObservable();

  load(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next('');
    from(fetch(this.apiUrl, { method: 'GET' })).pipe(
      switchMap(res => {
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        return res.json() as Promise<Product[]>;
      }),
      tap((data) => this.productsSubject.next(Array.isArray(data) ? data : [])),
      catchError((err: unknown) => {
        const msg = err instanceof Error ? err.message : 'Error desconocido al cargar la API';
        this.errorSubject.next(msg);
        // Devolvemos lista vacía para que la app no reviente
        this.productsSubject.next([]);
        return of([]);
      }),
      tap(() => this.loadingSubject.next(false))
    ).subscribe();
  }

  setFilter(filter: ProductFilter): void {
    this.filterSubject.next(filter);
  }

  addLocal(product: Product): void {
    const current = this.productsSubject.value;
    this.productsSubject.next([product, ...current]);
  }

  removeLocal(id: string): void {
    const current = this.productsSubject.value;
    this.productsSubject.next(current.filter(p => p._id !== id));
  }

  // Opcional: persistir en API (JsonBlob suele admitir PUT). Si falla, se mantiene local.
  async persistCurrent(): Promise<void> {
    try {
      const payload = this.productsSubject.value;
      const res = await fetch(this.apiUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`No se pudo guardar (HTTP ${res.status})`);
    } catch (e) {
      // No bloqueamos la UX en una práctica: solo mostramos error.
      const msg = e instanceof Error ? e.message : 'No se pudo persistir en la API';
      this.errorSubject.next(msg);
    }
  }
}
