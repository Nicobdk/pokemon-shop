/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Controller, Get, Param, Post, Body, Request, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }
    
    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@Request() req) {
        console.log('User connecté :', req.user);        
        return this.productService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.productService.findOne(+id);
    }

    @Post()
    create(@Body() body: any) {
        return this.productService.create(body);
    }
    
}
