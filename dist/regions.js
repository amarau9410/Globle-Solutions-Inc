'use strict';

const img = {
  housing:['housing.webp','Illustrative housing-support meeting'],
  care:['hero.webp','Illustrative community food and essentials support'],
  education:['education.webp','Illustrative schoolchildren learning in Nigeria'],
  digital:['digital.webp','Illustrative practical computer training session'],
  work:['work.webp','Illustrative employment coaching meeting'],
  cleanup:['company-vehicle.jpeg','Supplied branded vehicle concept, not evidence of a fleet']
};
const program = (title,kind,photo,description,items,outcome) => ({title,kind,photo,description,items,outcome});
const operation = (title,summary,items) => ({title,summary,items});
const REGION_CONFIG = {
  usa:{
    label:'United States', short:'USA', flag:'🇺🇸', locale:'en-US', currency:'USD', symbol:'$', amounts:[10,25,50,100], defaultAmount:25, maxAmount:100000,
    status:'US parent organisation · Southern California',
    headline:'From crisis to<br> <em>lasting stability.</em>',
    intro:'Our vision is a community where people experiencing homelessness can move from immediate relief into lasting housing, wellness, employment and independence.',
    hero:img.housing, aboutImage:img.care, aboutCaption:'Southern California', aboutFocus:'A continuum of care',
    aboutHeadline:'One connected pathway.<br> <em>Lasting independence.</em>',
    aboutLead:'G.L.O.B.L.E. Solutions Inc. is founded in California under the leadership of Mark Stephen Smith Jr., Founder, Executive Director and CEO.',
    aboutCopy:'The parent organisation’s stated mission is to help individuals and families rebuild, restore and thrive through housing stabilisation, accessible wellness support, workforce development, nutritional infrastructure and dignity distribution. Its regional priorities focus on the Inland Empire, Riverside County and Southern California.',
    aboutExtra:'Our housing proposal explores collaboration with local housing authorities, landlords and community agencies, including the possibility of aligning vouchers with move-in support. Proposed partnerships and service capacity must be confirmed before referrals are accepted.',
    programsIntro:'The US continuum of care connects housing, health, workforce development, regional food security and environmental stewardship.',
    programs:[
      program('Housing & Stabilization (HAID)','relief',img.housing,'Bridge housing, housing navigation and ongoing stabilisation support.', ['Structured intake and case management; individualised housing transition plans','Explore housing authority and landlord relationships for permanent supportive housing','Proposed voucher-offset assistance with deposits and move-in barriers','Rapid re-housing and retention check-ins, subject to available resources'],'Durable accommodation and reduced barriers to independent living.'),
      program('Wellness & recovery linkages','relief',img.care,'Trauma-informed care connections, peer support and specialist wellness referrals.', ['Explore appropriately qualified clinical and peer-support partners','Link individuals to behavioural health and recovery services when appropriate','Integrate support planning with housing and employability referrals'],'Appropriate connections to qualified care and support; no medical treatment promised by this site.'),
      program('Workforce & vocational training','opportunity',img.work,'Trade skills, environmental vocations, digital literacy and employer pathways.', ['Practical training in construction, environmental sanitation and office administration','Basic digital literacy and technical learning','CV/résumé coaching, interview preparation and financial literacy','Seek employer placement agreements and follow up with graduates'],'Work readiness, practical skills and sustainable job opportunities.'),
      program('Nutrition & dignity distribution','relief',img.care,'Planned central kitchen, mobile food pantry and Dignity Closet services.', ['Balanced meals and coordinated food distribution subject to food safety approvals','Mobile pantry planning in underserved Riverside County areas','Seek bulk supplies through food banks and eligible corporate donors','Clothing, footwear, hygiene kits and interview attire'],'Consistent access to essential nutrition and dignified support.'),
      program('Global Cleanup Division (GCD)','opportunity',img.cleanup,'Responsible municipal environmental restoration and vocational opportunities.', ['Explore municipal sanitation and environmental remediation contracts','Only appropriately trained, insured and authorised teams carry out contracted work','Work subject to site clearance, safety protocols, applicable permits and waste disposal requirements','Maintain documented waste, safety and completion reporting'],'Safer environments, responsible stewardship and supported employment pathways.'),
      program('Digital Skills Academy','opportunity',img.digital,'Practical IT training and digital access to support employment.', ['Computer basics, office tools and IT troubleshooting','Cloud foundations, cybersecurity awareness and CRM skills','Mentoring, project work and job-search support'],'Improved digital inclusion and demonstrable work-ready skills.')
    ],
    operationsTitle:'Five departments.<br> <em>One accountable mission.</em>',
    operationsIntro:'Executive Directive · 9 November 2026. The stated CEO mandates below are internal planning standards for the US parent organisation, not an assertion of current facilities, staffing, approvals or achieved performance.',
    targets:[['90%','Minimum bridge housing occupancy target'],['1:15','Maximum case manager caseload ratio'],['60 days','Target maximum bridge-to-permanent transition window'],['30 / 60 / 90 / 365','Post-placement follow-up days']],
    operations:[
      operation('Housing & Stabilization · HAID','Street-to-home transition through structured bridge housing and intensive case management.',['Target at least 90% occupancy of available transitional shelter units, with safeguarding and intake triage.','Target no more than 15 clients per case manager and weekly individualised navigation reporting.','Aim for a maximum 60-day transition window, dependent on suitable housing availability.','Plan rental and utility stabilisation assistance and 30-, 60-, 90- and 365-day retention reviews.']),
      operation('Global Cleanup Division · GCD','Municipal restoration and environmental sanitation with a safety-first approach.',['Only enter authorised and assessed sites following appropriate agency coordination.','Maintain applicable occupational and hazardous waste safety standards and documented chain of custody.','Inspect equipment, protective clothing and decontamination supplies before fieldwork.','Report site completion, waste volumes and hazardous containment to contracting partners.']),
      operation('Workforce Development & Vocational Training','Restore economic independence through education, employer partnerships and practical coaching.',['Develop vocational modules in trades, sanitation technology, office administration and basic digital literacy.','Seek formal employer partnerships and direct placement opportunities; jobs are not guaranteed.','Plan weekly workshops covering résumés, interviews, financial literacy and workplace communication.','Follow up with employed graduates at 30, 60, 90 and 180 days.']),
      operation('Nutritional Support & Dignity Distribution','Address food insecurity and essential physical needs through coordinated distribution.',['Plan balanced meal production subject to required kitchen licences and sanitation standards.','Coordinate proposed pantry routes throughout underserved Riverside County corridors.','Pursue bulk procurement partnerships with retailers and regional food banks; no named supplier partnership is confirmed.','Operate a planned dignity-centred clothing, interview attire and hygiene supply process.']),
      operation('Administration, Security & Compliance','Corporate stewardship, workforce safety and regulatory accountability.',['Implement paired field work and risk-assessed safety procedures.','Maintain appropriate facility and vehicle protection and emergency readiness.','Audit protective equipment, arrange occupational health support and trauma-informed employee assistance in line with professional advice and local requirements.','Maintain board-authorised allocations, applicable annual filings and accurate donor acknowledgement procedures.'])
    ],
    operationsNote:'All figures above are targets from the executive directive rather than measured outcomes. Delivery requires resources, qualified staff, appropriate contracts, safety approvals and regulatory compliance.',
    metrics:[['Housing','Stable placements','Measure housing transitions, time to placement and retention at scheduled milestones.'],['Workforce','Employment retention','Track course completion, placement, and 30-, 60-, 90- and 180-day follow-up.'],['Community','Food & essentials','Track reach, meals and essentials, safety compliance and completed outreach.']],
    funding:'Donations are processed by Stripe for G.L.O.B.L.E. Solutions Inc. Enter one-off amounts in Stripe; the preferred cause is not transferred.',
    taxNotice:'US tax-exempt status is stated in supplied organisation materials but has not been independently confirmed here. Verify eligibility via the IRS before relying on tax deductibility.',
    taxLink:['IRS tax-exempt organisation search','https://www.irs.gov/charities-non-profits/search-for-tax-exempt-organizations'],
    help:'This website does not accept emergency housing referrals. If you are experiencing homelessness, HUD’s Find Shelter tool can help you locate shelters, food pantries, clinics and clothing resources. In immediate danger, call 911.',
    helpLink:['Find local shelter and support','https://www.hud.gov/FindShelter'],
    helpTitle:'Southern California support',helpExtra:'Contact established local service providers for crisis assistance. Proposed G.L.O.B.L.E. referrals and partner pathways will be published when verified and operational.',
    partners:'Explore municipal and county partnerships, housing providers, workforce organisations, retailers, food banks and responsible corporate donors.',
    contact:'Contact the parent organisation for prospective collaboration, grant funding, housing referrals or contribution enquiries.',
    contactDetail:'US contact details are sourced from the supplied December 2, 2026 housing proposal. Enquiries prepared in this website are downloadable drafts only and are not transmitted.',
    contactCards:[['Founder, Executive Director & CEO','Mark Stephen Smith Jr.'],['Corporate headquarters','Long Beach, California'],['Regional operations hub','Murrieta, California'],['Organisation enquiry email','globalsolutionsinc@gmail.com'],['Main office (provided)','(840) 216-4730']],
    footer:'US parent organisation based in California. Corporate identifiers and tax-exempt status from supplied materials have not been independently verified.',
    govIntro:'The US executive directive establishes five departmental mandates, board accountability, donor stewardship, workforce safety and applicable regulatory filings. All operational targets are forward-looking. An organisation-supplied IRS notice dated July 23, 2024 shows an EIN was assigned to Globle Solutions Inc. An organisation-supplied Form 1023-EZ is an application for recognition of tax exemption, not an IRS determination. Neither tax-exempt status nor the documents have been independently verified here.'
  },
  uk:{
    label:'United Kingdom',short:'UK',flag:'🇬🇧',locale:'en-GB',currency:'GBP',symbol:'£',amounts:[10,25,50,100],defaultAmount:25,maxAmount:100000,
    status:'UK initiative in development',
    headline:'Everyone deserves<br class="wide-br"> a <em>brighter future.</em>',
    intro:'A safe place to call home. A chance to learn. The skills to thrive. We aim to build pathways out of poverty, in the UK and beyond.',
    hero:img.care,aboutImage:img.housing,aboutCaption:'Proposed UK programme',aboutFocus:'Housing & recovery',
    aboutHeadline:'Compassion today.<br> <em>Independence tomorrow.</em>',
    aboutLead:'Everyone deserves the opportunity to live with dignity and fulfil their potential.',
    aboutCopy:'Globle Solutions UK is the proposed UK initiative of G.L.O.B.L.E. Solutions Inc. We aim to relieve poverty, support people experiencing homelessness, equip disadvantaged communities with practical skills and help children access education.',
    aboutExtra:'Our initial ambition is to collaborate with local councils, housing associations, food providers, learning organisations and employers. Delivery will depend on registration, funding, safeguarding and approved partnerships.',
    programsIntro:'Locally accountable UK programmes designed to connect urgent assistance with longer-term housing, skills and independence.',
    programs:[
      program('Housing & recovery','relief',img.housing,'Connections to safe accommodation, practical guidance and ongoing support.', ['Partner-led housing navigation and accommodation referrals','Tenancy sustainment and independent-living support','Support planning and specialist referrals'],'Stable accommodation and greater independence.'),
      program('Nutrition & dignity distribution','relief',img.care,'Food, clothing, hygiene essentials and compassionate support for people facing hardship.', ['Explore partnerships with food banks and community kitchens','Clothing and essential hygiene supplies','Dignity-focused outreach and signposting'],'Improved immediate access to basic necessities.'),
      program('Digital Skills Academy','opportunity',img.digital,'Hands-on IT support, cloud, cybersecurity, CRM and digital literacy training.', ['Digital literacy and IT troubleshooting','Cloud essentials, CRM administration and cybersecurity awareness','Practical mentorship and portfolio projects'],'Demonstrable technical skills and work readiness.'),
      program('Pathways to employment','opportunity',img.work,'Career guidance, vocational learning and employer links.', ['CV writing and interview coaching','Work readiness, financial literacy and communication','Employer and apprenticeship opportunities'],'Improved readiness for sustainable employment.'),
      program('Education for all','opportunity',img.education,'Learning materials and inclusive education support through local and international partners.', ['Support education access and essential learning resources','Collaborate with appropriate education partners','Apply child safeguarding and outcome monitoring'],'Improved access to learning and educational opportunity.')
    ],
    operationsTitle:'A responsible UK<br> <em>launch plan.</em>',
    operationsIntro:'The group’s US principles inform our UK model. Targets and delivery arrangements must be locally approved, funded and adapted to UK requirements.',
    targets:[['Stage 1','Registration and governance'],['Stage 2','Local partnerships & safeguarding'],['Stage 3','Funded pilot programmes'],['Stage 4','Evidence-led expansion']],
    operations:[
      operation('Housing & Stabilisation','Build safe, appropriate housing pathways through partnerships.',['Identify local homelessness needs and establish referral criteria.','Work with qualified housing partners and applicable local authorities.','Define achievable outcomes, casework capacity and tenancy retention measures.']),
      operation('Community Care & Nutrition','Plan dignified essential support in partnership with communities.',['Explore responsible food, clothing and hygiene supply channels.','Set food safety, safeguarding and volunteer processes before distribution.']),
      operation('Skills & Employment','Develop practical digital and vocational learning with employers.',['Build accessible IT and employability programmes.','Seek local training and employer partnerships; measure completion and longer-term outcomes.']),
      operation('Governance & Safety','Establish a locally appropriate and accountable operation.',['Confirm legal structure, registration, trustee governance and insurance.','Complete local safeguarding, data protection and financial policy arrangements.','Confirm banking, payment processor and tax treatment before collecting donations.'])
    ],
    operationsNote:'US operating benchmarks are not yet adopted as UK targets. UK charity registration, HMRC recognition, service delivery and partner arrangements remain pending.',
    metrics:[['Housing','Stable homes','Track people supported into accommodation and their ability to sustain it.'],['Education','Children learning','Measure access, participation and retention when approved programmes begin.'],['Skills & work','Lasting progress','Track training completion, practical competency and employment retention.']],
    funding:'Donations are processed by Stripe for the US parent organisation, G.L.O.B.L.E. Solutions Inc. Enter one-off amounts in Stripe; the preferred cause is not transferred.',
    help:'Our UK services are not open for referrals yet. If you are homeless or at risk of homelessness, your local council can advise on available support. If you are in immediate danger, call 999.',
    helpLink:['Find homelessness support','https://www.gov.uk/if-youre-homeless-at-risk-of-homelessness'],
    helpTitle:'When services launch',helpExtra:'We intend to publish eligibility, referral routes and local delivery arrangements. Please do not share sensitive personal or safeguarding information through this preview website.',
    partners:'Partner with us as we develop a sustainable UK model alongside councils, charities, training organisations and businesses.',
    contact:'Interested in sharing your skills, collaborating, supporting a UK project or helping launch Globle Solutions UK?',
    contactDetail:'UK contact details are being finalised. Prepare and download an enquiry for later use. Nothing is submitted or stored by G.L.O.B.L.E. Solutions.',
    contactCards:[],
    footer:'The UK initiative is in development. Registration, HMRC recognition, banking and operational readiness are not yet confirmed.',
    govIntro:'Our UK governance plan includes local trustee oversight, safeguarding, responsible fund accounting, approved programme delivery and transparent reporting before public fundraising.'
  },
  nigeria:{
    label:'Nigeria',short:'NG',flag:'🇳🇬',locale:'en-NG',currency:'NGN',symbol:'₦',amounts:[2500,5000,10000,25000],defaultAmount:5000,maxAmount:100000000,
    status:'Nigeria initiative proposed · Local registration pending',
    headline:'Education opens<br> <em>brighter futures.</em>',
    intro:'Our vision in Nigeria is to help children return to school, provide essential support to families and equip young people and adults with practical skills for sustainable livelihoods.',
    hero:img.education,aboutImage:img.digital,aboutCaption:'Proposed Nigeria programme',aboutFocus:'Education & digital inclusion',
    aboutHeadline:'Local opportunity.<br> <em>Lasting empowerment.</em>',
    aboutLead:'Education, practical skills and essential support can help families build stronger, more independent futures.',
    aboutCopy:'The proposed Nigerian affiliate will focus on education access for children facing hardship, clothing and food support and practical digital and vocational training. It aims to work with local schools, community groups, employers and credible delivery partners.',
    aboutExtra:'No Nigerian charitable registration, active programme or confirmed service location is claimed. Projects will be selected through local needs assessment, funding approval, safeguarding and accountable partnerships.',
    programsIntro:'Proposed Nigerian priorities place education, essential assistance, digital inclusion and employability at the centre of community development.',
    programs:[
      program('Education for all','opportunity',img.education,'Help children return to school and access essential learning materials.', ['School enrolment and attendance support, subject to eligibility and partner readiness','Books, uniforms, stationery and learning materials','Appropriate child safeguarding and retention monitoring'],'Children able to participate in education and continue learning.'),
      program('Digital Skills Academy','opportunity',img.digital,'Practical technical training to prepare young people and adults for today’s employment market.', ['Computer literacy and office productivity','Hands-on IT support, software, networking, cloud and CRM fundamentals','Training materials, mentorship, portfolio development and access to technology'],'Practical competencies and pathways to employment or further learning.'),
      program('Nutrition & dignity distribution','relief',img.care,'Food, clothing, hygiene and essential assistance to families facing hardship.', ['Needs-based food and clothing distribution through accountable partners','Hygiene essentials and family support referrals','Community-led, safe and dignified distribution'],'Immediate relief and improved dignity.'),
      program('Youth & adult employability','opportunity',img.work,'Vocational skills, mentorship and enterprise readiness.', ['Practical employability and vocational development','CV, interview and financial literacy coaching','Explore local employer and apprenticeship partnerships'],'Improved work readiness and sustainable livelihood opportunities.'),
      program('Housing & community stability','relief',img.housing,'Explore responsible local pathways for people facing housing insecurity.', ['Assess housing needs with local organisations','Signpost to appropriate community and housing services','Develop funded housing support only after legal, safety and partner checks'],'Improved stability and access to appropriate support.')
    ],
    operationsTitle:'Local implementation.<br> <em>Accountable delivery.</em>',
    operationsIntro:'Our Nigeria roadmap adapts the global mission to local needs. Registration, programme scope, safeguarding, budget and partner selection are not yet confirmed.',
    targets:[['Stage 1','Local registration & governance'],['Stage 2','Schools and delivery partners'],['Stage 3','Funded education and care pilots'],['Stage 4','Training and outcome reporting']],
    operations:[
      operation('Education Access & Safeguarding','Help children return to school safely and sustainably.',['Identify credible schools and local community partners.','Define fair eligibility, school-material support and participant safeguarding.','Track enrolment, attendance and continued learning without publishing identifiable child records.']),
      operation('Digital & Vocational Skills','Build practical competencies aligned with local labour markets.',['Develop accessible IT training modules and mentorship.','Plan approved equipment acquisition, lab access and employability support.','Track completion, competency and follow-up outcomes.']),
      operation('Nutrition & Dignity Distribution','Support immediate needs in priority communities.',['Assess food and essential supply needs with trusted delivery partners.','Plan accountable procurement, stock records and responsible distribution.']),
      operation('Local Governance & Financial Controls','Build locally accountable legal and operational arrangements.',['Confirm appropriate registration with the Corporate Affairs Commission and local requirements.','Establish responsible trustees and safeguarding, procurement and finance controls.','Confirm local banking, payment arrangements and reporting before donations are enabled.'])
    ],
    operationsNote:'These are planning priorities, not claimed operations or numerical performance. US standards require adaptation to local laws, funding and community conditions.',
    metrics:[['Education','School access & retention','Track enrolments, supplies delivered, attendance and retention after launch.'],['Skills','Digital competence','Measure completed training, practical assessments and progression.'],['Community','Essential support','Measure recipients reached, essential supplies and responsible distribution.']],
    funding:'Donations are processed by Stripe for the US parent organisation, G.L.O.B.L.E. Solutions Inc. Enter one-off amounts in Stripe; the preferred cause is not transferred.',
    taxNotice:'No Nigerian tax relief or deduction is claimed; registration and applicable tax treatment must be confirmed.',
    taxLink:['Nigeria Corporate Affairs Commission','https://cac.gov.ng/'],
    help:'Our Nigerian initiative is not yet taking direct referrals. For education information, reach out to appropriate local school authorities, state basic education boards or the Universal Basic Education Commission.',
    helpLink:['Explore official education information','https://www.ubec.gov.ng/contact'],
    helpTitle:'Community partnerships',helpExtra:'Future programme contacts, eligibility and safeguarding arrangements will be published when local programmes are approved. Please do not submit children’s or other sensitive personal details.',
    partners:'We seek responsible partnerships with schools, education authorities, community organisations, technology businesses, training providers and funders.',
    contact:'Interested in supporting education, digital skills or community care in Nigeria? Prepare a partnership or general enquiry for the proposed initiative.',
    contactDetail:'Local contact details and the affiliate structure are being confirmed. The form below generates a local enquiry draft only; nothing is transmitted.',
    contactCards:[],
    footer:'The Nigerian affiliate is proposed. CAC registration, tax status, banking, programme locations and delivery partners have not been confirmed.',
    govIntro:'Our Nigeria governance plan requires locally accountable trustees, safeguarding, approved school and community partnerships, compliant financial administration and independent programme reporting.'
  }
};
