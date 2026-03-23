import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class EmployeesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async create(organizationId: string, dto: CreateEmployeeDto) {
    const department = await this.prisma.department.findFirst({
      where: {
        id: dto.departmentId,
        organizationId,
      },
    });

    if (!department) {
      throw new NotFoundException('Department not found');
    }

    const existingEmployee = await this.prisma.employee.findFirst({
      where: {
        email: dto.email,
        organizationId,
      },
    });

    if (existingEmployee) {
      throw new BadRequestException('Employee with this email already exists');
    }

    const employee = await this.prisma.employee.create({
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email,
        departmentId: dto.departmentId,
        organizationId,
      },
      include: {
        department: true,
      },
    });

    await this.auditService.log({
      organizationId,
      action: 'EMPLOYEE_CREATED',
      entity: 'Employee',
      entityId: employee.id,
    });

    return employee;
  }

  async list(organizationId: string) {
    return this.prisma.employee.findMany({
      where: { organizationId },
      include: {
        department: true,
      },
      orderBy: {
        firstName: 'asc',
      },
    });
  }

  async findOne(organizationId: string, employeeId: string) {
    const employee = await this.prisma.employee.findFirst({
      where: {
        id: employeeId,
        organizationId,
      },
      include: {
        department: true,
      },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    return employee;
  }
}
