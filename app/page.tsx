'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronDown, MapPin, Menu, MessageCircle, Phone, Sparkles, X } from 'lucide-react';

const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '601123061297';
const agentName = process.env.NEXT_PUBLIC_AGENT_NAME || 'Sharon Tang';
const waLink = (message: string) => `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

const layouts = [
  { type: 'Type A', area: '807 sq ft', beds: '2+1 bedrooms', baths: '2 bathrooms', note: 'A practical layout for couples and compact households.', image: '/images/brochure-p7.jpg' },
  { type: 'Type B', area: '936 sq ft', beds: '3 bedrooms', baths: '2 bathrooms', note: 'A balanced three-bedroom home for everyday family living.', image: '/images/brochure-p7.jpg' },
  { type: 'Type C', area: '1,206 sq ft', beds: '3+1 bedrooms', baths: '3 bathrooms', note: 'More room to work, host and enjoy your own space.', image: '/images/brochure-p8.jpg' },
  { type: 'Type D1', area: '1,410 sq ft', beds: '4 bedrooms', baths: '3 bathrooms', note: 'A larger family layout with four bedrooms.', image: '/images/brochure-p8.jpg' },
  { type: 'Type D2', area: '1,410 sq ft', beds: '3+1 bedrooms', baths: '3 bathrooms', note: 'Dual-key configuration for added flexibility.', image: '/images/brochure-p8.jpg' },
];

const facilities = [
  ['Leisure Pool', '/images/brochure-p15.jpg'],
  ['Queen’s Lounge', '/images/brochure-p11.jpg'],
  ['Momentum Studio', '/images/brochure-p17.jpg'],
  ['Sky BBQ', '/images/brochure-p18.jpg'],
  ['Kid’s Wonderland', '/images/brochure-p12.jpg'],
  ['Regal Hall', '/images/brochure-p19.jpg'],
];

export default function Home() {
  const [lang, setLang] = useState<'en' | 'zh'>('en');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', interest: 'Not sure yet', language: 'English' });
  const [sent, setSent] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  const t = useMemo(() => lang === 'en' ? {
    nav: ['Overview', 'Layouts', 'Facilities', 'Location'], heroEyebrow: 'BUKIT JALIL · KUALA LUMPUR', heroTitle: 'A home with room to grow.', heroSub: 'Discover a thoughtful collection of residences shaped around space, balance and everyday connection.', heroCta: 'Explore the residences', secondary: 'Request latest availability', stats: [['1,004', 'residences'], ['2', 'residential towers'], ['807–1,410', 'sq ft layouts']], introKicker: 'THE RESIDENCE', introTitle: 'A considered place to call home.', introText: 'The Queenswoodz brings together two residential towers and a range of home configurations, from smart two-bedroom-plus-study layouts to spacious family homes and a dual-key option.', introButton: 'View the layouts', layoutKicker: 'FIND YOUR FIT', layoutTitle: 'Five ways to make space yours.', layoutSub: 'Choose from five configurations. Ask for the latest unit availability, floor plans and indicative pricing.', enquire: 'Enquire about this layout', facilityKicker: 'LIFE BEYOND YOUR DOOR', facilityTitle: 'Spaces to unwind, recharge and connect.', facilitySub: 'The brochure presents shared spaces across the podium and upper levels, including wellness, recreation and social areas.', locationKicker: 'CONNECTED IN BUKIT JALIL', locationTitle: 'City convenience, with green spaces close by.', locationText: 'The brochure highlights walking access to LRT Awan Besar and nearby Novel Park, alongside road connections, schools, medical centres and destination retail.', locationNote: 'Travel times and walking distances vary by route and conditions. Please verify your preferred route before making a decision.', ctaTitle: 'Let’s find the right home for you.', ctaText: 'Tell us what you are looking for. We can share the current availability, layouts and viewing arrangements.', formName: 'Your name', formPhone: 'WhatsApp number', formInterest: 'Preferred layout', formLang: 'Preferred language', submit: 'Send enquiry on WhatsApp', privacy: 'Your details will be used to respond to this property enquiry.', faqTitle: 'A few things you may want to know', faqs: [['What layouts are available?', 'The brochure lists five configurations: Type A (807 sq ft), Type B (936 sq ft), Type C (1,206 sq ft), Type D1 (1,410 sq ft) and Type D2 dual-key (1,410 sq ft). Actual availability should be checked.'], ['Is the development freehold?', 'The sales kit dated 9 June 2025 states the land tenure as leasehold, valid until 4 March 2123. Please refer to the current SPA and official project documents for confirmation.'], ['Where is the project located?', 'The sales kit identifies the site at Jalan Jalil Perkasa 1, Bukit Jalil, Kuala Lumpur.'], ['Can I get current prices and promotions?', 'Yes. Send an enquiry and we can check the latest official price list, available units and applicable campaign terms. The historical sales kit is not a current price or promotion source.'], ['Are the brochure images actual completed facilities?', 'The brochure labels its visuals as artist’s impressions. Final specifications and delivery are subject to the SPA and the developer’s official documentation.']], footerDisclaimer: 'Project information is based on the supplied brochure and sales kit. Visuals are artist’s impressions. Layouts, specifications, availability, prices, promotions, access and other details are subject to change. Please verify against current official documents and the Sale and Purchase Agreement (SPA).', footer: 'Independent property enquiry page', contact: 'Contact', scroll: 'Scroll to discover'
  } : {
    nav: ['项目简介', '户型选择', '设施配套', '地点交通'], heroEyebrow: '吉隆坡 · 武吉加里尔', heroTitle: '为生活，留出更多空间。', heroSub: '探索兼顾空间规划、生活平衡与日常便利的住宅选择。', heroCta: '探索住宅户型', secondary: '查询最新单位供应', stats: [['1,004', '个住宅单位'], ['2', '栋住宅楼'], ['807–1,410', '平方尺户型']], introKicker: '项目简介', introTitle: '为日常生活细心规划的居所。', introText: 'The Queenswoodz 由两栋住宅楼组成，提供多种户型选择，从实用的两房加书房单位，到宽敞家庭户型及双钥匙设计。', introButton: '查看户型', layoutKicker: '选择适合你的空间', layoutTitle: '五种户型，满足不同生活需求。', layoutSub: '项目资料列出五种户型。欢迎查询最新单位供应、平面图及参考价格。', enquire: '查询此户型', facilityKicker: '家门以外的生活空间', facilityTitle: '休闲、充电与交流的共享空间。', facilitySub: '项目手册展示了位于设施楼层及高层的共享空间，包括休闲、康体及社交设施。', locationKicker: '武吉加里尔生活圈', locationTitle: '城市便利，与绿意空间相伴。', locationText: '项目手册介绍了步行可达的 Awan Besar 轻快铁站及附近 Novel Park，并提及周边道路、学校、医疗中心及购物地点。', locationNote: '实际步行距离及交通时间会因路线与路况而有所不同，建议出发前自行确认。', ctaTitle: '一起寻找适合你的家。', ctaText: '告诉我们你的需求，我们可以协助提供最新单位供应、户型资料及预约看房安排。', formName: '姓名', formPhone: 'WhatsApp 电话号码', formInterest: '感兴趣的户型', formLang: '首选语言', submit: '通过 WhatsApp 发送咨询', privacy: '你的资料仅用于回复此次房产咨询。', faqTitle: '你可能想了解的事项', faqs: [['有哪些户型？', '项目手册列出五种户型：Type A（807平方尺）、Type B（936平方尺）、Type C（1,206平方尺）、Type D1（1,410平方尺）及 Type D2 双钥匙（1,410平方尺）。实际供应情况需另行查询。'], ['项目是永久地契吗？', '日期为2025年6月9日的销售资料注明地契为租赁地契，有效期至2123年3月4日。请以最新正式文件及买卖合约为准。'], ['项目地点在哪里？', '销售资料注明项目地点为吉隆坡武吉加里尔 Jalan Jalil Perkasa 1。'], ['可以查询最新价格和优惠吗？', '可以。欢迎发送咨询，以便查询最新官方价单、可选单位及适用优惠条款。旧版销售资料不能代表目前价格或促销。'], ['手册中的设施照片是实景吗？', '项目手册注明相关视觉图为示意图。最终规格及交付内容须以买卖合约及发展商正式文件为准。']], footerDisclaimer: '项目信息根据所提供的项目手册及销售资料整理。图片为示意图。户型、规格、单位供应、价格、优惠、交通及其他资料可能更改，请以最新官方文件及买卖合约（SPA）为准。', footer: '独立房产咨询页面', contact: '联络我们', scroll: '向下探索'
  }, [lang]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I would like to enquire about The Queenswoodz @ Bukit Jalil.\nName: ${form.name}\nContact: ${form.phone}\nPreferred layout: ${form.interest}\nPreferred language: ${form.language}\nPlease share the latest availability and details.

Agent: Sharon Tang
REN 79654 · IQI Realty Sdn Bhd · E(1)1584
Phone: +60 11-2306 1297`;
    setSent(true);
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
  };

  return <main>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="The Queenswoodz home"><span className="brand-mark">Q</span><span><b>THE QUEENSWOODZ</b><small>BUKIT JALIL · KUALA LUMPUR</small></span></a>
      <nav className={mobileOpen ? 'nav open' : 'nav'}>{t.nav.map((n, i) => <a key={n} href={['#overview','#layouts','#facilities','#location'][i]} onClick={() => setMobileOpen(false)}>{n}</a>)}</nav>
      <div className="nav-actions"><button className="lang" onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}>{lang === 'en' ? '中' : 'EN'}</button><a className="nav-cta" href="#contact">{t.contact} <ArrowRight size={15}/></a></div>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <div className="hero-image" />
      <div className="hero-overlay" />
      <div className="hero-content"><div className="eyebrow light"><span />{t.heroEyebrow}</div><h1>{t.heroTitle}</h1><p>{t.heroSub}</p><div className="hero-buttons"><a className="button button-gold" href="#layouts">{t.heroCta} <ArrowRight size={16}/></a><a className="text-link light-link" href="#contact">{t.secondary}</a></div></div>
      <div className="hero-bottom"><span>{t.scroll}</span><ArrowDown size={16}/><span className="hero-caption">ARTIST’S IMPRESSION</span></div>
    </section>

    <section className="stats-wrap"><div className="stats">{t.stats.map(([v,l])=><div className="stat" key={l}><strong>{v}</strong><span>{l}</span></div>)}</div></section>

    <section className="intro section" id="overview"><div className="intro-image"><img src="/images/brochure-p5.jpg" alt="The Queenswoodz architectural concept illustration"/><span>ARTIST’S IMPRESSION</span></div><div className="intro-copy"><div className="eyebrow">{t.introKicker}</div><h2>{t.introTitle}</h2><p>{t.introText}</p><a className="button button-dark" href="#layouts">{t.introButton} <ArrowRight size={16}/></a><div className="intro-ornament">Q</div></div></section>

    <section className="layouts section" id="layouts"><div className="section-heading"><div><div className="eyebrow">{t.layoutKicker}</div><h2>{t.layoutTitle}</h2></div><p>{t.layoutSub}</p></div><div className="layout-grid">{layouts.map((l,i)=><article className="layout-card" key={l.type}><div className="layout-img"><img src={l.image} alt={`${l.type} floor plan reference`} /><span>{l.type}</span></div><div className="layout-body"><div className="layout-area">{l.area}</div><h3>{l.beds}</h3><p>{l.baths} · {l.note}</p><a href="#contact" onClick={() => setForm(f=>({...f,interest:l.type}))}>{t.enquire} <ArrowRight size={14}/></a></div></article>)}</div></section>

    <section className="facilities section" id="facilities"><div className="section-heading light-heading"><div><div className="eyebrow light"><span />{t.facilityKicker}</div><h2>{t.facilityTitle}</h2></div><p>{t.facilitySub}</p></div><div className="facility-grid">{facilities.map(([name,img],i)=><div className={`facility facility-${i+1}`} key={name}><img src={img} alt={`${name} artist impression`} /><div className="facility-label"><span>0{i+1}</span><b>{name}</b></div></div>)}</div><p className="image-note">ARTIST’S IMPRESSIONS</p></section>

    <section className="location section" id="location"><div className="location-copy"><div className="eyebrow">{t.locationKicker}</div><h2>{t.locationTitle}</h2><p>{t.locationText}</p><div className="location-point"><MapPin size={18}/><div><b>Jalan Jalil Perkasa 1</b><span>Bukit Jalil, Kuala Lumpur</span></div></div><p className="small-note">{t.locationNote}</p><a className="text-link dark-link" href="https://www.google.com/maps/search/?api=1&query=Jalan+Jalil+Perkasa+1+Bukit+Jalil+Kuala+Lumpur" target="_blank" rel="noreferrer">Open location in Google Maps <ArrowRight size={15}/></a></div><div className="location-visual"><img src="/images/saleskit-p12.jpg" alt="The Queenswoodz site plan and accessibility map from the project sales kit"/><span>PROJECT LOCATION PLAN · REFER TO CURRENT OFFICIAL ACCESS INFORMATION</span></div></section>

    <section className="contact section" id="contact"><div className="contact-copy"><div className="eyebrow light"><span />PERSONALISED PROPERTY ENQUIRY</div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p><div className="contact-person"><div className="person-icon">{agentName.charAt(0)}</div><div><b>{agentName}</b><span>Registered Real Estate Negotiator</span><span>REN 79654 · IQI Realty Sdn Bhd · E(1)1584</span><a href="tel:+601123061297">+60 11-2306 1297</a></div></div><div className="contact-direct"><MessageCircle size={17}/><span>WhatsApp enquiry · Current availability · Viewing appointment</span></div></div><form className="enquiry-form" onSubmit={submit}><div className="form-title">{lang === 'en' ? 'Request project details' : '索取项目资料'}</div><label>{t.formName}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder={lang==='en'?'Enter your name':'请输入姓名'}/></label><label>{t.formPhone}<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="e.g. +60 12 345 6789"/></label><label>{t.formInterest}<select value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})}><option>Not sure yet</option>{layouts.map(l=><option key={l.type}>{l.type}</option>)}</select></label><label>{t.formLang}<select value={form.language} onChange={e=>setForm({...form,language:e.target.value})}><option>English</option><option>中文</option><option>Bahasa Malaysia</option></select></label><button className="button button-gold form-submit" type="submit">{t.submit} <ArrowRight size={16}/></button><small>{t.privacy}</small>{sent && <div className="success"><Check size={16}/> Opening WhatsApp with your enquiry details.</div>}</form></section>

    <section className="faq section"><div className="eyebrow">HELPFUL INFORMATION</div><h2>{t.faqTitle}</h2><div className="faq-list">{t.faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setFaq(faq===i?null:i)}><span>{q}</span><ChevronDown className={faq===i?'rotated':''}/></button>{faq===i&&<p>{a}</p>}</div>)}</div></section>

    <footer className="footer"><div className="footer-brand"><span className="brand-mark">Q</span><div><b>THE QUEENSWOODZ</b><small>BUKIT JALIL · KUALA LUMPUR</small></div></div><p>{t.footerDisclaimer}</p><div className="footer-bottom"><span>© {new Date().getFullYear()} · {t.footer}</span><a href="#top">Back to top ↑</a></div></footer>
    <a className="floating-wa" href={waLink('Hi, I would like to enquire about The Queenswoodz @ Bukit Jalil. Please share the latest availability and details.')} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"><MessageCircle size={21}/><span>WhatsApp</span></a>
  </main>;
}
