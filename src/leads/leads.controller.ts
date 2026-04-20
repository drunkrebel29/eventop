import { Controller, Get, Post, Body } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { Prisma } from '@prisma/client';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  create(@Body() data: Prisma.LeadCreateInput) {
    return this.leadsService.create(data);
  }

  @Get()
  findAll() {
    return this.leadsService.findAll();
  }
}
