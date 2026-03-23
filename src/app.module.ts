import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { OrganizationsModule } from './modules/organizations/organizations.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { AuditModule } from './modules/audit/audit.module';
import { LeaveTypesModule } from './modules/leave/leave-types/leave-types.module';
import { LeaveRequestsModule } from './modules/leave/leave-requests/leave-requests.module';
//import { AuditModule } from './modules/audit/audit.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    OrganizationsModule,
    DepartmentsModule,
    EmployeesModule,
    LeaveTypesModule,
    AuditModule,
    LeaveRequestsModule,
    AuthModule,
  ],
  providers: [],
})
export class AppModule {}
