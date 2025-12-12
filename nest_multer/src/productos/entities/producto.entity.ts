import { Categoria } from 'src/categorias/entities/categoria.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.productos)
  categoria: Categoria;

  @Column('varchar', { length: 100 })
  descripcion: string;

  @Column('decimal')
  precio: number;

  @Column('varchar', { nullable: true, length: 255, name: 'url_imagen' })
  urlImagen: string;
}
