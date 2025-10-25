import{ agregarStock, totalizarPorCategoria, type Producto, clasificarInventario } from "./inventario";

const inventario: Producto[] = [
    {id: 1, nombre: 'Laptop', categoria: 'Electronica', precio: 1200, stock: 3},
    {id: 2, nombre: 'Pantalon', categoria: 'Textil', precio: 18, stock: 15},
    {id: 3, nombre: 'Tomates', categoria: 'Alimentos', precio: 4, stock: 20},
    {id: 4, nombre: 'Mouse', categoria: 'Electronica', precio: 120, stock: 0},
]

const reporte = clasificarInventario(inventario[2]);
console.log('Reporte de producto: ',reporte);

const actualizado = agregarStock(inventario[2], 10);
console.log('Producto actualizado: ',actualizado);

const totalAlimentos = totalizarPorCategoria(inventario, 'Alimentos');
console.log('Total en Alimentos: ',totalAlimentos);