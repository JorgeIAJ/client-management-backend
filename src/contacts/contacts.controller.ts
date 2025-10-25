import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { Contact } from './entities/contact.entity';

@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Get()
  getAllContacts(): Promise<Contact[]> {
    return this.contactsService.findAll();
  }

  @Get(':id')
  getContactById(@Param('id') id: number): Promise<Contact> {
    return this.contactsService.findOne(id);
  }

  @Get('client/:clientId')
  getContactsByClient(@Param('clientId') clientId: number): Promise<Contact[]> {
    return this.contactsService.findByClient(clientId);
  }

  @Post()
  createContact(@Body() contactData: Partial<Contact>): Promise<Contact> {
    return this.contactsService.create(contactData);
  }

  @Put(':id')
  updateContact(@Param('id') id: number, @Body() contactData: Partial<Contact>): Promise<Contact> {
    return this.contactsService.update(id, contactData);
  }

  @Delete(':id')
  deleteContact(@Param('id') id: number): Promise<void> {
    return this.contactsService.remove(id);
  }

  @Post('seed')
  seedData() {
    return this.contactsService.seedData();
  }
}