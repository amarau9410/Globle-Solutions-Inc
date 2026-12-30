'use strict';
const q=(s,el=document)=>el.querySelector(s);
const qa=(s,el=document)=>[...el.querySelectorAll(s)];
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const setText=(id,value)=>{const el=q('#'+id);if(el)el.textContent=value};
const setHTML=(id,value)=>{const el=q('#'+id);if(el)el.innerHTML=value};
const nav=q('#nav'),menu=q('.menu-toggle');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
qa('#nav a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

const dialog=q('#detail-dialog'),dialogContent=q('#dialog-content');let returnFocus=null;
function openDialog(html){returnFocus=document.activeElement;dialogContent.innerHTML=html;dialog.showModal();q('.close',dialog).focus()}
function closeDialog(){dialog.close()}
q('.close',dialog).addEventListener('click',closeDialog);
dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});
dialog.addEventListener('close',()=>{if(returnFocus instanceof HTMLElement&&document.contains(returnFocus))returnFocus.focus()});

let country='usa',region=REGION_CONFIG.usa,amount=region.defaultAmount,frequency='one-off',currentFilter='all';
const paymentLinks={
 usa:{'one-off':'https://buy.stripe.com/3cI3cxfNa74U7QS87J3ZK00',monthly:{10:'https://buy.stripe.com/4gMaEZ1WkgFuefgbjV3ZK03',25:'https://buy.stripe.com/cNi6oJdF2ah66MObjV3ZK04',50:'https://buy.stripe.com/00w9AVdF2cpegno73F3ZK05',100:'https://buy.stripe.com/14A28tcAY4WM8UWgEf3ZK06'}},
 uk:{'one-off':'https://buy.stripe.com/9B6dRb9oM9d2dbc2Np3ZK01',monthly:{10:'https://buy.stripe.com/eVq14p9oM2OE4EG73F3ZK07',25:'https://buy.stripe.com/aFa7sN7gE1KAb3487J3ZK08',50:'https://buy.stripe.com/8x228tgRecpe7QSew73ZK09',100:'https://buy.stripe.com/4gMbJ3cAY3SIfjk9bN3ZK0a'}},
 nigeria:{'one-off':'https://buy.stripe.com/14A14p7gEexmfjk1Jl3ZK02',monthly:{2500:'https://buy.stripe.com/14A3cxdF260Q6MO2Np3ZK0b',5000:'https://buy.stripe.com/cNi3cx58wdti3ACafR3ZK0c',10000:'https://buy.stripe.com/dRm28t8kIbla1suafR3ZK0d',25000:'https://buy.stripe.com/8x23cx9oMgFuefgew73ZK0e'}}
};
const custom=q('#custom-amount'),fund=q('#fund'),gift=q('#gift-aid-value'),pledge=q('#pledge-button');
const money=(n,r=region)=>new Intl.NumberFormat(r.locale,{style:'currency',currency:r.currency,minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:Number.isInteger(n)?0:2}).format(n);
function setImage(id,photo){const element=q('#'+id);element.src='assets/'+photo[0];element.alt=photo[1]}

