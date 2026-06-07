import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import type { Request } from 'express';

@Injectable()
export class RoleGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    const role = request.headers.role as string;

    if (role !== 'admin') {
      throw new ForbiddenException('Admin Only');
    }

    return true;
  }
}
