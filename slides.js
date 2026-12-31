// Slide content, ordered as an academic argument.
// Flow, summary, known, gap, options, funding, risks, plan, appendix.
// Every factual claim carries r('key') which draws a link icon, see urls.js.
// Phrases of 12 words or fewer. Only periods, commas, percent signs and parentheses.
const R = (t,l)=>({t,l});
window.SLIDES = [
 {hero:1, title:'SalutoFood, Salutogenic Food Index (SFI). Literature and Market review, Project Plan', big:'Nara Marella, Jan 2027'},

 {title:'Summary', bullets:[
  'Existing apps mostly score health and additives. Limited farming or social aspects.'+r('yuka','codecheck','lupa','greenchoice'),
  'Health scores are well validated but food processing and farming scores are not.'+r('nutri','nova','regSr'),
  'SFI can target these 4 parameters.',
  '1. Soil and water 2. Plant health 3. Product microbiome and 4. Gut effect.',
  'No tool in literature / market scores any of the four.',
  'Identified research and start up funding.'+r('exist','ff3','dbuProj')
 ]},

 {title:'Background', bullets:[
  'Project starting idea is to create a scientifically sound index beyond Nutri Score, Yuka and NOVA.',
  'Salutogenesis: Positive contribution to human and planetary health.',
  'Should use existing international databases and AI for integration and code.',
  'Student tasks: collect information, separate verified, inferred and missing information.',
  'Prototype in 3 months. Project funding €50000-60000.',
  'Spinoff target for retail, restaurants, hospitals, catering and food producers.',
  'Science validation can run in parallel with app development.']},

 {title:'List of existing apps, platforms and labels', cols:[
  {h:'Consumer apps', items:['Yuka'+r('yuka'),'CodeCheck'+r('codecheck'),'Fooducate'+r('fooducate'),'Giki'+r('giki'),'Lupa'+r('lupa'),'GreenChoice'+r('greenchoice'),'ecoSwitch'+r('ecoswitch'),'EcoCheck'+r('ecocheck')]},
  {h:'Newer AI scanners', items:['Luka'+r('luka'),'Scapple'+r('scapple'),'Lumin'+r('lumin'),'Healthy Or Not'+r('hon'),'Luminelle'+r('luminelle'),'Litmu'+r('litmu'),'Nutriva'+r('nutriva'),'Labeless'+r('labeless'),'ScanWise'+r('scanwise'),'Arovya'+r('arovya')]},
  {h:'Labels and open data', items:['Planet Score'+r('planet'),'Open Food Facts'+r('off'),'French environmental cost'+r('ademe'),'Regenerative Organic Certified'+r('roc')]},
  {h:'Platforms and research', items:['HowGood'+r('howgood'),'inoqo'+r('inoqo'),'KISusCheck'+r('kis')]}],
  note:'Student can perform more in-depth review.'},

 {title:'Existing apps. Avialable and Missing Features', table:{
  head:['App','What it scores','Scale and business model','Missing features'], rows:[
  ['Yuka','Nutrition, additives, organic, French eco grade','85 million users (July 2026)'+r('yuka'),'Little on farming or labour'],
  ['CodeCheck','Ingredient risk, food and cosmetics','Over 5 million Android installs, rating 3.45, paid Plus'+r('codecheck','codecheckStore'),'Health focus, no regeneration found'],
  ['Fooducate','Letter grade A to D from label data','US data, Pro tiers, low traffic estimate'+r('fooducate','fooducateStore'),'Nutrition and additives only'],
  ['Giki','12 to 15 sustainability and health badges','280,000 UK products, free'+r('giki','gikiFw'),'UK only, badges not a profile'],
  ['Lupa','Score 0 to 100, additives','24,000 products in Türkiye'+r('lupa'),'Health and additives only'],
  ['GreenChoice','Nutrition, processing, safety, climate','Over 1 million foods, US retailers'+r('greenchoice'),'No soil, region or labour'],
  ['ecoSwitch','Star rating plus emissions','Australian products'+r('ecoswitch'),'Climate only']]},
  note:'Existing apps good in health and climate, no planetary health.'},

 {title:'Existing Labels and Platforms', table:{
  head:['Product','What it covers','Scale and access','Gap against SFI'], rows:[
  ['Open Food Facts','Nutri Score, NOVA, Green Score','Over 3.5 million products, open data'+r('off'),'Separate scores, crowdsourced'],
  ['Planet Score','Pesticides, biodiversity, climate, welfare'+r('planet21'),'French label'+r('planet'),'No nutrition rating'],
  ['HowGood','Eight farm and social metrics','Over 33,000 ingredients, licensed to companies'+r('howgood'),'No nutrient score'],
  ['inoqo','Impact assessment','Dropped consumer app, merged with Mondra 2026'+r('inoqo','inoqoM'),'Caution for the app route'],
  ['KISusCheck','Health, social, welfare, environment','Bavarian research prototype'+r('kis'),'Example products only']]},
  note:'Existing labels and platforms have narrow focus or hard to get data.'},

 {title:'Literature on Apps. Studies show apps have limited effect.', bullets:[
  'At least 10 new AI scanners exist, all on health.'+r('luka','lumin','litmu','nutriva'),
  'A study found scanner apps changed choices less than product labels.'+r('scanStudy'),
  'Another 2025 paper reports apps can outperform labels.'+r('scanMix'),
  'Researchers describe the overall nudge effect of apps as small.'+r('kuow'),
  'Case study: inoqo moved from a consumer app to business software.'+r('inoqo','inoqoM')]},

 {title:'Salutogenesis Introduction', bullets:[
  'Antonovsky model, health as movement, sense of coherence as core measure.'+r('socJech'),
  'A 2022 systematic review linked sense of coherence to eating behaviour.'+r('socSr'),
  'It found no link to nutritional status.'+r('socSr'),
  'A 2015 paper proposes the framework for nutrition research.'+r('socFw'),
  'No product level salutogenic score found, so SFI is a new.']},

 {title:'Literature on Health Scores', table:{
  head:['Topic','What the literature shows','Strength'], rows:[
  ['Nutri Score','Substantial validation in a review of 29 studies'+r('nutri'),'High'],
  ['Nutri Score and mortality','EPIC cohort, worse profile linked to higher mortality (HR 1.07)'+r('epic'),'Moderate, observational'],
  ['Food Compass','Validated in 47,999 US adults against diet and mortality'+r('compass'),'Moderate'],
  ['Other profile systems','Few validation studies for the number of systems'+r('nutri','nps'),'Gap']]},
  note:'Student can do in-depth literature review.'},

 {title:'Literature on Food Processing Labels', table:{
  head:['Topic','What the literature shows','Strength'], rows:[
  ['Ultra processed food','Umbrella review, direct links to 32 health outcomes'+r('upf'),'Moderate, observational'],
  ['NOVA classification','Reproducibility and heterogeneity are disputed'+r('nova'),'Contested'],
  ['Cancer evidence','Certainty rated low to very low in recent reviews'+r('upfCancer'),'Weak'],
  ['US definition','Research definition proposed 2 December 2026, open for comment'+r('upfUs'),'Moving'],
  ['EU definition','None yet, scientific advisers are examining it'+r('upfEu'),'Moving']]}},

 {title:'Literature on Environmental, Regenerative and Social Impact', table:{
  head:['Topic','What the literature shows','Strength'], rows:[
  ['Environmental labels','European LCA labels differ in units, boundaries and categories'+r('lcaEu'),'Strong concern'],
  ['LCA gaps','Soil, biodiversity and pesticides poorly captured'+r('iddri'),'Concern'],
  ['French method','Food environmental cost method finalised 13 May 2026'+r('ademe'),'Official'],
  ['Regenerative practices','Better soil and plant quality, human health evidence lacking'+r('regSr','regFront'),'Moderate for soil, weak for health'],
  ['Certification','No unified regenerative certification system'+r('regFront','fortune'),'Gap'],
  ['Social impacts','Social life cycle assessment is least researched and fragmented'+r('slca'),'Weak'],
  ['Justice and limits','EAT Lancet 2025, under 1% of people in the safe space'+r('eat'),'Strong, global']]}},

 {title:'Unique selling points of SFI that existing labels cannot answer', bullets:[
  '1. Does producing this food preserve soil and water ?',
  '2. Does this foo preserve plant health, genes and biodiversity ?',
  '3. Does the product retain its own microbial diversity ?',
  '4. Does this food support gut microbiome diversity ?',
  'Per kilogram, organic and conventional show no clear climate or eutrophication gap.'+r('hashemi'),
  'Organic farms can till often, conventional farms can use conservation tillage.'+r('nasem'),
  'So SFI scores practice and the existing package label will be one of the inputs.'],
  note:''},

 {title:'Litrature. Q1. Does production preserve soil and water ?', bullets:[
  'Soil health is still measured mostly with chemical indicators.'+r('lehmann'),
  'Tillage, cover crops and rotation improve organic matter and biodiversity.'+r('tillage'),
  'Reduced tillage can lower yields and soil carbon in some cases.'+r('lehmann'),
  'About 11% of non renewable irrigation groundwater is in traded crops.'+r('dalin','dalinNasa'),
  'Groundwater use depends on crop, region and irrigation source.'+r('dalinUcl'),
  'Orchard ground cover is a practice worth recording.'+r('orchardCover')]},

 {title:'Literature. Q2. Does production preserve plant health ?', bullets:[
  'Genetic erosion is real in apples, but global evidence is mixed.'+r('khoury','wouw'),
  'Only 10 to 20 of 7500 apple varieties dominate the market (see note).'+r('aoun'),
  'Demand for long storage life narrows the genetic base.'+r('aoun'),
  'Apple needs insect pollination, and wild bees raise fruit quality.'+r('eeraerts'),
  'Pollinators were more abundant at orchard edges and varied landscapes.'+r('hulsmans'),
  'Organic and integrated orchards both had fewer pollinator species than grassland.'+r('hulsmans')],
  note:''},

 {title:'Literature. Q3. Does the product keep its own microbes ?', bullets:[
  'Experts classed foods as low, medium or high in live microbes.'+r('marco'),
  'Processed cheese, cooked meats and peeled produce fall in the low class.'+r('marcoNews'),
  'Fermented foods are high, fresh fruit and vegetables medium.'+r('marcoUc'),
  'Food microbes make up about 3% of the adult gut microbiome.'+r('cfmd'),
  'Six months of cold storage raised surface diversity on apples.'+r('storage'),
  'That included spoilage fungi and a mould toxin.'+r('storage')],
  note:'Classes are expert estimates, i did not find a database with microbiome values.'},

 {title:'Literature. Q4. Does the product support the gut microbiome ?', bullets:[
  'Apple varieties changed gut bacteria differently in a lab colon model.'+r('appleVar'),
  'A small trial found a red fleshed apple altered gut microbiota.'+r('barnett'),
  'Whole apples and pomace changed the microbiota, juices did not.'+r('dtu'),
  'Pomace fibre alone did not change diversity in healthy adults.'+r('pomace'),
  'Organic versus conventional effects on the gut remain unclear.'+r('orgReview','italian'),
  'Pesticide residue effects on the gut are an open question.'+r('pestScoping','twins')],
  note:''},

 {title:'Review of Microbiome tools', table:{
  head:['Tool','What it scores','Limit'], rows:[
  ['ZOE','Your own gut score from a stool test'+r('zoe'),'Scores a person, not the food'],
  ['Smart Bites','Food score from nutrient ratios'+r('smartbites'),'Proxy from label nutrients'],
  ['Gut health scanner','Gut score out of 10'+r('gutapp'),'Method not stated'],
  ['DI GM','Research index of a diet'+r('digm'),'Diet level, not product level'],
  ['Live microbe classes','Low, medium, high per food'+r('marco'),'Expert estimates, US foods'],
  ['Food metagenomes','Open database of 2,500 samples'+r('cfmd'),'Research resource, not a score']]},
  note:'There are other home test providers such as Viome and DayTwo.'},

 {title:'Which Apple is better ? Organic stored 6 months vs Conventional fresh', table:{
  head:['Question','Does organic decide it','Evidence on this pair'], rows:[
  ['Soil and water','No','Missing for both without farm data'],
  ['Plant health','No','Cultivar and orchard context unknown'],
  ['Product microbiome','Partly, at harvest','More diverse at harvest in one small study'+r('graz')+' Mould risk after storage'+r('storage')],
  ['Gut effect','Unclear','Variety and form matter, organic effect unproven'+r('appleVar','orgReview')],
  ['Pesticide residues','Yes, on average','Found about 4 times more often in conventional crops'+r('barRef')],
  ['Vitamin C','No','Falls with storage'+r('vitc')],
  ['Phenolics','No','Can hold or rise in controlled atmosphere'+r('caStorage')]]},
  note:'No study compares these two apples, so SFI shows a profile.'},

 {title:'Importance of soil health for Europe', bullets:[
  'Soil health is the capacity to deliver crops and ecosystem services.'+r('lehmann'),
  'European soil faces erosion, compaction, pollution and loss of organic matter.'+r('euThreats'),
  'Loss of soil biodiversity is a further threat.'+r('euThreats'),
  'An EU Soil Strategy and proposed Monitoring Law set a common frame.'+r('euPolicy'),
  'The aim is healthy soils by 2050.'+r('tillage'),
  'The most common indicator is soil organic matter.'+r('nasem')]},

 {title:'Literature on soil health measurement and management', bullets:[
  'Chemical indicators dominate, biological indicators are increasingly called for.'+r('lehmann'),
  'Conservation tillage, cover crops and rotation are the main practices.'+r('tillage','nasem'),
  'Effects depend on context, so practices are scored, not labels.'+r('nasem'),
  'Regenerative reviews show better soil and plant quality.'+r('regSr'),
  'Human health benefits of regenerative food are not shown.'+r('regSr'),
  'No unified regenerative certification exists.'+r('regFront')]},

 {title:'Ideas to score Soil health in SFI', bullets:[
  'Verified, farm records of tillage, cover crop, rotation and irrigation source.',
  'Inferred, crop and region mapped to public soil and water data.',
  'Missing, shown as unknown and never scored good or bad.',
  'A barcode does not identify a field, so uncertainty is always shown.',
  'A certificate is one verified input, not the score.',
  'A draft paragraph for the proposal is in the report, section 5.']},

 {title:'Ideas for laboratory study component in the project. Measure soil health and apple quality.', bullets:[
  'Which practice indicators can be verified at product level.',
  'Do practice indicators predict measured soil indicators in apple orchards.',
  'Do soil and practice classes relate to phenolics, vitamin C and microbes.',
  'How do six months of storage change those differences.',
  'Do consumers understand an evidence graded soil and water rating.'],
  note:'Design, one cultivar, documented orchards, fresh and stored fruit, soil samples.'},

 {title:'Comparison of apps', compact:1, table:{
  head:['Dimension','Yuka'+r('yuka'),'Open Food Facts'+r('off'),'GreenChoice'+r('greenchoice'),'Planet Score'+r('planet'),'HowGood'+r('howgood')], rows:[
  ['Human health','yes','yes','yes','part','none'],
  ['Processing and handling','part','yes','yes','part','part'],
  ['Product microbiome','none','none','none','none','none'],
  ['Gut effect','none','none','none','none','none'],
  ['Soil and water practice','none','part','none','part','part'],
  ['Plant health','none','none','none','part','part'],
  ['Ecological footprint','part','yes','part','yes','yes'],
  ['Region and season','none','part','none','part','none'],
  ['Social responsibility','none','part','none','part','yes']]},
  note:'Marks are my judgement from public descriptions, not hands on testing.'},

 {title:'SFI can fill following gaps in existing tools', bullets:[
  'No product level tool joins the dimensions with evidence classes.',
  'Practice based soil and water scoring is missing.',
  'Plant genetic and pollinator aspects are not scored.',
  'No tool scores the microbial state or gut effect of a product.',
  'Storage and handling are not scored as part of processing.',
  'Uncertainty is rarely shown, composite rankings can be unstable.'+r('composite')]},

 {title:'Coneceptual gaps in science (literature) this project can fill', bullets:[
  'The salutogenic concept is person level, no product measure exists.'+r('socSr'),
  'Human health effects of regenerative food are not shown.'+r('regSr'),
  'Gut effects of foods rest on small and short trials.'+r('barnett','pomace'),
  'Product microbial content is an expert estimate, not routinely measured.'+r('marco'),
  'Social life cycle assessment is fragmented.'+r('slca'),
  'Weighting in combined indices varies widely.'+r('plos25','composite')]},

 {title:'SFI can target 8 dimensions in 3 groups', table:{
  head:['Group','Dimensions'], rows:[
  ['A. Person','1. Human health, 2. Processing and handling 3. Microbiome'],
  ['B. Earth','4. Soil and water preservation, 5. Plant health and biodiversity'],
  ['C. Society','6. Ecological footprint, 7. Regionality and seasonality 8. social responsibility']]},
  note:'Microbiome and plant health start as research grade sub ratings.'},

 {title:'3 evidence classes for every rating', table:{
  head:['Class','Meaning','Example','How to show in SFI App'], rows:[
  ['Verified','Maker, certificate, audit or official record','Farm tillage record, regenerative certificate'+r('roc'),'Solid mark'],
  ['Inferred','Scientific estimate from category or region','Soil risk from region and crop'+r('euThreats'),'Hatched mark'],
  ['Missing','No usable data','Actual field practice','Grey, never scored']]}},

 {title:'Data sources and Indicators', table:{
  head:['Dimension','Candidate indicators','Possible data source'], rows:[
  ['Human health','Nutrient profile score, fibre, residues','Open Food Facts, Nutri Score'+r('off','nutri')],
  ['Processing and handling','Processing group, storage time and method','Label, supplier, NOVA'+r('nova')],
  ['Microbiome','Live microbe class, whole food or juice, fibre','Inferred from category'+r('marco')],
  ['Soil and water','Tillage, cover crop, rotation, irrigation source','Farm records, regional data'+r('nasem','dalin')],
  ['Plant health','Cultivar rarity, habitat and edges','Label, audits'+r('aoun','hulsmans')],
  ['Ecological footprint','Life cycle impact by category','French method and database'+r('ademe')],
  ['Region and season','Origin, season of production','Label origin data'+r('off')],
  ['Social responsibility','Labour risk, fair pay, animal welfare','Social life cycle databases'+r('psilca','slca')]]}},

 {title:'Project directions', table:{
  head:['Option','What it is','Upside','Downside'], rows:[
  ['A. Scientific Framework','Open graded method, prototype as showcase','Credibility, partners, low cost','Takes time to validate'],
  ['B. Consumer app','Scanner for shoppers','Reach and data'+r('yuka'),'Market is crowded with apps, inoqo dropped it'+r('inoqo')],
  ['C. Tool for institutions. Think Tank.','Retail, restaurants, hospitals, catering, producers','Clear users, data demand'+r('howgood'),'Needs validated score']]}},

 {title:'Start with building A. Scientific Framework', bullets:[
  'Main risks are data and weighting, so test those first.'+r('offq','composite'),
  'The consumer app route is crowded and fragile.'+r('inoqo','luka'),
  'Science and app can be developed parallely.',
  'A test with one canteen or retailer shows demand early.',
  'Consumer app stays open after month 9.']},

 {title:'SWOT Analysis', cols:[
  {h:'Strengths',items:['Academic credibility','Clear evidence classes','Low cost prototype','Science and app can separate']},
  {h:'Weaknesses',items:['Missing product data'+r('offq'),'Small team and budget','Contested weighting'+r('composite')]},
  {h:'Opportunities',items:['Gap in regeneration and region','Users beyond consumers'+r('howgood'),'Several funding lines'+r('exist','ff3')]},
  {h:'Threats',items:['Planet Score and HowGood move first'+r('planet','howgood'),'Label rules'+r('empco'),'Pushback from rated industries'+r('yukaLaw')]}]},

 {title:'Sartup Funding', table:{
  head:['Source','What it offers','Key terms','Fit'], rows:[
  ['EXIST founder stipend'+r('exist','existDb'),'12 months, €1,000 to 3,000 per person each month'+r('existPtj'),'Up to 3 founders, material €10,000 or €30,000 for teams, coaching €5,000'+r('existDb'),'Strong, host institution applies'],
  ['EXIST Research Transfer'+r('existEft'),'Longer research led development before founding','Terms not checked, see handbook','Possible, if prototype needs more science'],
  ['DBU Green Start up'+r('dbuStart'),'Grant, mentoring and know how for green founders','Up to €125,000 in total over 3 instruments','Possible after validation'],
  ['State founder stipends'+r('states'),'For example NRW, €1,200 per month up to 12 months','Rules differ by state','Check with the transfer office']]},
  note:'Open until end of 2029. Host must be an eligible German institution.'+r('existPtj','existHb')},

 {title:'Research Funding', table:{
  head:['Source','What it offers','Key terms','Fit'], rows:[
  ['DBU project funding'+r('dbuProj'),'Topics, sustainable nutrition, sustainability assessment','Applications through the DBU portal','Strong for the science track'],
  ['FutureFoodS call 3'+r('ff3','ffCall'),'Transnational research, trusted chains, consumer agency','Pre proposal 13 January 2027, full proposal 30 June 2027'+r('ffCall'),'Strong, deadline very close'],
  ['Horizon Europe Cluster 6'+r('horizon'),'Food systems, healthy and sustainable diets, digital tools','2027 calls open 4 February and 20 April, consortium needed'+r('horizon','infoDays'),'Medium term'],
  ['Prototype Fund'+r('proto'),'Open source software, up to €95,000 in 6 months for teams','Aimed at independent developers, institution eligibility unclear','Check, fits an open app']]},
  note:'Confirm each call with a funding adviser before applying.'},

 {title:'Project Timeline, Cost Estimate', bullets:[
  'Months 0 to 3, scientific framework research. Costs €10000 - €20000.',
  'January 2027, decide on a FutureFoodS pre proposal.'+r('ffCall'),
  'Months 3 to 9, App prototype. DBU project outline and consortium building. Costs €20000 - €30000.'+r('dbuProj'),
  'Months 6 to 12, App and further research. EXIST application through the transfer office. Costs €20000 - €30000.'+r('exist','existHb'),
  'May be open source app, need to check Prototype Fund eligibility.'+r('proto')
  ]},

 {title:'Risks', risks:[
  R('Labels need a certification scheme, German law applies since 27 September 2026'+r('empco','tese'),'red'),
  R('Environmental claims must be clear, specific and verifiable'+r('empcoBy'),'orange'),
  R('Method, coverage and updating must be explained'+r('tese'),'orange'),
  R('Competition authorities announced action on violations'+r('cms'),'orange'),
  R('Open Food Facts licence, attribution and share alike'+r('odbl'),'orange'),
  R('Rated industries may sue, Yuka won on appeal'+r('yukaLaw'),'orange'),
  R('Eco Score faced legal action from organic farmers'+r('ifoam'),'orange'),
  R('Ultra processed definition still moving'+r('upfUs','upfEu'),'orange'),
  R('Health wording around salutogenic claims, not researched','orange'),
  R('Personal data, low risk if no accounts','green')],
  note:''},

 {title:'Previous failed projects', table:{
  head:['Case','What happened','Lesson for SFI'], rows:[
  ['inoqo','Dropped its consumer app for business software'+r('inoqo','inoqoM'),'Consumer route is fragile'],
  ['Yuka','Sued over nitrite warnings, won on appeal'+r('yukaLaw'),'Document every penalty'],
  ['Eco Score','Organic federation took legal action over the method'+r('ifoam'),'Expect method challenges'],
  ['Eco labels overall','Small effects in real settings, mixed on actual purchases'+r('sustNr','izcue'),'Plan for modest impact'],
  ['Scanner apps','Same product scored very differently by different apps'+r('kuow'),'Publish method and data class']]}},

 {title:'Possible harm to users', bullets:[
  'Scanner app use correlates with health anxiety and healthy orthorexia.'+r('ortho'),
  'Food tracking raised disordered eating risk one month later.'+r('track'),
  'Diet apps had unintended negative effects for women with eating disorder behaviours.'+r('dietApps'),
  'Experts say some additive ratings are overblown and cause panic.'+r('kuow'),
  'Response, no calorie tracking, no single good or bad verdict, calm wording.']},

 {title:'Scientific and data risks', table:{
  head:['Risk','Evidence','Response'], rows:[
  ['Contested weighting','Methods and rankings vary across indices'+r('plos25','composite'),'Separate ratings first, test weights later'],
  ['Label used as a proxy','Organic status does not settle tillage or pollinators'+r('nasem','hulsmans'),'Score practices, label is one input'],
  ['Gut effect overclaim','Small trials, organic effect unclear'+r('orgReview','appleVar'),'Research grade flag, score from composition'],
  ['Soil data not tied to products','A barcode does not identify a field','Verified, inferred, missing classes'],
  ['Missing data','Open data quality is best effort'+r('offq','foodrepo'),'Never score a gap'],
  ['Processing class','Classification is not reproducible'+r('nova'),'Show apart, flag as contested'],
  ['Mould toxin in stored produce','Patulin found in stored apples'+r('storage'),'Add safety flag, avoid more is better'],
  ['Double counting','Organic or processing can enter several dimensions','One indicator, one dimension']]}},

 {title:'Risks, owners and mitigations', table:{
  head:['Risk','Owner','Mitigation'], rows:[
  ['Missing product data','Science lead','Pilot one category, show missing'],
  ['Contested weighting','Science lead','Six ratings first, test weights later'],
  ['Label rules','Legal adviser','Opinion before any seal or index'],
  ['Harm to users','Project lead','Ethics review of wording and design'],
  ['Others move first','Project lead','Talks with Planet Score and HowGood'],
  ['Funding deadlines missed','Transfer office','Calendar of dates, early contact'],
  ['Budget overrun','Project lead','Fixed scope, review at month 3']]},
  note:'Owners are roles, names to be assigned.'},

 {title:'Plan. 3 stages with decision points', table:{
  head:['Stage','Time','Decision point'], rows:[
  ['1. Validate','Months 0 to 3','Pilot separates similar products in useful ways'],
  ['2. Prove','Months 4 to 9','Method reviewed by experts, one institution interested'],
  ['3. Transfer','Months 10 to 21','Founder grant awarded, first institutional test running']]}},

 {title:'Plan. Deliverables', cols:[
  {h:'Stage 1. Validate',items:['2 to 4 indicators per dimension','Pilot of 30 to 50 products','Clickable prototype','Apple study design','Comparison with Nutri Score, NOVA, Green Score and Yuka']},
  {h:'Stage 2. Prove',items:['Method paper draft','Weighting tests','Apple study if funded','Institutional test','Legal opinion on label rules']},
  {h:'Stage 3. Transfer',items:['Funding applications decided','Spin off plan','Data partnerships','Public framework release']}]},

 {title:'Budget', table:{
  head:['Item','Euro'], rows:[
  ['AI tooling and development','2000'],['Data licences and hosting','10000'],
  ['Expert review of indicators','2500'],['Legal check on label rules','2000'],
  ['Staff salary','30000'], ['Consumer and user tests','5000']]},
  note:'estimate'},

 {title:'Next steps', cols:[
  {h:'Decisions needed',items:['Approve stage 1, up to €20000','Confirm framework first','Confirm eight dimensions or merge sub ratings','Decide on which funding to apply (FutureFoodS deadline early January)']},
  {h:'To Do',items:['Choose pilot category','Draft indicators and evidence classes','Draft the soil health proposal text','Check Open Food Facts reuse terms'+r('odbl'),'Contact Planet Score and HowGood']}]},

];
