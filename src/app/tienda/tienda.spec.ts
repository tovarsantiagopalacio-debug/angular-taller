// Pruebas de la mini tienda: el padre es dueño del estado y los hijos solo reciben y avisan.
import { TestBed } from '@angular/core/testing';
import { QuantityPicker } from './quantity-picker/quantity-picker';
import { Tienda } from './tienda';

describe('Mini tienda', () => {
  it('QuantityPicker: no baja de 1 ni pasa del máximo', async () => {
    const f = TestBed.createComponent(QuantityPicker);
    f.componentRef.setInput('max', 2);
    await f.whenStable();
    const picker = f.componentInstance;
    picker.decrease();
    expect(picker.quantity()).toBe(1);
    picker.increase();
    picker.increase();
    picker.increase();
    expect(picker.quantity()).toBe(2);
  });

  it('comprar: (buy) sube al padre, descuenta stock y suma al carrito', async () => {
    const f = TestBed.createComponent(Tienda);
    await f.whenStable();
    const el = f.nativeElement as HTMLElement;
    const tarjeta = el.querySelector('app-product-card')!;

    // [(quantity)]: pulsar + en el picker cambia la cantidad de la tarjeta.
    (tarjeta.querySelector('button[aria-label="Agregar uno"]') as HTMLButtonElement).click();
    await f.whenStable();
    expect(tarjeta.textContent).toContain('Comprar 2');

    (tarjeta.querySelector('.btn-principal') as HTMLButtonElement).click();
    await f.whenStable();
    expect(tarjeta.textContent).toContain('Quedan 3 unidades');
    expect(el.querySelector('app-cart-summary')!.textContent).toContain('Productos en carrito: 2');
    expect(el.textContent).toContain('Compra confirmada: 2 × Audífonos inalámbricos');
  });

  it('quitar: (remove) devuelve las unidades al stock', async () => {
    const f = TestBed.createComponent(Tienda);
    await f.whenStable();
    const el = f.nativeElement as HTMLElement;
    (el.querySelector('app-product-card .btn-principal') as HTMLButtonElement).click();
    await f.whenStable();
    (el.querySelector('app-cart-summary button') as HTMLButtonElement).click();
    await f.whenStable();
    expect(el.querySelector('app-cart-summary')!.textContent).toContain('El carrito está vacío');
    expect(el.querySelector('app-product-card')!.textContent).toContain('Quedan 5 unidades');
  });

  it('un producto sin stock sale agotado y no se puede comprar', async () => {
    const f = TestBed.createComponent(Tienda);
    await f.whenStable();
    const tarjetas = (f.nativeElement as HTMLElement).querySelectorAll('app-product-card');
    const base = tarjetas[3];
    expect(base.textContent).toContain('Agotado');
    expect((base.querySelector('.btn-principal') as HTMLButtonElement).disabled).toBe(true);
  });
});
