import { CanActivate, ExecutionContext, Injectable, SetMetadata, UnauthorizedException }
    from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { IS_PUBLIC_KEY } from "src/usuarios/decorators/public.decorator";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService, private reflector: Reflector) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic)
            return true;

        const request = context.switchToHttp().getRequest();

        const tokenName = process.env.TOKEN_NAME ?? 'auth_autobus_token';
        const token = this.extractToken(request) || request.cookies?.[tokenName];
        if (!token) {
            throw new UnauthorizedException("Inicia sesión");
        }

        try {
            const payload = await this.jwtService.verifyAsync(
                token,
                {
                    secret: process.env.JWT_KEY
                }
            );
            request.user = payload.user;
        } catch {
            throw new UnauthorizedException("Token no válido");
        }

        return true;
    }

    private extractToken(request: Request) {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}
