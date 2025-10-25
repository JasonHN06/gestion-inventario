export type Categoria = 'Electronica' | 'Alimentos' | 'Textil';

export interface Producto {
    id: number;
    nombre: string;
    categoria: Categoria;
    precio: number;
    stock: number;
    proovedor?: string;
}

export type EstadoInventario = 'Disponible' | 'Bajo Stock' | 'Agotado';

export interface ReporteProducto {
    producto: Producto;
    estado: EstadoInventario;
}

export function clasificarInventario(producto: Producto): ReporteProducto {
    let estado: EstadoInventario
    if (producto.stock === 0){
        estado = 'Agotado';
    } else if (producto.stock <= 5) {
        estado = 'Bajo Stock';
    } else {
        estado = "Disponible";
    }

    return { producto, estado };
}

export function agregarStock(producto: Producto, cantidad: number) : Producto {
    return {
        ...producto, // Clonar la reserva original
        stock: producto.stock + cantidad,
    };
}

export function totalizarPorCategoria(
    inventario: Producto[],
    categoria: Categoria
): number {
    return inventario
    .filter((p) => p.categoria === categoria)
    .reduce((total, p) => total + p.precio * p.stock, 0);
}