import {Product} from './product'

export class Cart {
    private items: Product[] = []

    add(product: Product) {
        this.items.push(product)
    }

    getTotal(): number {
        return this.items.reduce((total, item) => total + item.price, 0)
    }

    getAllItems() {
        return this.items
    }
}
