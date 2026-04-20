import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VendorsService {
  constructor(private prisma: PrismaService) {}

  findByCity(city: string) {
    return this.prisma.vendor.findMany({
      where: {
        city: { equals: city, mode: 'insensitive' },
        is_active: true,
      },
    });
  }
}
