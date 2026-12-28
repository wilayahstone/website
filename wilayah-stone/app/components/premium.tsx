'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowRight,Gem,ShieldCheck,Package,Heart,Ruler} from 'lucide-react';
import {stones,catalog} from '../../lib/catalog';
import {ProductImage} from './product-image';
import {ringImageCaption} from '../../lib/product-imagery';
import {RingSizeChart} from './ring-size-chart';
export function Brand(){return <span className="approved-brand"><img src="/assets/logo-display.webp" alt="Wilayah Stone — Love and wilayah in every hand."/></span>}
const stories=[
 ['Aqeeq','Warmth, with character.','A rich, warm palette for an expressive silver setting. Explore the twelve-name engraving collection.','Rust / carnelian tones'],
 ['Firoza','A moment of blue.','Turquoise blue, silver and a name that matters. Choose your preferred shade and matrix with the atelier.','Blue / turquoise tones'],
 ['Dur-e-Najaf','Quiet clarity.','A clear cabochon and a luminous silver setting give your chosen name space to be seen.','Clear / translucent'],
 ['Hadeed-e-Chini','Depth in the details.','Deep metallic tones, polished silver and considered calligraphy.','Dark / metallic tones'],
 ['Yaqoot','A singular accent.','A plain Yaqoot design that places colour at the centre. Choose your stone and its setting with the atelier.','Ruby tones'],
 ['Peridot','A softer shade of green.','A fresh green plain-stone design with an understated silver setting.','Yellow-green tones'],
 ['Emerald','Green, with presence.','A deep green centre and a considered silver setting. Your stone and finish are chosen with the atelier.','Deep green tones'],
 ['Marjaan','A warm, distinctive choice.','A warm coral-toned cabochon framed in silver. Material and sourcing form part of your written specification.','Coral tones']
];
export function PremiumSections({onChoose,products=catalog}:{onChoose:(id:string)=>void;products?:typeof catalog}){
 const [active,setActive]=useState(1),[style,setStyle]=useState('Engraved'),[step,setStep]=useState(0),[diameter,setDiameter]=useState('');
 const sizeGuideRef=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{
  const openSizeGuide=()=>{
   if(window.location.hash!=='#ring-size-chart'||!sizeGuideRef.current)return;
   sizeGuideRef.current.open=true;
   requestAnimationFrame(()=>sizeGuideRef.current?.scrollIntoView({block:'start'}));
  };
  openSizeGuide();
  window.addEventListener('hashchange',openSizeGuide);
  return ()=>window.removeEventListener('hashchange',openSizeGuide);
 },[]);

 const [name,title,copy,tone]=stories[active];
 const options=products.filter(p=>p.stone===name&&(style==='Plain'?p.engraving==='Plain':p.engraving!=='Plain'));
 const choice=options[0]||products.find(p=>p.stone===name);
 const steps=[['The selection','Begin with what matters to you.','Choose the stone family and ring design. Every image is a design reference until a specific stone and setting are approved.'],['The agreement','Clarity before commitment.','The maker reviews your size, engraving proof, materials, full price and exact delivery commitment. A request itself is not a purchase.'],['The making','Each detail, considered.','After the written agreement and verified full payment, the confirmed maker produces the ring against your approved specification.'],['The final check','A promise kept in the details.','Quality review checks the stone, size, finish and approved engraving. The ring travels to Karachi for receiving, packaging and agreed customer dispatch.']];
 return <>
 <section className="editorial-band reveal-section"><span>THE WILAYAH APPROACH</span><p>A personal piece.<br/><em>A considered beginning.</em></p><div>Choose with meaning. Ask with confidence.<br/>Agree every detail before the ring is made.</div></section>
 <section className="section stone-studio reveal-section" id="stone-studio"><div className="section-heading horizontal"><div><div className="eyebrow">AN INTERACTIVE STONE LIBRARY</div><h2>Find your colour. Shape your story.</h2></div><span className="studio-counter">{String(active+1).padStart(2,'0')} / 08</span></div><div className="studio-layout"><div className={`studio-display shade-${active}`}>{choice&&<ProductImage key={choice.id} product={choice} large className="studio-transition"/>}<span className="display-label">{name}</span></div><div className="studio-copy"><div className="eyebrow">{tone}</div><h3 key={name}>{title}</h3><p key={name+'-description'} className="studio-description">{copy}</p><div className="swatch-list" role="group" aria-label="Explore gemstones">{stones.map((s,i)=><button aria-pressed={active===i} key={s} onClick={()=>setActive(i)}><i className={`gem-orb gem-${i}`}/>{s}</button>)}</div><div className="studio-style"><span>YOUR EXPRESSION</span>{['Engraved','Plain'].map(v=><button key={v} aria-pressed={style===v} onClick={()=>setStyle(v)}>{v}</button>)}</div><p className="small">{options.length?`${options.length} matching design${options.length===1?'':'s'} in this family.`:choice?`This family currently offers ${choice.engraving==='Plain'?'plain designs':'the twelve-name engraving collection'}.`:'No designs are currently listed in this family.'}</p><button className="primary" disabled={!choice} onClick={()=>choice&&onChoose(choice.id)}>Personalise {name} <ArrowUpRight size={16}/></button><small className="studio-disclaimer">{ringImageCaption}</small></div></div></section>
 <section className="craft-section reveal-section"><div className="craft-intro"><div className="eyebrow">FROM INTENTION TO DETAIL</div><h2>Your ring.<br/>Its own journey.</h2><p>A transparent made-to-order process, designed around an agreed specification.</p><div className="craft-seal"><Brand/></div></div><div className="craft-content"><div className="craft-tabs" role="group" aria-label="Making process">{steps.map((s,i)=><button key={s[0]} aria-pressed={step===i} onClick={()=>setStep(i)}><span>0{i+1}</span>{s[0]}</button>)}</div><article className="craft-story" key={step}><span className="craft-number">0{step+1}</span><h3>{steps[step][1]}</h3><p>{steps[step][2]}</p><button className="text-link" onClick={()=>setStep((step+1)%4)}>Next chapter <ArrowRight size={15}/></button></article></div></section>
 <section className="section detail-guides reveal-section"><div><div className="eyebrow">THE DETAILS THAT MATTER</div><h2>Made personal.<br/>Chosen thoughtfully.</h2><p>Useful guidance for a ring you intend to wear often.</p><div className="diameter-tool"><Ruler size={23}/><h3>Know your measurements.</h3><p>Enter a ring’s inner diameter to calculate its inner circumference. This is a measurement aid, not a confirmed ring-size conversion.</p><label>Inner diameter · millimetres<input type="number" min="12" max="30" step="0.1" value={diameter} placeholder="e.g. 18.5" onChange={e=>setDiameter(e.target.value)}/></label><output aria-live="polite">{Number(diameter)>=12&&Number(diameter)<=30?`${(Number(diameter)*Math.PI).toFixed(1)} mm inner circumference`:'Enter a diameter between 12 and 30 mm.'}</output><small>Ask a jeweller to confirm your finger size and the maker’s sizing system.</small></div><details className="ring-size-guide" id="ring-size-chart" ref={sizeGuideRef}><summary>US / UK / EU ring size chart <span>+</span></summary><RingSizeChart/></details></div><div className="care-accordion">{[
 ['What does 925 silver mean?','925 denotes a silver alloy containing 92.5% silver. Our rings are specified in 925 sterling silver, with the material details recorded in your ring specification.'],
 ['How will my engraving be approved?','Choose a design or upload a product-only reference. We work through the lettering and arrangement with you, then use the agreed artwork for making. Sacred names receive careful spelling and artwork review.'],
 ['How should I care for my ring?','Use a soft dry cloth. Keep jewellery away from harsh chemicals and store pieces separately. Cleaning methods depend on the confirmed gemstone and treatment; request stone-specific care instructions.'],
 ['Will my ring look exactly like the render?','Each ring is made individually. Renders show the design; stones may vary in tone, pattern, inclusions and dimensions. Your selected stone and final engraving are agreed before purchase.'],
 ['Can I order from outside Pakistan?','Yes, you can send a design enquiry from around the world. Your quote confirms the accepted destination, shipping charges and delivery-by date before payment.'],
 ['How can I pay for my ring?','Discuss your order on WhatsApp. The team shares the full written quote and manual payment instructions after every detail is agreed. The website has no online payment gateway. No COD or instalments.']
 ].map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
 <section className="account-invite reveal-section"><div><div className="eyebrow">YOUR PRIVATE ATELIER</div><h2>Keep your ideas together.</h2><p>Save favourites, return to your selections and follow your design requests.</p></div><a className="primary" href="/account">Explore your account <ArrowUpRight size={17}/></a></section>
 </>
}
