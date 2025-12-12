export class CreateProductoDto {
  descripcion: string;
  precio: number;
  urlImagen?: string;
  categoria: { id: number };
}
