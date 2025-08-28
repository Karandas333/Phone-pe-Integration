import { Request, Response } from 'express';

export class ProductController {
    private products: Array<{ id: number; name: string; price: number }> = [
        { id: 1, name: "Product 1", price: 100 },
        { id: 2, name: "Product 2", price: 200 },
        { id: 3, name: "Product 3", price: 300 },
        { id: 3, name: "Product 4", price: 1 },
    ];

    public getAllProducts(req: Request, res: Response): void {
        res.json(this.products);
    }

    public getProductById(req: Request, res: Response): void {
        const productId = parseInt(req.params.id, 10);
        const product = this.products.find(p => p.id === productId);
        
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    }
}

export function getProducts(req: Request, res: Response) {
    // Added imageUrl to each product for a better UI
    res.json([
        { id: 1, name: 'Aura Chronograph Watch', price: 150, imageUrl: 'https://picsum.photos/seed/watch/400/400' },
        { id: 2, name: 'Luxe Leather Handbag', price: 250, imageUrl: 'https://picsum.photos/seed/handbag/400/400' },
        { id: 3, name: 'Silk Scarf "Elegance"', price: 75, imageUrl: 'https://picsum.photos/seed/scarf/400/400' },
        { id: 4, name: 'Golden Era Sunglasses', price: 120, imageUrl: 'https://picsum.photos/seed/sunglasses/400/400' },
        { id: 4, name: 'Hot Coffe for me plzz.', price: 1, imageUrl: 'https://plus.unsplash.com/premium_photo-1674407009848-4da7a12b6b25?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    ]);
}