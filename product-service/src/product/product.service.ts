import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.model';

@Injectable()
export class ProductService {
    private products: Product[] = [
        {
            id: 1,
            name: "Dracaufeu Vmax",
            description: 'Carte ultra rare brillante',
            price: 120,
            imageUrl: 'https://exemple.com/charizard.png',
        }
    ]

    findAll() {
        return this.products;
    }

    findOne(id: number) {
        const product = this.products.find(p => p.id === id);
        if (!product) throw new NotFoundException('Produit non trouvé');
        return product;
    }

    create(product: Product) {
        this.products.push(product);
        return product;
    }
}
