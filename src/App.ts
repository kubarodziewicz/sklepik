import {Product} from './product';
import {Cart} from './Cart';
import {readFileSync} from 'fs'

export default function App()
{
    const cart1: Cart = new Cart();
    const rawData = readFileSync('products.json', 'utf8');
    const products: Product[] = JSON.parse(rawData);

    products.forEach(product => cart1.add(product));

    /*const bigCoffee: Product = {
        id: 1,
        name: "bigCoffee",
        price: 10,
        description: "Big Yummy cofefe",
    }

    const chocolateCake: Product = {
        id: 2,
        name: "ChocolateCake",
        price: 20,
        description: "super god chocolate cace",
    }*/



    console.log(`zaplacisz ${cart1.getTotal()}zł `);
    console.log(`kupisz ${cart1.getAllItems().map(item => `${item.name} - ${item.price}PLN `)}`)
}