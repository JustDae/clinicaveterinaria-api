import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClinicaVeterinariaService } from './clinica-veterinaria.service';
import { ClinicaVeterinariaController } from './clinica-veterinaria.controller';
import { ClinicaVeterinaria } from './clinica-veterinaria.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClinicaVeterinaria])],
  controllers: [ClinicaVeterinariaController],
  providers: [ClinicaVeterinariaService],
})
export class ClinicaVeterinariaModule {}
