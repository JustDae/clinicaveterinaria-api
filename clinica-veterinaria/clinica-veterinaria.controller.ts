import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ClinicaVeterinariaService } from './clinica-veterinaria.service';
import { CreateClinicaVeterinariaDto } from './dto/create-clinica-veterinaria.dto';
import { UpdateClinicaVeterinariaDto } from './dto/update-clinica-veterinaria.dto';

@Controller('Clinica-veterinaria')
export class ClinicaVeterinariaController {
  constructor(private readonly clinicaVeterinariaService: ClinicaVeterinariaService) {}

  @Post()
  create(@Body() createClinicaVeterinariaDto: CreateClinicaVeterinariaDto) {
    return this.clinicaVeterinariaService.create(createClinicaVeterinariaDto);
  }

  @Get()
  findAll() {
    return this.clinicaVeterinariaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clinicaVeterinariaService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateClinicaVeterinariaDto: UpdateClinicaVeterinariaDto) {
    return this.clinicaVeterinariaService.update(id, updateClinicaVeterinariaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clinicaVeterinariaService.remove(id);
  }
}
