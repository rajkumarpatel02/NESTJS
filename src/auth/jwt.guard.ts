import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AuthGuard } from "@nestjs/passport";
import { ROLES_KEY } from "./roles.decorator";

@Injectable()
export class RolesGuard extends AuthGuard('jwt') implements CanActivate {
  constructor(private reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1️⃣ First, run Passport JWT validation
    const can = (await super.canActivate(context)) as boolean;
    if (!can) return false;

    // 2️⃣ Get the current request (with user added by Passport)
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // 3️⃣ Get roles required for this route
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // 4️⃣ If no specific roles are required → allow access
    if (!requiredRoles || requiredRoles.length === 0) return true;

    // 5️⃣ Check if user has at least one required role
    return requiredRoles.some((role) => user?.roles?.includes(role));
  }
}
