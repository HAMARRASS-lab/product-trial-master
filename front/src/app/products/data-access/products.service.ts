import {inject, Injectable, signal} from "@angular/core";
import {Product} from "./product.model";
import {HttpClient} from "@angular/common/http";
import {catchError, map, Observable, of, tap} from "rxjs";

/** Fields the backend generates itself and rejects in the wrong format. */
function toPayload(product: Product) {
  const { id, createdAt, updatedAt, ...rest } = product;
  return rest;
}

@Injectable({
  providedIn: "root"
})
export class ProductsService {

  private readonly http = inject(HttpClient);
  private readonly path = "/api";

  private readonly _products = signal<Product[]>([]);

  public readonly products = this._products.asReadonly();

  public productsListInCart = signal<Product[]>([]);

  // Expose the signal as a readonly getter
  get getProductListInCart() {
    return this.productsListInCart;
  }

  public get(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.path}/products`).pipe(
      // The backend answers 500 when the catalogue is empty.
      catchError(() => of([] as Product[])),
      tap((products) => this._products.set(products)),
    );
  }

  public create(product: Product): Observable<boolean> {
    const payload = {
      ...toPayload(product),
      // `code` is unique in the database, so never send an empty one.
      code: product.code || `P-${Date.now().toString(36).toUpperCase()}`,
    };
    return this.http.post<Product>(`${this.path}/addProduct`, payload).pipe(
      tap((created) => this._products.update(products => [created, ...products])),
      map(() => true),
      catchError(() => of(false)),
    );
  }

  public update(product: Product): Observable<boolean> {
    return this.http.put<Product>(`${this.path}/products/${product.id}`, toPayload(product)).pipe(
      tap((updated) => this._products.update(products =>
        products.map(p => p.id === updated.id ? updated : p)
      )),
      map(() => true),
      catchError(() => of(false)),
    );
  }

  public delete(productId: number): Observable<boolean> {
    return this.http.delete<void>(`${this.path}/deleteProduct/${productId}`).pipe(
      tap(() => this._products.update(products => products.filter(product => product.id !== productId))),
      map(() => true),
      catchError(() => of(false)),
    );
  }
}
