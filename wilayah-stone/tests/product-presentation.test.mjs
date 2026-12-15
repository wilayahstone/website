import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import test from 'node:test';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

const require=createRequire(import.meta.url),modules=new Map();
function moduleURL(file){
 file=path.resolve(file);if(modules.has(file))return modules.get(file);
 let js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 js=js.replace(/^(\s*(?:import|export)\s+[^;\n]*?\s+from\s+)(['"])([^'"]+)\2/gm,(_,prefix,q,spec)=>{
  if(spec.startsWith('.')){
   const base=path.resolve(path.dirname(file),spec),resolved=[base+'.tsx',base+'.ts',base+'/index.tsx',base+'/index.ts'].find(candidate=>fs.existsSync(candidate));
   return `${prefix}'${moduleURL(resolved)}'`;
  }
  const resolved=spec==='culori'?import.meta.resolve(spec):pathToFileURL(require.resolve(spec).replace(/\.cjs$/,'.js')).href;
  return `${prefix}'${resolved}'`;
 });
 const url='data:text/javascript;base64,'+Buffer.from(js).toString('base64');modules.set(file,url);return url;
}

const {ProductInformation,ProductPriceDisplay,ProductFacts,ProductSpecifications}=await import(moduleURL('app/components/product-presentation.tsx'));
const {normalizeProductSale,productPricingIssues,productSale}=await import(moduleURL('lib/product-pricing.ts'));

const product={id:'PRD-TEST-RING',name:'A considered Aqeeq ring',stone:'Aqeeq',engraving:'Plain',metal:'925 sterling silver',price:null,originalPrice:50000,discountedPrice:40000,discountPercent:25,showPublicPrice:true,soldCount:12,availableQuantity:25,condition:'New',status:'Made to order',weight:'8 grams',dimensions:'12 × 16 mm',origin:'Yemen',treatment:'No treatment disclosed',description:'An individually selected Aqeeq stone set in 925 sterling silver.',attributes:[{id:'one',name:'Colour',values:['Red']}],supplier:'',capacity:0,deliveryDays:0,verified:false};

test('public product information renders gallery-related facts, specifications, then the full description',()=>{
 const html=renderToStaticMarkup(React.createElement(React.Fragment,null,
  React.createElement(ProductPriceDisplay,{product}),
  React.createElement(ProductFacts,{product}),
  React.createElement(ProductInformation,{product}),
 ));
 for(const value of ['50,000','40,000','20% OFF','Sold items','12','Condition','New','Available quantity','25','Colour','Red','8 grams','Yemen','An individually selected Aqeeq stone'])assert.ok(html.includes(value),value);
 assert.ok(html.indexOf('Product specifications')<html.indexOf('Product description'));
 assert.match(html,/class="original-price"[^>]*>[^<]*50,000/);
});
test('public price display requires opt-in and shows the original and discounted price together',()=>{
 const sale=renderToStaticMarkup(React.createElement(ProductPriceDisplay,{product:{...product,showPublicPrice:true}}));
 assert.match(sale,/50,000/);assert.match(sale,/40,000/);assert.match(sale,/20% OFF/);
 const regular=renderToStaticMarkup(React.createElement(ProductPriceDisplay,{product:{...product,price:32000,originalPrice:null,discountedPrice:null,discountPercent:null,showPublicPrice:true}}));
 assert.match(regular,/32,000/);
 const hidden=renderToStaticMarkup(React.createElement(ProductPriceDisplay,{product:{...product,showPublicPrice:false}}));
 assert.match(hidden,/Personal quotation/);assert.doesNotMatch(hidden,/50,000|40,000/);
});

test('buyer specifications include the gemstone and respect public price visibility',()=>{
 const visible=renderToStaticMarkup(React.createElement(ProductSpecifications,{product}));
 assert.match(visible,/<dt>Gemstone<\/dt><dd>Aqeeq<\/dd>/);
 assert.match(visible,/<dt>Price<\/dt><dd><span class="product-price-display">/);
 assert.match(visible,/50,000/);assert.match(visible,/40,000/);assert.match(visible,/20% OFF/);
 const hidden=renderToStaticMarkup(React.createElement(ProductSpecifications,{product:{...product,showPublicPrice:false}}));
 assert.match(hidden,/<dt>Gemstone<\/dt><dd>Aqeeq<\/dd>/);
 assert.match(hidden,/<dt>Price<\/dt><dd><span class="product-price-display">/);
 assert.match(hidden,/Personal quotation/);assert.doesNotMatch(hidden,/50,000|40,000/);
});

test('backend pricing normalizes either a sale price or percentage and rejects inconsistent prices',()=>{
 assert.deepEqual(normalizeProductSale({originalPrice:50000,discountedPrice:40000,discountPercent:9}),{originalPrice:50000,discountedPrice:40000,discountPercent:20});
 assert.deepEqual(normalizeProductSale({originalPrice:50000,discountedPrice:null,discountPercent:20}),{originalPrice:50000,discountedPrice:40000,discountPercent:20});
 assert.deepEqual(productSale({originalPrice:50000,discountedPrice:40000,discountPercent:9}),{originalPrice:50000,discountedPrice:40000,discountPercent:20});
 assert.ok(productPricingIssues({originalPrice:50000,discountedPrice:50000,discountPercent:null}).some(issue=>issue.includes('lower')));
 assert.ok(productPricingIssues({originalPrice:null,discountedPrice:40000,discountPercent:null}).some(issue=>issue.includes('original price')));
 assert.ok(productPricingIssues({originalPrice:50000,discountedPrice:null,discountPercent:100}).some(issue=>issue.includes('percentage')));
});
