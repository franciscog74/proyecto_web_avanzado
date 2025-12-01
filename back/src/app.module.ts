import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { RutasModule } from './rutas/rutas.module';
import { CiudadesModule } from './ciudades/ciudades.module';
import { TicketsModule } from './tickets/tickets.module';
import { UsuariosModule } from './usuarios/usuarios.module';

@Module({
  imports: [ConfigModule.forRoot(), TypeOrmModule.forRoot({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: +(process.env.DB_PORT ?? 5432),
    username: 'postgres',
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    entities: [],
    autoLoadEntities: true,
    // synchronize: true,
    synchronize: false,
  }),
    RutasModule,
    CiudadesModule,
    TicketsModule,
    UsuariosModule
  ],
})
export class AppModule {}
