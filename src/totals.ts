const shopName: string = "Mwea Electronics";
const mpesaSalesCents: number = 125050;
const cashSaleCents: number = 30000;
const expensesCents: number = 20000;

const salesCents: number = mpesaSalesCents + cashSaleCents;
const balanceCents: number = salesCents - expensesCents;

console.log(shopName);
console.log(`Sales: KES ${(salesCents / 100).toFixed(2)}`);

if (balanceCents > 0) {
    console.log(`Balance: KES ${(balanceCents / 100).toFixed(2)}`);
} else {
    console.log("Warning: expenses are more than sales");
    
}