import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { deleteFile } from '../common/delete-file';
import { Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private categoriasRepository: Repository<Categoria>,
  ) {}

  create(dto: any) {
    const categoria = this.categoriasRepository.create(dto);
    return this.categoriasRepository.save(categoria);
  }

  findAll() {
    return this.categoriasRepository.find();
  }

  findOne(id: number) {
    return this.categoriasRepository.findOne({ where: { id } });
  }

  async update(id: number, dto: any) {
    const categoria = await this.findOne(id);

    if (!categoria) return null;

    // elimina imagen previa si llega nueva
    if (dto.urlImagen && categoria.urlImagen) {
      deleteFile(categoria.urlImagen);
    }

    Object.assign(categoria, dto);
    return this.categoriasRepository.save(categoria);
  }

  async delete(id: number) {
    const categoria = await this.findOne(id);

    if (!categoria) return null;

    if (categoria.urlImagen) {
      deleteFile(categoria.urlImagen);
    }

    return this.categoriasRepository.remove(categoria);
  }
}
