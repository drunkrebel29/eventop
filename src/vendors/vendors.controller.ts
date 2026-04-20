import { Controller, Get, Query } from '@nestjs/common';
import { VendorsService } from './vendors.service';

@Controller('vendors')
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Get()
  findByCity(@Query('city') city: string) {
    return this.vendorsService.findByCity(city || '');
  }
}
