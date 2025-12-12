import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private productosRepository: Repository<Producto>,
  ) {}

  create(dto: any) {
    const producto = this.productosRepository.create(dto);
    return this.productosRepository.save(producto);
  }

  findAll() {
    return this.productosRepository.find({ relations: ['categoria'] });
  }

  findOne(id: number) {
    return this.productosRepository.findOne({
      where: { id },
      relations: ['categoria'],
    });
  }

  async update(id: number, dto: any) {
    const producto = await this.findOne(id);

    if (!producto) return null;

    Object.assign(producto, dto);
    return this.productosRepository.save(producto);
  }

  async delete(id: number) {
    const producto = await this.findOne(id);

    if (!producto) return null;

    return this.productosRepository.remove(producto);
  }
}
