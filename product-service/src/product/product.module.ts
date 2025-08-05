import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'src/auth/jwt.strategy';

@Module({
  imports: [
    JwtModule.register({
      secret: 'secretkey',
      signOptions: {expiresIn: '1h'}
    })
  ],
  controllers: [ProductController],
  providers: [ProductService, JwtStrategy]
})
export class ProductModule {}
