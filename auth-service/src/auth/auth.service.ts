import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/entities/user.entity';

@Injectable()
export class AuthService {
  
  private users: User[] = [];

  constructor(
      private jwtService: JwtService, 
      @InjectRepository(User)
      private userRepo: Repository<User>,
  ) {}

  async register(email: string, password: string) {
      
      const hashed = await bcrypt.hash(password, 10);
      const user = this.userRepo.create({email, password: hashed})
      await this.userRepo.save(user);
    
      return { message: 'User registered' };
    }

  async login(email: string, password: string) {
      
      const user = await this.userRepo.findOneBy({ email });
      console.log('User trouvé :', user);
      
      if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new UnauthorizedException('Invalid credentials');
      }
      
      const token = await this.jwtService.signAsync({ email: user.email });

      return { access_token: token };
    }
    
  profile(email: string) {
    return { message: `Welcome back, ${email}` };
  }
}
