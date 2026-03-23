// roles.decorator.ts
import { SetMetadata } from '@nestjs/common';
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);


/*@UseGuards(JwtAuthGuard, RolesGuard)
 @Roles('ADMIN')
@Get('admin-only')
getAdminData() {
  return 'Solo Admin puede ver esto';
} */

  //@Roles('ADMIN', 'EMPLEADO')