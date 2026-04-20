import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class LeadsService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.LeadCreateInput) {
    // 1. Create the lead
    const lead = await this.prisma.lead.create({ data });

    // 2. Find active vendors matching the lead's city
    const vendors = await this.prisma.vendor.findMany({
      where: {
        city: { equals: data.city, mode: 'insensitive' },
        is_active: true,
      },
    });

    // 3. Store LeadVendor mappings
    if (vendors.length > 0) {
      await this.prisma.leadVendor.createMany({
        data: vendors.map((v) => ({
          lead_id: lead.id,
          vendor_id: v.id,
        })),
      });
    }

    return lead;
  }

  findAll() {
    return this.prisma.lead.findMany({
      orderBy: { created_at: 'desc' },
    });
  }
}
