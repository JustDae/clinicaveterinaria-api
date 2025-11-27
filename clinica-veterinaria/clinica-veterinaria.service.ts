import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClinicaVeterinaria } from './clinica-veterinaria.entity';
import { CreateClinicaVeterinariaDto } from './dto/create-clinica-veterinaria.dto';
import { UpdateClinicaVeterinariaDto } from './dto/update-clinica-veterinaria.dto';

@Injectable()
export class ClinicaVeterinariaService {
  constructor(
    @InjectRepository(ClinicaVeterinaria) 
    private readonly ClinicaVeterinariaRepository: Repository<ClinicaVeterinaria>,
  ) {}

  create(createClinicaVeterinariaDto: CreateClinicaVeterinariaDto) {
    const ClinicaVeterinaria = this.ClinicaVeterinariaRepository.create(createClinicaVeterinariaDto);
    return this.ClinicaVeterinariaRepository.save(ClinicaVeterinaria);
  }

  findAll() {
    return this.ClinicaVeterinariaRepository.find();
  }

  findOne(id: string) {
    return this.ClinicaVeterinariaRepository.findOne({ where: { id } });
  }

  async update(id: string, updateClinicaVeterinariaDto: UpdateClinicaVeterinariaDto) {
    const ClinicaVeterinaria = await this.ClinicaVeterinariaRepository.findOne({ where: { id } });
    if (!ClinicaVeterinaria) return null;
    Object.assign(ClinicaVeterinaria, updateClinicaVeterinariaDto);
    return this.ClinicaVeterinariaRepository.save(ClinicaVeterinaria);
  }

  async remove(id: string) {
    const ClinicaVeterinaria = await this.ClinicaVeterinariaRepository.findOne({ where: { id } });
    if (!ClinicaVeterinaria) return null;
    return this.ClinicaVeterinariaRepository.remove(ClinicaVeterinaria);
  }
}
