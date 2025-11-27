import { IsDate, IsOptional, IsString } from 'class-validator';

export class CreateClinicaVeterinariaDto {
  @IsString()
  @IsOptional()
  name: string;
  @IsString()
  nombre: string;
  @IsString()
   especie: string;
    @IsString()
    raza: string;
    @IsString()
    color:string;
    @IsDate()
    fecha_nacimiento: Date;
    @IsString()
    peso_kg: string;
    @IsString()
    nombre_duenio: string;
    @IsString()
    telefono_duenio: string;
    @IsString()
    email_duenio: string;
    @IsString()
    estado: string;
}
