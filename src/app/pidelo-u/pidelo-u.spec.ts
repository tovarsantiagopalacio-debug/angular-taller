// Pruebas de Pídelo U: servicios sin pantalla y componentes que comparten el Carrito.
import { TestBed } from '@angular/core/testing';
import { Encabezado } from './encabezado/encabezado';
import { ItemPedido } from './item-pedido/item-pedido';
import { MenuTarjetas } from './menu-tarjetas/menu-tarjetas';
import { Resumen } from './resumen/resumen';
import { Carrito } from './servicios/carrito';
import { Catalogo } from './servicios/catalogo';
import { Favoritos } from './servicios/favoritos';

describe('Pídelo U', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('Carrito: agrega, calcula cantidad y total, quita y vacía', () => {
    const carrito = TestBed.inject(Carrito);
    const [empanada, arepa] = TestBed.inject(Catalogo).todos();

    carrito.agregar(empanada);
    carrito.agregar(arepa);
    carrito.agregar(empanada);
    expect(carrito.cantidad()).toBe(3);
    expect(carrito.total()).toBe(2500 + 4000 + 2500);
    expect(carrito.cantidadDe(empanada.id)).toBe(2);

    carrito.quitar(empanada.id);
    expect(carrito.cantidad()).toBe(1);
    expect(carrito.total()).toBe(4000);

    carrito.vaciar();
    expect(carrito.cantidad()).toBe(0);
  });

  it('Favoritos: no repite un producto y limpiar() deja 0', () => {
    const favoritos = TestBed.inject(Favoritos);
    favoritos.marcar(1);
    favoritos.marcar(1);
    favoritos.marcar(3);
    expect(favoritos.cuantos()).toBe(2);
    favoritos.limpiar();
    expect(favoritos.lista()).toEqual([]);
  });

  it('el Encabezado se entera de lo que agrega el Menú (mismo Carrito)', async () => {
    const encabezado = TestBed.createComponent(Encabezado);
    const menu = TestBed.createComponent(MenuTarjetas);
    await encabezado.whenStable();
    await menu.whenStable();

    const botones = menu.nativeElement.querySelectorAll('button');
    expect(botones.length).toBe(3);
    botones[0].click(); // Agregar Empanada (output agregar → Carrito)
    botones[2].click(); // Agregar Jugo de mora
    await menu.whenStable();
    await encabezado.whenStable();

    expect(encabezado.nativeElement.textContent).toContain('Carrito: 2');
    expect(menu.nativeElement.textContent).toContain('En tu pedido: 1');
  });

  it('ItemPedido emite el id y el Resumen lo quita del Carrito', async () => {
    const carrito = TestBed.inject(Carrito);
    const productos = TestBed.inject(Catalogo).todos();
    productos.forEach((p) => carrito.agregar(p));

    const item = TestBed.createComponent(ItemPedido);
    item.componentRef.setInput('producto', productos[1]);
    let emitido: number | undefined;
    item.componentInstance.quitar.subscribe((id) => (emitido = id));
    await item.whenStable();
    item.nativeElement.querySelector('button').click();
    expect(emitido).toBe(2);

    const resumen = TestBed.createComponent(Resumen);
    await resumen.whenStable();
    expect(resumen.nativeElement.textContent).toContain('Tu pedido: 3');
    resumen.nativeElement.querySelector('app-item-pedido button').click();
    await resumen.whenStable();
    expect(resumen.nativeElement.textContent).toContain('Tu pedido: 2');
    expect(carrito.total()).toBe(4000 + 3500);
  });
});
