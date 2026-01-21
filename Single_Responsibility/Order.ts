export class Product {
    id: string;
    name: string;
    price: number;

    constructor(id: string, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

export class Order {
    products: Product[] = [];

    addProduct(product: Product) {
        this.products.push(product);
    }
    
    

    getProducts() {
        return this.products;
    }

    removeProduct(productId: string) {
        this.products = this.products.filter((product) => product.id !== productId);
    }
    
    calculateTotal() {
      return this.products.reduce((total, product) => total + product.price, 0);
    }
    
    generateInvoice() { 
      console.log("Generating invoice...");
      console.log(`
        Invoice Date: ${new Date().toLocaleDateString()}
        Invoice Date: ${new Date().toDateString()}
        ---------------------------
        Product Name \t Price
        
        `);
      this.products.forEach(p => {
        console.log(`\t${p.name}: \t $${p.price}`);
      });
      console.log(`\t---------------------------
        Total: \t\t$${this.calculateTotal()}
      `);
    }
    
    processPayment() {
      console.log("Processing payment...");
      console.log("Payment processed successfully.");
      console.log("Added to accounting system.");
      console.log("Payment confirmation email sent.");
    }
}
const path = require
console.log(__dirname)
console.log(__filename)
// console.log(path.dirname(__filename))
// console.log(path.basename(__filename))
// console.log(path.extname(__filename))
