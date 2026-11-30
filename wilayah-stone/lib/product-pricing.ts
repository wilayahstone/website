import type {Product} from './catalog';

type SaleFields=Pick<Product,'originalPrice'|'discountedPrice'|'discountPercent'>;
export type ProductSale={originalPrice:number;discountedPrice:number;discountPercent:number};

const roundedPrice=(value:number)=>Math.round(value*100)/100;
const roundedPercent=(value:number)=>Math.round(value*100)/100;

export function normalizeProductSale(fields:SaleFields):SaleFields{
 const originalPrice=fields.originalPrice??null,discountedPrice=fields.discountedPrice??null,discountPercent=fields.discountPercent??null;
 if(originalPrice===null)return {originalPrice:null,discountedPrice:null,discountPercent:null};
 if(discountedPrice!==null&&discountedPrice<originalPrice){
  return {originalPrice,discountedPrice,discountPercent:roundedPercent((1-discountedPrice/originalPrice)*100)};
 }
 if(discountPercent!==null&&discountPercent>0&&discountPercent<100){
  return {originalPrice,discountedPrice:roundedPrice(originalPrice*(1-discountPercent/100)),discountPercent};
 }
 return {originalPrice,discountedPrice:null,discountPercent:null};
}

export function productSale(fields:SaleFields):ProductSale|null{
 const sale=normalizeProductSale(fields);
 if(sale.originalPrice==null||sale.discountedPrice==null||sale.discountPercent==null||sale.discountPercent<=0)return null;
 return {originalPrice:sale.originalPrice,discountedPrice:sale.discountedPrice,discountPercent:sale.discountPercent};
}

export function productPricingIssues(fields:SaleFields):string[]{
 const errors:string[]=[];
 const original=fields.originalPrice,discounted=fields.discountedPrice,percent=fields.discountPercent;
 if(original!=null&&(!Number.isFinite(original)||original<1))errors.push('Enter an original price above zero.');
 if(discounted!=null&&(!Number.isFinite(discounted)||discounted<1))errors.push('Enter a discounted price above zero.');
 if(discounted!=null&&original==null)errors.push('Add an original price before setting a discounted price.');
 if(original!=null&&discounted!=null&&discounted>=original)errors.push('The discounted price must be lower than the original price.');
 if(percent!=null&&(!Number.isFinite(percent)||percent<=0||percent>=100))errors.push('Enter a discount percentage greater than zero and less than 100.');
 if(percent!=null&&original==null)errors.push('Add an original price before setting a discount percentage.');
 return errors;
}

export function productMoney(amount:number):string{
 return new Intl.NumberFormat('en-PK',{style:'currency',currency:'PKR',maximumFractionDigits:2}).format(amount);
}
