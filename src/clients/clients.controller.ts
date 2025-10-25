import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { Client } from './entities/client.entity';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  getAllClients(): Promise<Client[]> {
    return this.clientsService.findAll();
  }

  @Get(':id')
  getClientById(@Param('id') id: number): Promise<Client> {
    return this.clientsService.findOne(id);
  }

  @Post()
  createClient(@Body() clientData: Partial<Client>): Promise<Client> {
    return this.clientsService.create(clientData);
  }

  @Put(':id')
  updateClient(@Param('id') id: number, @Body() clientData: Partial<Client>): Promise<Client> {
    return this.clientsService.update(id, clientData);
  }

  @Delete(':id')
  deleteClient(@Param('id') id: number): Promise<void> {
    return this.clientsService.remove(id);
  }

  @Post('seed')
  seedData() {
    return this.clientsService.seedData();
  }
}