import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private clientsRepository: Repository<Client>,
  ) {}

  async findAll(): Promise<Client[]> {
    return this.clientsRepository.find({
      relations: ['contacts'],
    });
  }

  async findOne(id: number): Promise<Client> {
    const client = await this.clientsRepository.findOne({
      where: { id },
      relations: ['contacts'],
    });

    if (!client) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    return client;
  }

  async create(clientData: Partial<Client>): Promise<Client> {
    const client = this.clientsRepository.create(clientData);
    return this.clientsRepository.save(client);
  }

  async update(id: number, clientData: Partial<Client>): Promise<Client> {
    await this.clientsRepository.update(id, clientData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.clientsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }
  }

  // Datos de ejemplo para probar
  async seedData() {
    const clients = await this.clientsRepository.save([
      {
        name: 'Empresa ABC S.A.S.',
        email: 'contacto@empresaabc.com',
        phone: '+57 123456789',
        address: 'Calle 123 #45-67, Bogotá',
        type: 'company',
      },
      {
        name: 'Juan Pérez',
        email: 'juan.perez@email.com',
        phone: '+57 987654321',
        address: 'Avenida 456 #78-90, Medellín',
        type: 'individual',
      },
    ]);

    return clients;
  }
}