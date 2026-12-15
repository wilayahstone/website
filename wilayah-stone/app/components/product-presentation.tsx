import type {ReactNode} from 'react';
import type {Product} from '../../lib/catalog';
import {hasVariations,productPriceLabel} from '../../lib/variations';
import {productMoney,productSale} from '../../lib/product-pricing';
import {productMaterialDescription} from '../../lib/variations';
import {safePublicStatus} from '../../lib/commerce';
import {ProductDescription} from './product-description';

export function ProductPriceDisplay({product,compact=false}:{product:Product;compact?:boolean}){
 const sale=!hasVariations(product)&&product.showPublicPrice?productSale(product):null;
 const price=!hasVariations(product)&&product.showPublicPrice&&product.price!==null?productMoney(product.price):productPriceLabel(product);
 return <span className={`product-price-display${compact?' compact':''}`}>
  {sale?<><span className="original-price">{productMoney(sale.originalPrice)}</span><strong className="price-quote">{productMoney(sale.discountedPrice)}</strong><span className="discount-badge">{sale.discountPercent}% OFF</span></>:<span className="price-quote">{price}</span>}
 </span>;
}

export function ProductFacts({product}:{product:Product}){
 return <dl className="product-meta"><div><dt>Sold items</dt><dd>{product.soldCount??0}</dd></div><div><dt>Condition</dt><dd>{product.condition||'New'}</dd></div><div><dt>Available quantity</dt><dd>{product.availableQuantity??0}</dd></div></dl>;
}

export function ProductSpecifications({product}:{product:Product}){
 const rows:Array<{label:string;value:ReactNode}>=[
  ...(product.attributes||[]).filter(attribute=>attribute.name.trim()&&attribute.values.length).map(attribute=>({label:attribute.name,value:attribute.values.join(' / ')})),
  {label:'Gemstone',value:product.stone},
  {label:'Price',value:<ProductPriceDisplay product={product}/>},
  {label:'Material',value:productMaterialDescription(product)},
  {label:'Engraving',value:product.engraving==='Plain'?'Plain stone':product.engraving},
  {label:'Silver weight',value:product.weight},
  {label:'Stone dimensions',value:product.dimensions},
  {label:'Origin',value:product.origin},
  {label:'Treatments',value:product.treatment},
  {label:'Availability',value:safePublicStatus(product.status)},
 ];
 return <dl>{rows.filter(({value})=>typeof value!=='string'||value.trim()).map(({label,value})=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function ProductInformation({product}:{product:Product}){
 return <div className="product-information product-information-flow">
  <section><h2>Product specifications</h2><ProductSpecifications product={product}/></section>
  <section className="product-description-section"><h2>Product description</h2><ProductDescription description={product.description} richText={product.descriptionRichText}/></section>
 </div>;
}
