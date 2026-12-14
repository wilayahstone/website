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
 const rows=[
  ...(product.attributes||[]).filter(attribute=>attribute.name.trim()&&attribute.values.length).map(attribute=>[attribute.name,attribute.values.join(' / ')]),
  ['Material',productMaterialDescription(product)],
  ['Engraving',product.engraving==='Plain'?'Plain stone':product.engraving],
  ['Silver weight',product.weight],
  ['Stone dimensions',product.dimensions],
  ['Origin',product.origin],
  ['Treatments',product.treatment],
  ['Availability',safePublicStatus(product.status)],
 ];
 return <dl>{rows.filter(([,value])=>value.trim()).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function ProductInformation({product}:{product:Product}){
 return <div className="product-information product-information-flow">
  <section><h2>Product specifications</h2><ProductSpecifications product={product}/></section>
  <section className="product-description-section"><h2>Product description</h2><ProductDescription description={product.description} richText={product.descriptionRichText}/></section>
 </div>;
}
