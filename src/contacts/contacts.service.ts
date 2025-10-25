import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './entities/contact.entity';
import { Client } from '../clients/entities/client.entity';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(Contact)
    private contactsRepository: Repository<Contact>,
    @InjectRepository(Client)
    private clientsRepository: Repository<Client>,
  ) {}

  async findAll(): Promise<Contact[]> {
    return this.contactsRepository.find({
      relations: ['client'],
    });
  }

  async findOne(id: number): Promise<Contact> {
    const contact = await this.contactsRepository.findOne({
      where: { id },
      relations: ['client'],
    });

    if (!contact) {
      throw new NotFoundException(`Contacto con ID ${id} no encontrado`);
    }

    return contact;
  }

  async findByClient(clientId: number): Promise<Contact[]> {
    return this.contactsRepository.find({
      where: { client: { id: clientId } },
      relations: ['client'],
    });
  }

  async create(contactData: Partial<Contact>): Promise<Contact> {
    // Verificar que el cliente existe
    const client = await this.clientsRepository.findOne({ 
      where: { id: contactData.client?.id } 
    });
    
    if (!client) {
      throw new NotFoundException('Cliente no encontrado');
    }

    const contact = this.contactsRepository.create({
      ...contactData,
      client: client,
    });

    return this.contactsRepository.save(contact);
  }

  async update(id: number, contactData: Partial<Contact>): Promise<Contact> {
    await this.contactsRepository.update(id, contactData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.contactsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Contacto con ID ${id} no encontrado`);
    }
  }

  // Datos de ejemplo
  async seedData() {
    const clients = await this.clientsRepository.find();
    
    if (clients.length === 0) {
      throw new NotFoundException('No hay clientes para crear contactos');
    }

    const contacts = await this.contactsRepository.save([
      {
        name: 'María García',
        position: 'Gerente Comercial',
        email: 'maria.garcia@empresaabc.com',
        phone: '+57 3112223333',
        client: clients[0], // Empresa ABC
      },
      {
        name: 'Carlos Rodríguez',
        position: 'Director de Ventas',
        email: 'carlos.rodriguez@empresaabc.com',
        phone: '+57 3004445555',
        client: clients[0], // Empresa ABC
      },
    ]);

    return contacts;
  }
}