function renderProgrammes(){
 const e=escapeHtml, caption=country==='usa'?'US programme priority':country==='uk'?'Proposed UK programme':'Proposed Nigeria programme';
 q('#regional-programme-grid').innerHTML=region.programs.map((p,i)=>`<article class="programme-card" data-group="${p.kind}"><div class="card-image"><img src="assets/${e(p.photo[0])}" alt="${e(p.photo[1])}" width="1536" height="1024" loading="lazy"><span>${e(caption)}</span></div><div class="card-content"><h3>${e(p.title)}</h3><p>${e(p.description)}</p><button class="text-link detail" data-programme-index="${i}">Explore programme</button></div></article>`).join('')+`<article class="programme-card join-card" data-group="both"><div class="card-content"><h3>Help us make it happen.</h3><p>Share your time, expertise or resources to help turn ambition into action in ${e(region.label==='United States'?'the United States':region.label)}.</p><a class="button gold" href="#involved">Get involved</a></div></article>`;
 applyFilter('all');
 qa('.detail').forEach(btn=>btn.addEventListener('click',()=>openProgramme(Number(btn.dataset.programmeIndex))));
}
function applyFilter(filter){
 currentFilter=filter;
 qa('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.filter===filter);b.setAttribute('aria-pressed',String(b.dataset.filter===filter))});
 qa('#regional-programme-grid .programme-card').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.group!==filter&&card.dataset.group!=='both'});
}
qa('.filter').forEach(btn=>btn.addEventListener('click',()=>applyFilter(btn.dataset.filter)));
function openProgramme(i){
 const p=region.programs[i];if(!p)return;const e=escapeHtml;
 openDialog(`<p class="dialog-eyebrow">${e(region.label)} · Programme priority</p><h2 id="dialog-title">${e(p.title)}</h2><p>${e(p.description)}</p><h3>Planned support</h3><ul>${p.items.map(item=>'<li>'+e(item)+'</li>').join('')}</ul><div class="dialog-summary"><h3>Intended outcome</h3><p>${e(p.outcome)}</p></div><p>Service eligibility, capacity, registrations, funding and partner arrangements must be confirmed before delivery. No current availability can be inferred from this preview.</p><button class="button primary" data-to-contact>Prepare a programme enquiry</button>`);
 q('[data-to-contact]',dialog).addEventListener('click',()=>{closeDialog();goToContact('Supporting a programme','I would like to learn more about '+p.title+'.\n')});
}
function renderOperations(){
 const e=escapeHtml;
 setHTML('operations-title',region.operationsTitle);setText('operations-intro',region.operationsIntro);
 setHTML('operations-targets',region.targets.map(([v,l])=>`<div class="target-card"><strong>${e(v)}</strong><p>${e(l)}</p></div>`).join(''));
 setHTML('operations-grid',region.operations.map(o=>`<details class="operation-card"><summary><span><strong>${e(o.title)}</strong><small>${e(o.summary)}</small></span><span class="operation-plus" aria-hidden="true">+</span></summary><div class="operation-body"><ul>${o.items.map(item=>'<li>'+e(item)+'</li>').join('')}</ul></div></details>`).join(''));
 if(country==='usa'){
 q('#operations-grid').insertAdjacentHTML('afterend','<div id="regional-leadership" class="leadership"><div><p class="eyebrow"><span class="line"></span> US executive leadership</p><h3>Leadership &amp; stewardship</h3><p>Named in the supplied December 2026 housing proposal. Roles should be confirmed before a public launch.</p></div><div class="leadership-grid"><article><strong>Mark Stephen Smith Jr.</strong><span>Founder, Executive Director &amp; CEO</span></article><article><strong>Mark Stephen Smith Sr.</strong><span>Chief Financial Officer</span></article><article><strong>Olivia Elaine Smith</strong><span>Chief Operating Officer</span></article><article><strong>Erica Udoye Smith</strong><span>Vice President</span></article></div></div>');
 }
 setText('operations-note',region.operationsNote);
}
function renderMetrics(){
 const e=escapeHtml;
 setHTML('regional-impact-grid',region.metrics.map(m=>`<article class="impact-card"><span class="metric-label">${e(m[0])}</span><h3>${e(m[1])}</h3><p>${e(m[2])}</p></article>`).join(''));
}
function renderContact(){
 const e=escapeHtml;
 setText('regional-contact-copy',region.contact);setText('regional-contact-detail',region.contactDetail);
 let cards=region.contactCards.map(([label,value])=>`<div><small>${e(label)}</small><strong>${e(value)}</strong></div>`).join('');
 if(country==='usa'){
 cards+='<div class="corporate-identifiers"><small>Corporate identifiers (organisation-supplied, not independently verified)</small><strong>EIN 99-4102732 · CA SOS #6307722</strong><a class="text-link" href="https://www.irs.gov/charities-non-profits/search-for-tax-exempt-organizations" target="_blank" rel="noopener">Verify US tax-exempt status</a></div><div><small>Supplied community story</small><a class="text-link" href="https://m.facebook.com/story.php?story_fbid=pfbid0234V6VTjLJfxU2ZsGzF6MYxQCdTJ9xPkqoLSzvPzw65UN69ifX4iTSyen2bQLKamSl&amp;id=61587284724957&amp;sfnsn=wa&amp;mibextid=6aamW6" target="_blank" rel="noopener">View Facebook story (login may be required)</a></div>';
 }
 setHTML('regional-contact-details',cards);
}
function renderDonation(){
 frequency='one-off';amount=region.defaultAmount;custom.value='';custom.max=region.maxAmount;
 setText('regional-currency-caption',region.label+' · '+region.currency);
 setText('regional-amount-label','Other amount ('+region.symbol+')');
 setText('regional-funding-notice',region.funding);
 setHTML('regional-amounts',region.amounts.map(v=>`<button class="amount ${v===amount?'active':''}" data-amount="${v}" aria-pressed="${v===amount}">${money(v)}</button>`).join(''));
 fund.innerHTML='<option>Where the need is greatest</option>'+region.programs.map(p=>'<option>'+escapeHtml(p.title)+'</option>').join('');
 q('#gift-aid-block').hidden=country!=='uk';q('#gift-aid-link').hidden=country!=='uk';
 const tax=q('#regional-tax-notice');tax.hidden=country==='uk';
 if(country!=='uk'){const [label,url]=region.taxLink;tax.innerHTML='<p>'+escapeHtml(region.taxNotice)+'</p><a class="subtle-link" href="'+escapeHtml(url)+'" target="_blank" rel="noopener">'+escapeHtml(label)+'</a>'}
 else tax.innerHTML='';
 qa('.frequency-button').forEach(b=>{b.classList.toggle('active',b.dataset.frequency===frequency);b.setAttribute('aria-pressed',String(b.dataset.frequency===frequency))});
 qa('.amount').forEach(btn=>btn.addEventListener('click',()=>{amount=Number(btn.dataset.amount);custom.value='';refreshAmountButtons();updatePledge()}));
 updatePledge();
}
function refreshAmountButtons(){qa('.amount').forEach(b=>{const active=Number(b.dataset.amount)===amount&&custom.value==='';b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})}
function updatePledge(){
 const valid=Number.isFinite(amount)&&amount>=1&&amount<=region.maxAmount;
 pledge.disabled=!valid;pledge.setAttribute('aria-disabled',String(!valid));
 gift.textContent=valid?'+'+money(amount*.25):'—';
 pledge.textContent=valid?'Review '+money(amount)+(frequency==='monthly'?' monthly':'')+' donation':'Enter a valid amount';
}
qa('.frequency-button').forEach(btn=>btn.addEventListener('click',()=>{frequency=btn.dataset.frequency;qa('.frequency-button').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});updatePledge()}));
custom.addEventListener('input',()=>{amount=custom.value===''?region.defaultAmount:Number(custom.value);refreshAmountButtons();updatePledge()});
pledge.addEventListener('click',()=>{
 if(pledge.disabled)return;const cause=fund.options[fund.selectedIndex].textContent;
 const estimate=country==='uk'?'<p>Potential Gift Aid if eligible and available: '+money(amount*.25)+'</p>':'';
 const taxInfo=country==='uk'?'No Gift Aid declaration is being made.':'No tax deduction or other tax relief is represented.';
 const paymentLink=frequency==='one-off'?paymentLinks[country]['one-off']:paymentLinks[country].monthly[amount];
 const checkout=paymentLink?'<p><strong>Live Stripe checkout:</strong> Completing checkout makes a real payment to G.L.O.B.L.E. Solutions Inc. '+(frequency==='one-off'?'Enter your amount and select '+escapeHtml(region.currency)+' in Stripe; the amount and preferred cause above are not transferred.':'Your preferred cause is not transferred. This is a recurring monthly payment; confirm the amount and currency in Stripe. Manage or cancel it using the <a href="https://billing.stripe.com/p/login/3cI3cxfNa74U7QS87J3ZK00" target="_blank" rel="noopener noreferrer">Stripe customer portal</a>.')+'</p><p><a class="button outline" href="'+escapeHtml(paymentLink)+'" target="_blank" rel="noopener noreferrer">Continue to live Stripe checkout</a></p>':'<p>Live Stripe checkout is not available for this custom monthly amount. Choose a preset amount.</p>';
 openDialog('<p class="dialog-eyebrow">'+escapeHtml(region.label)+' · Review your donation</p><h2 id="dialog-title">Review your donation</h2><div class="dialog-summary"><strong>'+money(amount)+(frequency==='monthly'?' per month':' one-off')+'</strong><p>Country: '+escapeHtml(region.label)+' · '+region.currency+'</p><p>Preferred cause: '+escapeHtml(cause)+'</p>'+estimate+'</div><p>This review does not take or authorise a payment. '+taxInfo+'</p>'+checkout+'<div class="dialog-actions"><button class="button primary" id="save-support">Download donation summary</button><button class="button outline" id="return-support">Close review</button></div>');
 q('#return-support').onclick=closeDialog;
 q('#save-support').onclick=()=>download('globle-'+country+'-donation-summary.txt','G.L.O.B.L.E. Solutions — donation summary\n\nCountry: '+region.label+'\nAmount: '+money(amount)+' ('+frequency+')\nPreferred cause: '+cause+(country==='uk'?'\nPotential Gift Aid if eligible: '+money(amount*.25):'')+'\n\nThis summary is not a receipt and does not confirm a payment. Donations are made by completing live Stripe checkout. '+(frequency==='one-off'?'Enter your amount and select '+region.currency+' in Stripe; the amount and preferred cause are not transferred.':'Monthly donations recur; only preset amounts have a checkout, and the preferred cause is not transferred. Confirm the amount and currency in Stripe.')+' '+taxInfo);
});
function goToContact(topic,message=''){q('#contact-topic').value=topic;if(message)q('#contact-message').value=message;location.hash='contact';q('#contact-topic').focus({preventScroll:true})}
qa('.enquiry').forEach(b=>b.addEventListener('click',()=>goToContact(b.dataset.enquiry)));
function download(filename,body){const blob=new Blob([body],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
q('#contact-form').addEventListener('submit',e=>{e.preventDefault();const topic=q('#contact-topic').value,msg=q('#contact-message').value.trim();if(!msg){q('#contact-message').focus();return}download('globle-'+country+'-enquiry.txt','G.L.O.B.L.E. Solutions — enquiry draft\n\nCountry: '+region.label+'\nTopic: '+topic+'\n\n'+msg+'\n\nThis draft has not been sent.');q('#contact-status').textContent='Your '+region.label+' draft has been downloaded. Nothing has been submitted.'});

q('#governance-button').addEventListener('click',()=>openDialog('<p class="dialog-eyebrow">'+escapeHtml(region.label)+' · Our commitment</p><h2 id="dialog-title">Responsible governance</h2><p>'+escapeHtml(region.govIntro)+'</p><ul><li>Country-appropriate oversight, safeguarding and public benefit.</li><li>Separate fund designation, documented grants and responsible cross-border project funding.</li><li>Ethical communication, responsible procurement and appropriate protection of personal information.</li><li>Honest reporting of measured results and local legal compliance.</li></ul><p>Official registrations, policies and financial reports will be published when verified and approved. The website content is a review draft, not a statement of accreditation or operating capacity.</p>'));
qa('[data-policy]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.policy==='privacy')openDialog('<h2 id="dialog-title">Privacy notice — draft</h2><p>This notice is subject to legal review.</p><p>Your selected country may be stored locally in your browser. Enquiry drafts and support summaries are downloaded to your device and are not submitted through this site.</p><p>If you open a Stripe checkout, Stripe collects the payment and contact information you provide. G.L.O.B.L.E. Solutions Inc. may receive payment and contact information from Stripe. The amount and preferred cause selected on this site are not sent to Stripe for one-off donations; the preferred cause is not sent for monthly donations.</p><p>The organisation retains donation and contact records for five years.</p><p>GitHub Pages hosts this site, and external services have their own privacy arrangements. See the <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">Stripe privacy policy</a> and <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub privacy statement</a>.</p><p>For privacy or donation questions, contact <a href="mailto:globalsolutionsinc@gmail.com">globalsolutionsinc@gmail.com</a>. Where applicable, you may request access, correction, deletion, restriction or portability of your information, or object to its processing. Some requests may be limited by legal recordkeeping requirements. You may also complain to the relevant privacy regulator.</p><p>Do not include sensitive personal or safeguarding information in enquiry drafts.</p>');else openDialog('<h2 id="dialog-title">Accessibility</h2><p>We aim to make the website accessible and easy to use through keyboard navigation, visible focus states, descriptive image text, mobile-responsive layouts and reduced-motion support.</p><p>Formal accessibility testing and a feedback contact remain to be completed before public launch.</p>')}));

// Supplied company artwork viewer: all seven original files remain unmodified.
const artworkDialog=q('#artwork-dialog'),artworkFull=q('#artwork-full'),artworkTitle=q('#artwork-title'),artworkNote=q('#artwork-note'),artworkOriginal=q('#artwork-original');
let artworkTrigger=null;
qa('.material-image').forEach(btn=>btn.addEventListener('click',()=>{
 const thumbnail=q('img',btn);artworkTrigger=btn;artworkTitle.textContent=btn.dataset.artTitle;artworkNote.textContent=btn.dataset.artNote;artworkFull.src=thumbnail.getAttribute('src');artworkFull.alt=thumbnail.alt;artworkOriginal.href=thumbnail.getAttribute('src');artworkDialog.showModal();q('.artwork-close',artworkDialog).focus()
}));
q('.artwork-close',artworkDialog).addEventListener('click',()=>artworkDialog.close());
artworkDialog.addEventListener('click',e=>{if(e.target===artworkDialog)artworkDialog.close()});
artworkDialog.addEventListener('close',()=>{if(artworkTrigger)artworkTrigger.focus()});

function selectCountry(next,{persist=true,home=false}={}){
 if(!REGION_CONFIG[next])return;
 country=next;region=REGION_CONFIG[country];
 document.documentElement.lang=region.locale;document.body.dataset.country=country;
 document.title='G.L.O.B.L.E. Solutions | '+region.label;
 qa('.current-country-badge').forEach(b=>b.textContent=region.short);
 qa('button[data-country]').forEach(b=>{const active=b.dataset.country===country;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 setText('regional-status',region.status);setHTML('regional-headline',region.headline);setText('regional-intro',region.intro);
 setImage('regional-hero',region.hero);setImage('regional-about-image',region.aboutImage);setText('regional-about-caption',region.aboutCaption);setText('regional-about-focus',region.aboutFocus);
 setHTML('regional-about-headline',region.aboutHeadline);setText('regional-about-lead',region.aboutLead);setText('regional-about-copy',region.aboutCopy);setText('regional-about-extra',region.aboutExtra);
 setText('regional-programmes-intro',region.programsIntro);renderProgrammes();
 ['housing-solutions','housing-about-link','housing-footer-link'].forEach(id=>q('#'+id).hidden=country!=='usa');
 q('#regional-leadership')?.remove();renderOperations();renderMetrics();renderDonation();
 setText('regional-partners-intro',region.partners);
 setText('regional-help-copy',region.help);setText('regional-help-title',region.helpTitle);setText('regional-help-extra',region.helpExtra);q('#regional-help-link').textContent=region.helpLink[0];q('#regional-help-link').href=region.helpLink[1];
 renderContact();setText('regional-footer-note',region.footer);q('#contact-status').textContent='';
 if(persist){try{localStorage.setItem('globle-country',country)}catch{};const url=new URL(location.href);url.searchParams.set('country',country);history.replaceState(null,'',url)}
 if(home){history.replaceState(null,'',location.pathname+location.search+'#home');window.scrollTo({top:0,behavior:'smooth'})}
}

const sedonaModels=[
 ['120SN11351A','11′9″ × 33′4″','U-shaped','Side'],
 ['120SN11351B','12′1″ × 32′11″','Carousel','Side'],
 ['120SN11351C','11′2″ × 34′3″','Horseshoe front','Side'],
 ['120SN11351D','11′2″ × 34′1″','Galley','Side'],
 ['120SN11351E','11′2″ × 34′3″','Alley galley','Side'],
 ['120SN11351G','11′2″ × 33′9″','U-shaped','Side'],
 ['120SN11351H','11′9″ × 33′7″','Galley','Side'],
 ['120SN11351J','11′2″ × 33′7″','Alley galley','Side'],
 ['120SN11351K','12′1″ × 33′','Carousel','Front with porch']
];
const modelSelect=q('#housing-model-select');
modelSelect.innerHTML=sedonaModels.map((m,i)=>'<option value="'+i+'">'+escapeHtml(m[0])+'</option>').join('');
setHTML('housing-model-rows',sedonaModels.map(m=>'<tr>'+m.map(v=>'<td>'+escapeHtml(v)+'</td>').join('')+'</tr>').join(''));
function changeModel(){const m=sedonaModels[Number(modelSelect.value)];if(!m)return;setText('model-dimensions',m[1]);setText('model-kitchen',m[2]);setText('model-entry',m[3]);}
modelSelect.addEventListener('change',changeModel);changeModel();

let initial=new URL(location.href).searchParams.get('country');
if(!REGION_CONFIG[initial]){try{initial=localStorage.getItem('globle-country')}catch{}}
if(!REGION_CONFIG[initial])initial='usa';
qa('button[data-country]').forEach(btn=>btn.addEventListener('click',()=>selectCountry(btn.dataset.country,{home:true})));
selectCountry(initial);
