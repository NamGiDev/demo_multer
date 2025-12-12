import { Producto } from 'src/productos/entities/producto.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('categorias')
export class Categoria {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('varchar', { length: 100, nullable: true })
  nombre: string;

  @Column('varchar', { nullable: true, length: 255, name: 'url_imagen' })
  urlImagen: string;

  @OneToMany(() => Producto, (producto) => producto.categoria)
  productos: Producto[];
}
