import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
      constructor(private authService: AuthService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), 
            secretOrKey: process.env.JWT_SECRET || 'topSecret123123', 
        })
      }

      async validate(payload: any){
        // payload contains sub , email, roles
        const user = await this.authService.validateUserById(payload.sub)
        // attach only necessary fields
        return { id: payload.sub, email: payload.email, roles: payload.roles}
      }
}