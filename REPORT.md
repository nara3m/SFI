# SalutoFood and the Salutogenic Food Index (SFI)

## Consolidated research report: landscape, evidence, four independent product questions, soil health, funding, risks and plan

Author name to be added. Version of 21 December 2026 (framing corrected: see the note below).

---

## How to read this report

This report merges three bodies of work: (1) my own landscape and gap analysis (5 December 2026), (2) a second report on the same topic, and (3) new research done for this version on food processing, storage, the food microbiome, soil health and funders interested in soil.

- Every web source is a hyperlink in the text. Scientific literature is also listed in the [References](#references) section.
- Where a claim comes **only from the second report** and I could not confirm it, I say so: *(second report only)*.
- Ratings, budgets and timelines are **judgements or assumptions** and are labelled as such.
- Nothing here is legal advice. Several parts of the evidence are observational or come from small studies. I say where.


**Framing in this version.** The idea is **not** a chain from soil to plant to gut. It is four **independent** questions about a product, each judged from farming practice or measurement and **not from an organic or "bio" label**: (1) does producing it preserve soil and water, (2) does it preserve plant health (the genetic pool, plant and insect relationships), (3) does the product itself retain its microbial diversity through storage and processing, and (4) does it support or harm gut microbiome diversity. Soil health also appears in a short section written to be reused in a proposal to a funder that prioritises soil health. I did not research that funder or soil funding programmes, and earlier text on them has been removed.

---

## Summary

**The idea.** A scan or photo of a food product returns a profile that shows how good the product is for people, for the farms and plants behind it and for the planet, and that is honest about what is known. The score behind it is the Salutogenic Food Index (SFI).

**What is already known**

- Demand for food scanning is proven. [Yuka reports 85 million users](https://yuka.io/wp-content/uploads/Presskit-Yuka.pdf), and more than ten newer AI scanners have appeared, all centred on health and additives ([example](https://apps.apple.com/us/app/id6754808753)).
- Health scores are well validated. A [review of 29 studies](https://www.phc.ox.ac.uk/publication/1553245) found substantial validation for Nutri-Score, and [Food Compass was validated in 47,999 US adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC9681774).
- Processing evidence is broad but contested ([umbrella review](https://pmc.ncbi.nlm.nih.gov/articles/PMC10899807), [NOVA disputed](https://pmc.ncbi.nlm.nih.gov/articles/PMC13402793)).
- No tool I found covers all dimensions with product-level, verified data and shows which facts are verified, inferred or missing.

**The four independent questions, and what the evidence says**

1. **Soil and water.** Farming practice decides this, not the label. A [2024 expert report](https://www.nationalacademies.org/read/27459/chapter/6) notes that an organic farm can till frequently while a conventional farm uses conservation tillage. A [meta-analysis of 100 assessments](https://ourworldindata.org/is-organic-farming-better-for-the-environment-than-conventional-farming) found no significant difference per kilogram in greenhouse gases, acidification or eutrophication, and organic using more land. About [11 percent of non-renewable groundwater used for irrigation is embedded in traded crops](https://www.nasa.gov/science-research/earth-science/nasa-university-study-finds-11-percent-of-disappearing-groundwater-used-to-grow-internationally-traded-food/), a property of crop and region, not of a label.
2. **Plant health.** Genetic erosion is real in apples, where [10 to 20 cultivars out of 7,500 named varieties dominate the market](https://www.frontiersin.org/journals/horticulture/articles/10.3389/fhort.2023.1268970/full), but a [global review](https://www.pubmed.gov/34515358/) finds the picture mixed, with losses and maintained or increased diversity. For plant and insect relationships, a [meta-analysis of 29 apple studies](https://orbi.uliege.be/handle/2268/344287) shows common pollen limitation and a positive role for wild bees, and a [Belgian study](https://agris.fao.org/search/zh/records/6748b3987625988a371fd0a6) found that both organic and integrated orchards hosted lower pollinator diversity than semi-natural grassland.
3. **The product's own microbiome.** The best classification of live microbes in foods puts [processed cheese, cooked meats and peeled produce in the lowest class and fermented foods in the highest](https://pmc.ncbi.nlm.nih.gov/articles/PMC9258558). Storage changes the microbial picture, and [long cold storage raised surface microbial diversity on apples, including spoilage fungi and a mould toxin](https://pmc.ncbi.nlm.nih.gov/articles/PMC10891703).
4. **Effect on the gut.** What a person eats shapes the gut microbiota, but the evidence does **not** show that organic apples harm it. A [systematic review](https://pubmed.ncbi.nlm.nih.gov/39101594/) could not conclude that an organic fruit and vegetable diet is healthier, and [pesticide residue effects on the gut are an emerging research question](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC13500746/). Variety and form appear to matter: [apple varieties changed bacterial diversity differently in a lab colon model](https://pubmed.ncbi.nlm.nih.gov/28538678/), and a [small trial of whole apples and pomace versus juices](https://orbit.dtu.dk/en/publications/the-influence-of-different-apple-based-supplements-on-the-intesti/) saw microbiota changes only with whole apples and pomace.

**No tool I found scores any of these four at product level.** Gut-focused apps score a person ([ZOE](https://zoe.com/gut-health-test)) or use nutrient proxies ([Smart Bites](https://apps.apple.com/app/id6446603776)). The data to score them for a barcode mostly do not exist, which is why SFI's verified, inferred and missing classes matter.

**Soil health for the proposal.** Section 5 gives a short, citable description of soil health and a draft paragraph, written to be adapted for a funder that prioritises soil health.

**Recommendation.** Build the scientific method first, keep the demo app small, test who will pay, and run a first measurement study (the apple comparison) as a research work package. Ask the project owners to approve a three month validation stage with up to €10,000 of own funds and a review at the end.

---

## 1. Introduction

### 1.1 The question

Food labels report calories, sugar and salt. They say little about how a food was grown, stored or processed, what that did to soil and microbes, or who did the work. Existing scores each see a slice. The idea is to join the slices and to add a view of what a food can **contribute**, not only what harm it avoids.

### 1.2 Reply to the first idea

The reply from the academic side confirmed the direction and added points that shape this report:

- An index that goes beyond Nutri-Score, Yuka and NOVA.
- A shift from "how little harm" to the positive contribution of production to human and planetary health.
- Use of existing international databases, with AI for data integration, product analysis and software development.
- A consistent distinction between verified manufacturer information, scientifically based inference and missing information.
- A first prototype within weeks for roughly €5,000 to 10,000.
- Use beyond consumers: retail, restaurants, hospitals, institutional catering and producers.
- Scientific development and validation of the score can run independently of the app's commercial development.

### 1.3 Why "salutogenic"

Salutogenesis asks what creates health, not only what causes disease. In the research literature it is a **person-level** concept, built around the sense of coherence. A [2022 systematic review](https://pubmed.ncbi.nlm.nih.gov/34693902/) linked sense of coherence to eating behaviour but found no link to nutritional status. A [2015 paper](https://journals.sagepub.com/doi/full/10.4278/ajhp.140127-CIT-46) proposes the framework for nutrition research and practice, and [one synthesis](https://pmc.ncbi.nlm.nih.gov/articles/PMC2563977) discusses whether the sense of coherence scale has one dimension or several. I found **no product-level salutogenic score**. So SFI is a new construct, and it must state how product traits relate to the salutogenic model, for example by treating soil, microbial and social resources as health-promoting assets.

### 1.4 Scope and method

- Market: the European Union, with an academic organisation in Germany as host.
- Apps and platforms: public store listings, company pages and articles, not direct store queries. The combined list holds about 34 named tools. The second report states about 41, which I could not reconcile (section 11).
- Literature: about 45 targeted searches across five rounds, read from abstracts and open full texts. This is a broad review, not a formal systematic review. Strength labels are my reading, not a formal appraisal.
- Store ratings and company figures are signals of reach, not proof of quality.

---

## 2. The concept, version 3

### 2.1 Design principle: the label is evidence, not the verdict

A product is not scored better because it is organic, "bio" or regional. Each question below is judged from **practice or measurement**. A label can serve as **Verified evidence** for a practice, but it never replaces the practice. The reasons are in section 4.1: organic and conventional systems overlap widely on tillage, water, land use and pollinator support.

### 2.2 Dimensions

| # | Dimension | Question it answers | Change |
|---|---|---|---|
| 1 | Human health | Nutrients, fibre, sugars, salt, residues and contaminants | Unchanged |
| 2 | Processing and handling | Degree of processing, additives, heat, peeling, **storage time and method** | Widened beyond NOVA |
| 3 | Microbiome | 3a: does the product retain its own microbial diversity? 3b: does it support gut microbiome diversity? | **New, experimental** |
| 4 | Soil and water preservation | Do the farming practices protect soil and avoid depleting water? | Replaces "regenerative agriculture" |
| 5 | Plant health and biodiversity | Does production keep the plant genetic pool and plant and insect relationships intact? | **New** |
| 6 | Ecological footprint | Climate, land, pollution | Unchanged |
| 7 | Regionality and seasonality | Origin, season, regional value creation | Unchanged |
| 8 | Social responsibility | Labour, fair pay, animal welfare | Unchanged |

Eight dimensions are many for a shopper. They can be shown in three groups (people: 1 to 3, farm and plant: 4 and 5, place and society: 6 to 8), and the team can decide to merge dimensions 3 and 5 into research-grade sub-ratings until the evidence matures.

### 2.3 From less harm to positive contribution

Most scores subtract points for bad things. SFI would also credit contributions, such as rebuilding soil, keeping genetic diversity, supporting pollinators and microbial diversity, fair work and short chains. This is the most interesting part and also the weakest scientifically today (section 6).

### 2.4 Three honest data classes

| Class | Meaning | Example | Display |
|---|---|---|---|
| **Verified** | From the maker, a certificate, an audit or an official record, with source shown | Farm records of tillage, an irrigation source declaration, a [certificate](https://regenorganic.org/wp-content/uploads/2026/06/2026-02-18-roa-booklet-WEB.pdf) | Solid mark |
| **Inferred** | Estimated from related data by shown rules or AI | Soil risk from region and crop type; live-microbe class from food type | Hatched mark |
| **Missing** | No usable data | Actual field practice | Grey, never scored good or bad |

The same rule keeps the label from doing the scoring: an organic certificate is one Verified input among several.

---

## 3. What is already known

### 3.1 Consumer apps

| App | What it scores | Scale and model | Gap against SFI |
|---|---|---|---|
| [Yuka](https://yuka.io/wp-content/uploads/Presskit-Yuka.pdf) | Nutrition 60%, additives 30%, organic 10%; French eco grade since 2021 | 85 million users, 15 countries (July 2026) | Little on farming, labour, storage |
| [CodeCheck](https://www.appbrain.com/app/ch.ethz.im.codecheck) ([store](https://apps.apple.com/de/app/codecheck-product-scanner/id359351047?l=en-GB)) | Ingredient risk, food and cosmetics | Over 5 million Android installs, rating 3.45, paid Plus | Health focus |
| [Fooducate](https://adapty.io/paywall-library/nutrition-coach/) ([store](https://apps.apple.com/app/id398436747)) | Letter grade A to D from label data | US data, Pro tiers, low traffic estimate | Nutrition and additives only |
| [Giki](https://sites.reading.ac.uk/sustainability/2020/11/11/sustainability-spotlight-giki) | 12 to 15 sustainability and health badges | 280,000 UK products, free | UK only, badges not a profile |
| [Lupa](https://chrome-stats.com/d/com.lupagida.app) | Score 0 to 100, additives | 24,000 products, Türkiye | Health and additives only |
| [GreenChoice](https://apkpure.com/greenchoice-food-scanner/io.greenchoice.app) | Nutrition, processing, safety, climate | Over 1 million foods, 50+ US retailers | No soil, region, labour |
| [ecoSwitch](https://play.google.com/store/apps/details?id=com.ecoswitch.android&hl=en) | Health Star Rating plus emissions | Australian products | Climate only |
| [EcoCheck](https://www.verbraucherzentrale.de/wissen/digitale-welt/apps-und-software/apptest-ecocheck-eine-einkaufsliste-voller-nachhaltigkeit-96086) | Health and sustainability, 1 to 10 | German consumer-centre test, June 2025 | Not a multi-part profile |
| Olive, Ivy, GoodSwap, Reewild, EuroScan, bgood goodbag, Eco Scan | Ultra-processed or additive scans, swaps, carbon, origin | Store ratings, prices and download counts quoted in the second report | *(second report only, not verified)* |

**Newer AI scanners (10 found, all health and additives):** [Luka](https://apps.apple.com/us/app/id6754808753), [Scapple](https://play.google.com/store/apps/details?id=com.scapple), [Lumin](https://apps.apple.com/us/app/-/id6747822136), [Healthy Or Not](https://apps.apple.com/app/id6743035693), [Luminelle](https://apps.apple.com/us/app/id6772568262), [Litmu](https://apps.apple.com/us/app/id6766831725), [Nutriva](https://apps.apple.com/us/app/-/id6761631977), [Labeless](https://apps.apple.com/app/id1570142558), [ScanWise](https://apps.apple.com/us/app/-/id6758033881), [Arovya](https://apps.apple.com/app/id6761296729). None showed farming, soil or regional scoring in its listing.

**Gut-focused scanners (new this round):** see section 4.5.

### 3.2 Labels, open data and business platforms

| Product | What it covers | Scale and access | Gap against SFI |
|---|---|---|---|
| [Open Food Facts](https://fr.openfoodfacts.org/scores-and-methodologies) | Nutri-Score, NOVA, Green-Score, forest footprint | Over 3.5 million products, open data | Separate scores, crowdsourced |
| [Planet Score](https://www.foodnavigator.com/Article/2023/06/08/planet-score-adopts-ultra-processing-metric-to-identify-synthetic-additives) ([2021 launch](https://www.foodnavigator.com/Article/2021/07/29/Planet-Score-New-eco-label-factors-in-pesticides-biodiversity-and-animal-welfare)) | Pesticides, biodiversity, climate, welfare; optional processing, origin, fair pay | French label | No nutrition rating |
| [HowGood](https://www.howgood.com/methodology/product-sustainability-ratings) | Eight farm and social metrics, consumer ratings adjust for processing and certifications | Over 33,000 ingredients, sold to companies | No nutrient score |
| [Eaternity](https://eaternity.org/pricing) | Climate, water, animal welfare, rainforest | Score from €3,990 per product, re-scoring €1,200, licence €400 per year; delivery within 6 weeks ([score page](https://eaternity.org/score)) | Business-priced, no soil or microbes |
| [French environmental cost method](https://affichage-environnemental.ademe.fr/en/food-sector/method-and-data-food-sector) | Life cycle assessment plus credits for hedgerows, grassland, plot size, landscape diversity | Finalised 13 May 2026 | Environmental only |
| [Regenerative Organic Certified](https://regenorganic.org/wp-content/uploads/2026/06/2026-02-18-roa-booklet-WEB.pdf) | Soil, animal welfare, farmworker fairness | Certification | [Regenerative schemes differ widely](https://fortune.com/2026/08/07/from-milk-to-snack-foods-more-products-are-going-regenerative/?rand=8593) |
| [KISusCheck](https://www.kern.bayern.de/wissenschaft/331130/index.php) | Health, social, welfare, environment | Bavarian research prototype | Example products only |
| [inoqo](https://www.inoqo.com/blog/inoqo-secures-7-figure-funding-fueling-the-future-of-food-impact-assessments) | Impact assessment | Dropped its consumer app; [merged with Mondra, February 2026](https://greenretail.world/2026/02/18/a-unified-powerhouse-sustainability-platforms-mondra-and-inoqo-merge/) | Caution for the consumer route |

The second report adds details I could not verify: the French method using 16 environmental indicators plus four ecosystem items worth up to 30 percent of the score, and Planet Score reaching about 200 million packs *(second report only)*.

### 3.3 Coverage of the dimensions

A judgement from public descriptions, not a measurement. The two columns marked with an asterisk differ between the two reports (section 11).

| Dimension | Yuka | Open Food Facts | GreenChoice | Planet Score | HowGood | Eaternity |
|---|---|---|---|---|---|---|
| Human health | Yes | Yes | Yes | Part* | None* | Part |
| Processing | Part | Yes | Yes | Part | Part* | None |
| Footprint | Part | Yes | Part | Yes | Yes | Yes |
| Soil and water preservation (practice-based) | None | Part | None | Part | Part to yes* | None |
| Plant health and biodiversity | None | None | None | Part | Part | None |
| Microbiome (product and gut) | None | None | None | None | None | None |
| Region and season | None | Part | None | Part | None | Part |
| Social and welfare | None | Part | None | Part | Yes | Part |

### 3.4 Lessons from the market

- Simple scores win consumers, and scanner apps are cheap to copy.
- Open data lowers cost. Open Food Facts is the natural base layer.
- Companies pay for data and labels. Consumers pay little. Eaternity's price list is the clearest example.
- Brands challenge scores. [Yuka won on appeal](https://www.foodtimes.eu/?p=81535) after losing at first instance in 2021.
- Consumer-only apps struggle ([inoqo](https://greenretail.world/2026/02/18/a-unified-powerhouse-sustainability-platforms-mondra-and-inoqo-merge/)).
- Weights are a choice and must be shown and defended.

### 3.5 Peer-reviewed evidence by dimension

Strength is my reading of abstracts and open texts.

**Health and processing**

| Topic | What the literature shows | Strength |
|---|---|---|
| Nutri-Score | [Substantial validation, 29 studies](https://www.phc.ox.ac.uk/publication/1553245) | High |
| Nutri-Score and mortality | [EPIC cohort, worse profile linked to higher mortality (HR 1.07)](https://www.repository.cam.ac.uk/items/9bd3b76f-875c-4709-9680-c5ad5e48669e) | Moderate, observational |
| Food Compass | [47,999 US adults, diet and mortality](https://pmc.ncbi.nlm.nih.gov/articles/PMC9681774) | Moderate |
| Other profile systems | [Few validation studies, processing dimension needs calibration](https://research.unipd.it/handle/11577/3581684) | Gap |
| Ultra-processed food | [Umbrella review, 32 health outcomes](https://pmc.ncbi.nlm.nih.gov/articles/PMC10899807) | Moderate, observational |
| NOVA | [Reproducibility and heterogeneity disputed](https://pmc.ncbi.nlm.nih.gov/articles/PMC13402793); [cancer certainty low](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC13763042/) | Contested |
| Definitions | [US research definition proposed 2 December 2026](https://www.food-safety.com/articles/12070-much-of-us-food-supply-could-be-considered-ultra-processed-under-newly-proposed-federal-definition); [no EU definition](https://tafs.uz/en/2026/12/03/us-proposes-a-definition-of-ultra-processed-foods-what-it-means-for-europe) | Moving |

**Environment, regeneration, social, data**

| Topic | What the literature shows | Strength |
|---|---|---|
| Environmental labels | [European LCA labels differ in units, boundaries, categories](https://edepot.wur.nl/704940) | Strong concern |
| LCA gaps | [Soil, biodiversity, pesticides poorly captured](https://www.iddri.org/en/print/pdf/node/26397) (think-tank analysis) | Concern |
| Regenerative practices | [Better soil and plant quality, human-health evidence lacking](https://rug.nl/rudolf-agricola-school/research/sustainable-landscapes-and-regions/final-report-regenerative-agriculture-lit-review-18-09-24-with-ms-1-1.pdf), [also here](https://www.frontiersin.org/articles/10.3389/fnut.2025.1638507/full) | Moderate for soil, weak for health |
| Social impacts | [Social life cycle assessment least researched, fragmented](https://link.springer.com/article/10.1007/s44498-026-00081-5) | Weak |
| Justice and limits | [EAT-Lancet 2025: under 1% of people live in the safe and just space](https://eatforum.org/update/eat-lancet-commission-warns-food-systems-breach-planetary-limits/) | Strong, global |
| Organic vs conventional crops | [343 publications: higher antioxidants, lower cadmium, residues found about 4 times more often in conventional crops](https://pubmed.ncbi.nlm.nih.gov/24968103/); [open text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4141693/) | Moderate, composition not health effect |
| Product data | [Open Food Facts quality is best effort](https://wiki.openfoodfacts.org/Quality); [producer label values unverifiable](https://frontiersin.org/article/10.3389/fnut.2018.00057/full) | Known limit |

**Combined indices and consumers**

| Topic | What the literature shows | Strength |
|---|---|---|
| Combined indices | [25 indices join nutrition and environment, methods vary](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0346150) ([summary](https://www.news-medical.net/news/20260402/Researchers-find-25-ways-to-rate-meals-and-diets-for-both-health-and-environmental-impact.aspx)) | Strong, 2026 review |
| Composite rankings | [Composite environmental indices give unstable rankings](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10720475/) | Concern |
| Sustainable diet indices | [Scoping review, 14 papers](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10732454/) | Limited |
| Dual labels | [Scoping review, 23 studies](https://pubdata.leuphana.de/bitstreams/87f56088-1341-4f86-8ce2-f121fd9b4195/download) | Emerging |
| Joint Nutri and Eco label | [Belgium, 805 people: nutrition improved, environment did not](https://econpapers.repec.org/RePEc:osf:osfxxx:evzyf) | Moderate |
| Environmental labels | [2,007 Australians: understanding rose more than choice](https://pmc.ncbi.nlm.nih.gov/articles/PMC13699170/) | Moderate |
| German labels | [1,218 consumers identified products better with both labels](https://www.sciencedirect.com/science/article/pii/S266615432600654X) | Moderate |
| Scanner apps | [Labels beat apps in one study](https://www.sciencedirect.com/science/article/pii/S019566632400374X); [another paper reports apps can win](https://ideas.repec.org/p/osf/osfxxx/evzyf.html) | Mixed |
| Eco-label effects | [Systematic review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8384304), [willingness-to-pay meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8398923), [real-setting effects small](https://pmc.ncbi.nlm.nih.gov/articles/PMC10489983/) | Moderate, mixed |

---

## 4. Four independent questions: soil and water, plant health, the product's microbiome and the gut

### 4.1 Why the label cannot answer these questions

- **Per kilogram, organic and conventional overlap.** A [meta-analysis of 100 assessments](https://ourworldindata.org/is-organic-farming-better-for-the-environment-than-conventional-farming) (summarised by Our World in Data) found much lower ecotoxicity for organic, no statistically significant difference in greenhouse gases, acidification or eutrophication, and organic using more land (median 64 percent more). Organic often wins per hectare, but not per kilogram. An earlier [meta-analysis of 164 life cycle assessments](https://ourworldindata.org/is-organic-agriculture-better-for-the-environment) also found organic worse on land use.
- **Practices cross the label line.** According to a [2024 report of the US National Academies](https://www.nationalacademies.org/read/27459/chapter/6), an organic farm can use frequent tillage against weeds, while a conventional farm may use conservation tillage with herbicides, so the system label does not settle soil effects. The committee therefore focused on practices irrespective of system.
- **Pollinators.** In a [Belgian study](https://agris.fao.org/search/zh/records/6748b3987625988a371fd0a6), orchards of either type had lower pollinator diversity than semi-natural grassland, and organic yields were lower.
- **Gut.** A [systematic review](https://pubmed.ncbi.nlm.nih.gov/39101594/) found the data insufficient to conclude that a diet rich in organic fruit and vegetables is healthier.

**Consequence for SFI:** score the practice or the measurement, and use the label only as one Verified input.

### 4.2 Question 1: does production preserve soil and water?

**What the evidence says**

- Soil health is framed as soil's capacity to deliver crop production and wider ecosystem services. A [2020 perspective](https://www.nature.com/articles/s43017-020-0080-8) notes that quantification is still dominated by chemical indicators despite growing recognition of soil biodiversity, and argues for more biological indicators ([open text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7116140)).
- Practices with consistent benefits for soil organic matter, biodiversity and nutrient cycling include conservation tillage, cover cropping and crop rotation ([review](https://mdpi.com/2077-0472/14/12/2114)). There are exceptions: reducing tillage can lower yields and, in some cases, soil organic carbon ([same perspective](https://www.nature.com/articles/s43017-020-0080-8)).
- Water is a separate property. A [Nature study](https://link.springer.com/article/10.1038/nature21403) estimated that about 11 percent of non-renewable groundwater used for irrigation is embedded in internationally traded crops, with two thirds exported by Pakistan, the USA and India ([NASA summary](https://www.nasa.gov/science-research/earth-science/nasa-university-study-finds-11-percent-of-disappearing-groundwater-used-to-grow-internationally-traded-food/)). The authors suggest water-footprint food labelling ([review](https://www.ucl.ac.uk/bartlett/ideas/bartlett-review/bartlett-review-2017/gone-ground)). Nothing in this literature ties groundwater use to organic status. It depends on crop, region and irrigation source.
- In orchards, ground cover management matters. A [case study of apple orchards](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7349632/) compared conventional orchards with and without herbicide and organic orchards, with herbaceous cover as a key variable.

**Candidate indicators**

| Indicator | Class | Data source | Readiness |
|---|---|---|---|
| Tillage or orchard floor management | Verified if farm record, else Missing | Farm audit, scheme data | Low to medium |
| Cover crop, rotation or polyculture use | Verified or Inferred | Farm record, regional practice | Low to medium |
| Irrigation source (rain, surface, non-renewable groundwater) | Verified if declared, else Inferred from region and crop | Declaration, regional water data | Low |
| Soil organic matter trend and biological indicators | Verified only with measurement | Soil tests, monitoring | Very low |
| Organic or regenerative certificate | Verified input, not a score | Certification body | Medium |

### 4.3 Question 2: does production preserve plant health?

**The plant genetic pool**

- Crop genetic erosion is a long-standing concern, but a [2022 global review](https://www.pubmed.gov/34515358/) finds that magnitude and drivers are insufficiently understood and that marked losses, maintenance and increases all occur, depending on species, scale and region ([record](https://experts.arizona.edu/en/publications/crop-genetic-erosion-understanding-and-responding-to-loss-of-crop/)). An [earlier review](https://www.gov.uk/dfid-research-outputs/genetic-erosion-in-crops-concept-research-results-and-challenges) suggests the main loss occurs when landraces are replaced by modern cultivars, with no further reduction afterwards.
- For apples, a [2024 mini review](https://www.frontiersin.org/journals/horticulture/articles/10.3389/fhort.2023.1268970/full) reports that an average of 10 to 20 cultivars out of 7,500 named varieties dominate the market, with commercial demand for uniform ripening and long storage life narrowing the genetic base. It is a mini review, so I treat it as a hypothesis-grade source.
- Note the link to question 3: selecting for storage life is one driver of cultivar narrowing.

**Plant and insect relationships**

- Apple depends on insect pollination. A [meta-analysis of 29 studies and 532 orchards](https://orbi.uliege.be/handle/2268/344287) found common pollen limitation for fruit and seed set, honeybees as 71.9 percent of visits, and a small positive effect of wild bees and bee species richness on fruit weight and seed set ([record](https://publications.jrc.ec.europa.eu/repository/handle/JRC141303)).
- The Belgian orchard study found that pollinators were more abundant at orchard edges and with landscape diversity, and recommended conserving semi-natural habitat and edges ([record](https://hal.inrae.fr/hal-04200940)).

**Candidate indicators**

| Indicator | Class | Data source | Readiness |
|---|---|---|---|
| Cultivar named and its rarity (share of market) | Verified from label or supplier, rarity Inferred | Label, variety registers (not researched) | Medium |
| Heirloom or regional variety | Verified if declared | Supplier | Low to medium |
| Habitat, edges and flower strips near production | Verified if audited, else Inferred from landscape data | Audit, land cover data | Low |
| Reliance on managed honeybees only | Verified if declared | Grower | Very low |
| Pesticide use during bloom | Not researched | Farm record | Not assessed |

### 4.4 Question 3: does the product retain its own microbial diversity?

Here "microbiome" means the microbes **living in the food**.

- **Classification.** Experts assigned 9,388 US food codes to low (below 10^4 CFU per gram), medium (10^4 to 10^7) or high (above 10^7) live-microbe classes. 8,954 were low, including [processed cheese, cooked meats, gravies and peeled produce](https://www.foodnavigator.com/Article/2022/06/01/experts-offer-first-estimate-of-live-microbes-in-food-to-move-towards-dietary-recommendations/). High-class foods were mainly fermented dairy, fermented pickles and kimchi, and [fresh uncooked fruit and vegetables fell in the medium class](https://www.ucdavis.edu/food/news/should-there-be-more-microbes-your-plate) ([paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC9258558)). These are expert estimates, and [microbial content is not part of dietary composition databases](https://pmc.ncbi.nlm.nih.gov/articles/PMC9258558).
- **Measurement is possible.** The open [curatedFoodMetagenomicData resource](https://pubmed.ncbi.nlm.nih.gov/39214080/) holds about 2,500 food metagenomes and finds that food microbes make up about 3 percent of the adult gut microbiome on average ([news release](https://www.unina.it/en/w/sviluppato-il-pi%C3%B9-grande-database-di-genomi-microbici-da-alimenti)).
- **Processing.** Heat treatment, peeling and ultra-processing remove or reduce live microbes (inference from the classification). Fibre added back to ultra-processed foods [does not appear to act like fibre in whole foods](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12389707/).
- **Storage.** A [study of apples](https://pmc.ncbi.nlm.nih.gov/articles/PMC10891703) found that six-month cold storage raised bacterial and fungal diversity on the surface, but this included *Penicillium expansum* and patulin (detected in 3 of 9 stored organic samples, up to 357.7 µg per kg, and 2 of 9 conventional, up to 62.2 µg per kg). More diversity is therefore not automatically better, and the samples were tiny.
- **Management at harvest.** A [Graz study of one cultivar](https://pmc.ncbi.nlm.nih.gov/articles/PMC6667679) (four apples per group) found similar bacterial abundance but higher diversity and evenness in organic apples, with microbes concentrated in pulp and seeds. It is small and cannot be generalised.

**Candidate indicators**

| Indicator | Class | Data source | Readiness |
|---|---|---|---|
| Storage duration and method | Verified where stated, else Missing | Label, supplier | Medium |
| Heat, peeling, fermentation | Inferred from category and ingredients | Product data | Medium |
| Live-microbe class (low, medium, high) | Inferred | [Classification](https://pmc.ncbi.nlm.nih.gov/articles/PMC9258558) mapped to EU foods | Low to medium |
| Spoilage or toxin safety flag | Verified only with testing | Lab data | Low |
| Measured microbial profile | Verified only if sequenced | cFMD-style sequencing | Very low |

### 4.5 Question 4: does the product support gut microbiome diversity?

**What the evidence says about apples and gut microbes**

- A [lab colon-model study](https://pubmed.ncbi.nlm.nih.gov/28538678/) of commercial apple varieties found that the three varieties changed bacterial diversity, raised Actinobacteria and short-chain fatty acids, with one variety (Renetta Canada) standing out. In vitro only.
- A [randomised crossover trial of 25 healthy adults](https://mdpi.com/2072-6643/13/4/1092) compared a polyphenol-enriched red-fleshed apple with a white-fleshed one and found altered faecal microbiota composition ([full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8065949)). Small trial.
- In a [crossover study of 24 healthy people](https://orbit.dtu.dk/en/publications/the-influence-of-different-apple-based-supplements-on-the-intesti/), whole apples and pomace changed the microbiota while clear and cloudy juices did not (conference-level abstract).
- Results are not uniform. In [two randomised trials of fruit pomace fibre](https://www.cambridge.org/core/product/90DBA560250B1E0B038220F27D262CE7/core-reader) (about 90 adults each), 10 g fibre per day did not change microbiota diversity in healthy adults. A [review of apples and gut microbiota](https://pmc.ncbi.nlm.nih.gov/articles/PMC4488768/table/nutrients-07-03959-t002) lists mixed human results.

**Organic versus conventional, for the gut**

- The effect of organic versus conventional food on the gut microbiome [remains unclear](https://pursuit.unimelb.edu.au/articles/how-do-organic-and-non-organic-foods-influence-our-gut-microbiome) (news-level summary of a review).
- An Italian [pilot study](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12298657/) found that a Mediterranean diet reshaped the gut microbiota regardless of food source, with organic food possibly influencing specific microbial trajectories.
- Pesticide residues are an open question. A [2026 scoping review of human evidence](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC13500746/) and the [TwinsUK study](https://link.springer.com/doi/10.1186/s12940-022-00860-0) report associations between pesticide exposure markers and gut microbiome composition, and call for intervention studies.

**Assessment of the idea.** The evidence does not support "an organic apple degrades the gut microbiome". It supports a different and still useful statement: **products of the same fruit can differ in their gut effect through variety, form (whole versus juice), fibre and polyphenol content**, while residue effects are plausible but unproven. SFI should therefore score gut effect from composition evidence (fibre, polyphenols, fermentation, form), never from the label, and show it as Inferred.

**Tools that score microbiome for food**

I found **no tool that scores the microbial state or gut effect of a food product from measured data**:

| Tool | What it scores | Basis | Limit |
|---|---|---|---|
| [ZOE](https://zoe.com/gut-health-test) | Your own gut microbiome score out of 1,000 from a stool test; [Processed Food Risk Scale](https://apps.apple.com/app/id1471632228) for foods | Over 300,000 profiles ([membership](https://zoe.com/en-gb/buymembership): from £9.99 per month, test £149) | Scores a person or processing, not food microbes |
| [Smart Bites](https://apps.apple.com/app/id6446603776) | Food score 1 to 100 | Nutrient ratios such as carbohydrate to fibre; free scanner | Proxy from label nutrients |
| [A gut-health scanner](https://apps.apple.com/gb/app/id6758998783) (name not shown in the listing I read) | Gut Health Score out of 10 | Barcode, photo, AI | Method not stated |
| [DI-GM](https://pubmed.ncbi.nlm.nih.gov/38613077/) | Research index of a diet, 14 components | [106-article review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11013161/); [associations in survey data](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2025.1529373/full) | Diet-level, not product-level |
| [Live-microbe classification](https://pmc.ncbi.nlm.nih.gov/articles/PMC9258558) | Low, medium, high class per food | Expert estimates, US foods | Estimates |
| [cFMD](https://pubmed.ncbi.nlm.nih.gov/39214080/) | Open food metagenome database | About 2,500 samples | Research resource |

Not checked: other home-test providers such as Viome or DayTwo.

**Candidate indicators**

| Indicator | Class | Data source | Readiness |
|---|---|---|---|
| Fibre and polyphenol content per portion | Verified (fibre) or Inferred (polyphenols by cultivar) | Label, composition data | Medium |
| Whole food versus juice or extract | Verified | Label | High |
| Fermentation or live cultures | Verified if declared | Label | Medium |
| Cultivar-specific gut evidence | Inferred, research-grade | Studies such as those above | Very low |
| DI-GM-style food group evidence | Inferred | [DI-GM](https://pubmed.ncbi.nlm.nih.gov/38613077/) | Low |

### 4.6 The apple example across the four questions

*Organic apple stored six months versus a conventional apple freshly produced.* No study compares exactly these two apples. The table shows what decides each question and what the evidence says about this pair.

| Question | Does "organic" decide it? | What decides it | Evidence on this pair |
|---|---|---|---|
| Soil and water | No | Tillage, ground cover, irrigation source, region | Missing for both unless farm data exist |
| Plant health | No | Cultivar and its rarity; edges and habitat; pollinator care | Cultivar and orchard context unknown |
| Product microbiome | Partly, at harvest | Storage, peeling, cooking | Organic apples had higher bacterial diversity at harvest in a small study; six-month storage raised surface diversity but also mould risk ([study](https://pmc.ncbi.nlm.nih.gov/articles/PMC10891703)) |
| Gut effect | Unclear | Variety, whole versus juice, fibre, polyphenols | Variety effects shown in vitro and in small trials; organic effect unproven |
| Pesticide residues | Yes, on average | Crop protection practice | [Residues found about 4 times more often in conventional crops](https://www.fao.org/fsnforum/comment/5824) ([meta-analysis](https://pubmed.ncbi.nlm.nih.gov/24968103/)) |
| Vitamin C and phenolics | No | Storage duration and method | [Vitamin C falls with storage](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9610424/); [phenolics can hold or rise in controlled atmosphere](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8781301/) |

**Answer.** There is no honest single verdict. SFI should show the apple on each question with its evidence class. The label moves only the residue row clearly. The measurement study that would settle most rows is described in section 5.6.

---

## 5. Soil health for the project proposal

*This section is written so it can be adapted for a funding proposal to an agency that prioritises soil health. I did not research that funder or soil funding programmes, so the text is not matched to any call's criteria. Please send the call text if you want it aligned.*

### 5.1 What soil health is and why it matters

Soil health describes soil's capacity to support crop production and a wider set of ecosystem services, including water regulation, biodiversity and climate resilience. A [2020 perspective](https://www.nature.com/articles/s43017-020-0080-8) sets out the definition and history of the concept, the services soils provide and the indicators used to measure them ([open text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7116140)).

### 5.2 Why it is a concern in Europe

- Soil health in Europe is [seriously threatened by erosion, nutrient deficiency, pollution, compaction and the loss of soil organic matter and biodiversity](https://www.mdpi.com/2077-0472/15/9/998/xml).
- European policy is moving: the [EU Soil Strategy (2021) and a proposed Soil Monitoring Law (2023)](https://www.frontiersin.org/journals/soil-science/articles/10.3389/fsoil.2025.1549290/epub) aim to put soil health assessment on a common footing, with a [goal of healthy soils by 2050](https://mdpi.com/2077-0472/14/12/2114). The EU Soil Observatory supports the indicators ([review](https://www.mdpi.com/2077-0472/15/9/998/xml)).

### 5.3 How soil health is measured and managed

- The most common indicator is soil organic matter, and assessments have been dominated by chemical indicators, with a [growing call for biological indicators](https://www.nature.com/articles/s43017-020-0080-8).
- Practices that improve soil health include [conservation tillage, cover cropping and crop rotation](https://mdpi.com/2077-0472/14/12/2114), and the [US National Academies report](https://www.nationalacademies.org/read/27459/chapter/6) evaluates tillage, cover cropping, crop rotation and polyculture irrespective of organic or conventional management.
- Effects are context-dependent: [reduced tillage can lower yields and soil organic carbon in some cases](https://www.nature.com/articles/s43017-020-0080-8), and organic farms may rely on mechanical weed control that burns fuel and can release soil carbon ([summary](https://ourworldindata.org/is-organic-farming-better-for-the-environment-than-conventional-farming)).
- Water is part of the picture: irrigation that [depletes non-renewable groundwater](https://link.springer.com/article/10.1038/nature21403) is a soil and water preservation issue independent of the organic label.

### 5.4 What is known and unknown about soil health and food

- Reviews of regenerative practices find [better soil and plant quality, with human-health evidence lacking](https://rug.nl/rudolf-agricola-school/research/sustainable-landscapes-and-regions/final-report-regenerative-agriculture-lit-review-18-09-24-with-ms-1-1.pdf), and [no unified regenerative certification system](https://www.frontiersin.org/articles/10.3389/fnut.2025.1638507/full).
- Organic crops show [higher antioxidants and lower cadmium and residues on average](https://pubmed.ncbi.nlm.nih.gov/24968103/), but the authors call for human intervention and cohort studies to show health effects.
- A US National Academies committee has published on [linkages between soil health and human health](https://www.nationalacademies.org/read/27459/chapter/6). I read only its chapter on management practices.

### 5.5 How SFI handles soil health

SFI does not assume that a barcode identifies a field. It uses three routes, each with its own evidence class:

1. **Verified:** farm records or audited practices (tillage, cover crop, rotation, irrigation source) or a certificate tied to the product.
2. **Inferred:** crop and region mapped to public soil and water data, shown as an estimate with its rule.
3. **Missing:** everything else, shown as unknown and never scored good or bad.

**Draft paragraph for a proposal (to adapt):**

> Soil health is declining across Europe through erosion, compaction and loss of organic matter and biodiversity, and consumers cannot currently see which food products come from practices that preserve soil and water. The Salutogenic Food Index (SFI) will make soil and water preservation visible at product level by scoring farming practices, such as tillage, ground cover, crop rotation and irrigation source, rather than relying on organic or conventional labels, which do not reliably distinguish these practices. Every rating will carry an evidence class (verified, inferred or missing) so that uncertainty is shown. A measurement study on apples will test whether practice indicators predict measured soil indicators and product quality.

### 5.6 Research questions and the apple measurement study

1. Which soil and water practice indicators can be verified at product level, and at what cost?
2. How well do practice indicators predict measured soil indicators (organic matter, structure, biological indicators) for apple orchards?
3. Do soil and practice classes associate with product composition, such as phenolics, vitamin C and microbial profile?
4. How do storage time and method change those product differences? (This is the stored-organic versus fresh-conventional comparison.)
5. Do consumers understand an evidence-graded soil and water rating, and does it change choice?

A **study design** for questions 2 to 4: sample apples of the same cultivar from orchards with documented, contrasting practices, test fresh and after six months of storage, and measure residues, vitamin C, polyphenols, mycotoxins and the microbial profile of pulp, peel and seeds, together with soil samples from the same orchards.

---

## 6. Gap analysis, consolidated

**Gaps in tools**

- No product-level tool integrates the dimensions with evidence classes.
- Practice-based soil and water preservation, plant genetic and pollinator aspects, and the microbiome are barely scored. I found no tool that scores the microbial state or gut effect of a product.
- Storage and handling are not scored as part of processing.
- Uncertainty is rarely shown, although [composite rankings can be unstable](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10720475/).

**Gaps in science** (my judgement of readiness)

| Dimension | Evidence | Data access | Readiness |
|---|---|---|---|
| Human health | Strong | Good | High |
| Processing and handling | Moderate, definitions differ | Good for processing, poor for storage | Medium |
| Microbiome: product's own | Weak, expert estimates | Very poor | Low (research) |
| Microbiome: gut effect | Weak to moderate, small trials | Poor | Low (research) |
| Soil and water preservation | Moderate for practices, weak at product level | Poor | Low |
| Plant health and biodiversity | Moderate for pollination, mixed for genetic erosion | Poor | Low |
| Ecological footprint | Strong for climate | Medium | Medium |
| Region and season | Moderate | Medium | Medium |
| Social and welfare | Weak to moderate | Poor | Low |

The weak spots are also where the idea is most original.

---

## 7. How it could be built

### 7.1 Pipeline

1. **Capture:** barcode or photo.
2. **Product data:** open databases and, where available, the maker.
3. **Evidence:** studies, certificates and environmental factors.
4. **Scoring:** open rules per dimension.
5. **Confidence:** verified, inferred or missing on every fact.
6. **Output:** a profile with reasons.

### 7.2 Role of AI

AI can read labels, match products across databases, estimate missing values and help write code. It should not set the rules. People define indicators and weights and check results. The EU AI Act's [transparency obligations (Article 50) have applied since 2 August 2026](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force), with [fines up to €15 million or 3% of turnover](https://chambers.com/articles/eu-ai-act-the-latest-compliance-checkpoint); [existing generative systems have until 2 December 2026 for marking](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/). Whether the planned features fall under Article 50 needs counsel.

### 7.3 Demo prototype

One EU country, two or three food categories, about 200 products checked by hand, a web app that works on a phone and a short method note. **Assumed budget: €5,000 to 10,000**, excluding team time, scientific work, legal review and data licences at scale. A demo is cheap. A validated score is not.

### 7.4 Scalability

Software scales. Evidence work, local data, company data and trust do not. Growth will be limited by science and partnerships, not code. The microbiome and soil dimensions would not scale beyond research-grade until measured data exist.

### 7.5 Who might use and pay

| Group | Value | Note |
|---|---|---|
| Consumers | Reach, visibility | Low willingness to pay |
| Food retail | Shelf and private-label tools | Needs data at scale |
| Producers | Pay to be scored and to improve | [Eaternity-style prices](https://eaternity.org/pricing) show this works |
| Institutional catering | Steady demand through tenders | Health and climate goals |
| Hospitals | Menu quality, health goals | Slow buying cycles |
| Restaurants | Menu scoring | Many small buyers |

I found no hard data on consumer willingness to pay and no reliable EU market size. An early test with business buyers would fill both gaps.

### 7.6 Directions

| Criterion | A. Framework first | B. Consumer app first | C. Institutional tool first |
|---|---|---|---|
| Cost to start | Low | Medium | Medium |
| Speed to users | Slow | Fast | Medium |
| Revenue chance | Low at first | Low | Best |
| Legal exposure | Low | High | Medium |
| Funding fit | Strong | Weak | Medium |
| Scientific credibility | Strong | Weak | Medium |

**Recommendation: A, with a small demo and one institutional test.** Reasons: the main risks are data and weighting; the [consumer route is crowded and fragile](https://greenretail.world/2026/02/18/a-unified-powerhouse-sustainability-platforms-mondra-and-inoqo-merge/); science and app can be developed separately; and public funding fits a science-first plan.

### 7.7 SWOT

- **Strengths:** clear gap, open data, academic credibility, honest data classes, a distinctive microbiome and soil angle.
- **Weaknesses:** weak evidence on regeneration and microbiome, no brand or users, small budget, scarce science time.
- **Opportunities:** research and founder funding, institutional buyers, rules still open, soil-health policy momentum.
- **Threats:** brand challenges, label rules, large players adding features, overclaiming on microbiome.

---

## 8. Funding

### 8.1 Founder grants (for the spin-off)

| Source | What it offers | Key terms | Fit |
|---|---|---|---|
| [EXIST founder stipend](https://exist.de/programm/gruendungsstipendium/) ([database](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/exist-gruendungsstipendium.html), [agency](https://www.ptj.de/foerdermoeglichkeiten/exist/gruendungsstipendium), [handbook](https://exist.de/wp-content/uploads/2026/08/260818_Handbuch_EGT_barrierefrei.pdf)) | 12 months, €1,000 to 3,000 per person per month | Up to 3 founders, material €10,000 (single) or €30,000 (team), coaching €5,000; host institution applies; open until end of 2029 | Strong, **host must be an eligible German institution** |
| [EXIST Research Transfer](https://exist.de/wp-content/uploads/2026/08/260818_Handbuch_EFT_barrierefrei.pdf) | Longer research-led development before founding | Second report: 18 months plus up to 18, phase II up to €180,000 *(second report only)* | Possible later |
| [DBU Green Start-up](https://www.dbu.de/startup) | Grant, mentoring, know-how | Up to €125,000 over three instruments | Possible after validation |
| [State stipends](https://www.lexware.de/wissen/gruendung/gruenderstipendium/) | For example NRW, €1,200 per month | Rules differ by state | Check with transfer office |

*Second report's EXIST example (three founders):* stipends of €3,000, €2,500 and €2,500 per month for 12 months equal €96,000; with material funds (€30,000) and coaching (€5,000), about **€131,000**. An incentive payment of €10,000 is also mentioned *(not verified)*. Check the official page before using these numbers.

### 8.2 Research and prototype grants

| Source | What it offers | Key terms | Fit |
|---|---|---|---|
| [DBU project funding](https://www.dbu.de/en/promotion/project-funding/funding-topics/sustainable-nutrition-and-food-production/) | Sustainable nutrition and food production, sustainability assessment | Applications through the DBU portal | Strong for the science track |
| [FutureFoodS call 3](https://transition-pathways.europa.eu/agri-food/funding-calls/futurefoods-announces-third-joint-call-sustainable-food-systems) ([submission site](https://futurefoods.ptj.de), [call text](https://zoek.officielebekendmakingen.nl/stcrt-2026-39580.html)) | Transnational research on trusted chains and consumer agency | **Pre-proposal 13 January 2027**, full proposal 30 June 2027 | Strong, deadline very close |
| [Horizon Europe Cluster 6](https://rea.ec.europa.eu/funding-and-grants/horizon-europe-cluster-6-food-bioeconomy-natural-resources-agriculture-and-environment/fair-healthy-and-environmentally-friendly-food-systems-primary-production-consumption_en) | Food systems, healthy and sustainable diets, digital tools | [2027 calls open 4 February and 20 April](https://transition-pathways.europa.eu/agri-food/news/horizon-europe-cluster-6-information-days-present-2027-calls-food-and-bioeconomy) | Medium term |
| [Prototype Fund](https://prototypefund.de/en/apply) | Open-source software, up to €95,000 in 6 months for teams (second report: €47,500 single developer) | Aimed at independent developers, institution eligibility unclear | Check, fits an open app |
| EIT Food, NLnet Commons Fund (closed 1 June 2026), FFG Spin-off Fellowship (closed 31 March 2026), EIC Accelerator | Various | *(second report only, not verified)* | Weak or too early |

**Soil-focused funder.** The proposal will also go to an agency that prioritises soil health. At your request I did not research soil funding programmes. Section 5 holds soil health content that can be adapted to that agency's criteria once the call text is available.

### 8.3 Suggested path

| When | Action |
|---|---|
| Months 0 to 3 | Own funds up to €10,000 for the demo and legal check |
| By early January 2027 | Decide on a FutureFoodS pre-proposal |
| Before submission | Adapt section 5 (soil health) to the soil-focused agency's criteria and add the apple measurement study |
| Months 3 to 9 | DBU outline, consortium building |
| Months 6 to 12 | EXIST application through the transfer office |
| Open-source app | Check Prototype Fund eligibility |
| Not researched | DFG grants and private foundations |

---

## 9. Risks and bottlenecks

### 9.1 Legal and regulatory areas for counsel

| Area | Why it matters | Level (my judgement) |
|---|---|---|
| Sustainability label rules | German law has applied since 27 September 2026 ([IHK](https://www.ihk.de/koblenz/unternehmensservice/umwelt-nachhaltigkeit/aktuelles-und-termine/aktuelles/empco-richtlinie-7143098), [Bavaria](https://www.umweltpakt.bayern.de/energie_klima/aktuelles/3986/empcorichtlinie-neue-regeln-nachhaltigkeitskommunikation), [explainer](https://www.tese.io/resources/ecgt-directive-explained)). A seal or index may count as a label. | High |
| Environmental claims | Must be clear, specific and verifiable | Medium |
| Method transparency | Comparison services must explain method, coverage and updating | Medium |
| Enforcement | [Competition authorities announced action](https://cms.law/en/deu/legal-updates/empowering-consumers-directive-zeitenwende-fuer-umweltwerbung) | Medium |
| Brand challenge | [Yuka won on appeal](https://www.foodtimes.eu/?p=81535); [organic federation acted over Eco-Score](https://sifted.eu/articles/yuka-battle-against-lobbies) | High |
| Nutri-Score challenge | A dairy company's case reached the EU Court of Justice: the [French Council of State referred questions on 16 June 2026](https://eulawradar.com/case-c-68726-groupe-lactalis-nutri-score-and-the-letter-that-replaces-the-numbers/) ([report](https://www.just-food.com/news/lactalis-challenge-to-nutri-score-to-go-before-top-eu-court/)), and a ruling is [expected in 18 months to two years](https://www.ingredientsnetwork.com/lactalis-s-challenge-to-nutriscore-heads-to-eu-news129665.html). | Medium |
| Health wording | Words like "healthy" or microbiome benefit claims can trigger claims rules. Not researched. | High |
| Ultra-processed definitions | [US proposal](https://www.food-safety.com/articles/12070-much-of-us-food-supply-could-be-considered-ultra-processed-under-newly-proposed-federal-definition), [no EU definition](https://tafs.uz/en/2026/12/03/us-proposes-a-definition-of-ultra-processed-foods-what-it-means-for-europe) | Medium |
| Open Food Facts licence | [ODbL attribution and share-alike](https://wiki.openfoodfacts.org/ODBL_License) ([reuse rules](https://openfoodfacts.github.io/openfoodfacts-server/api/tutorials/license-be-on-the-legal-side)); images under CC BY-SA *(second report only)* | Medium |
| Other data licences | Etalab Open Licence 2.0 for Agribalyse *(second report only)* | Low |
| AI transparency | [Article 50](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force) | Medium |
| Privacy | Photos, accounts, usage data. Low if no accounts. | Medium |
| Ownership | Who owns method and code must be agreed with the host institution | High |
| Wrong score about a named product | Possible liability | High |

**Reducing risk by design:** publish method and weights, show data classes, avoid health claims, start as a research demo, get legal review before any public launch, keep one licence list with credit lines, and agree ownership in writing before founding a company.

### 9.2 What failed or underperformed before

| Case | What happened | Lesson |
|---|---|---|
| inoqo | [Dropped its consumer app](https://www.inoqo.com/blog/inoqo-secures-7-figure-funding-fueling-the-future-of-food-impact-assessments) | Consumer route is fragile |
| Yuka | [Sued over nitrite warnings, won on appeal](https://www.foodtimes.eu/?p=81535) | Document every penalty |
| Eco-Score | [Organic federation took legal action](https://sifted.eu/articles/yuka-battle-against-lobbies) | Expect method challenges |
| Eco labels | [Small effects in real settings](https://pmc.ncbi.nlm.nih.gov/articles/PMC10489983/), [mixed on purchases](https://www.cambridge.org/core/product/D9D3DDD6913BD7218DCFBFB7DB663EEC/core-reader) | Plan for modest impact |
| Scanner apps | [Same product scored differently by different apps](https://www.kuow.org/stories/using-an-app-to-rate-food-for-nutrition-take-the-results-with-a-grain-of-salt) (news interview) | Publish method and data class |
| Nutrition databases behind apps | [Energy values accurate, nutrient values less so](https://agris.fao.org/search/en/records/65de4cd56eef00c2cea04b01) | Never score a gap |

### 9.3 Possible harm to users

- [Scanner app use correlates with health anxiety and healthy orthorexia](https://doaj.org/article/dc0c228d0d8e4a61b07228b7491a6498).
- [Food tracking raised disordered-eating risk one month later](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11556259/).
- [Diet apps had unintended negative effects for women with eating-disorder behaviours](https://pmc.ncbi.nlm.nih.gov/articles/PMC8485346).
- Experts quoted in a [news interview](https://www.kuow.org/stories/using-an-app-to-rate-food-for-nutrition-take-the-results-with-a-grain-of-salt) say some additive ratings are overblown and can cause panic.
- **Response:** no calorie tracking, no single good-or-bad verdict, calm wording, and an ethics review of the interface. A microbiome rating adds a further risk of overselling.

### 9.4 Scientific and data risks

| Risk | Evidence | Response |
|---|---|---|
| Contested weighting | [Methods and rankings vary](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0346150), [composites unstable](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10720475/) | Separate ratings first, test weights later |
| Double counting | Organic or processing can enter several dimensions | One indicator, one dimension |
| Missing data | [Open data quality is best effort](https://wiki.openfoodfacts.org/Quality) | Never score a gap |
| Processing class | [Classification disputed](https://pmc.ncbi.nlm.nih.gov/articles/PMC13402793) | Show apart, flag as contested |
| Regenerative proxies | [No unified certification](https://www.frontiersin.org/articles/10.3389/fnut.2025.1638507/full) | Mark as inferred |
| Gut-effect and microbiome overclaim | [Organic effect unclear](https://pubmed.ncbi.nlm.nih.gov/39101594/); [variety effects mostly in vitro or small trials](https://pubmed.ncbi.nlm.nih.gov/28538678/) | Research-grade flag; score from composition evidence, never from the label |
| Label used as a proxy | [Organic status does not settle tillage, pollinators or water](https://www.nationalacademies.org/read/27459/chapter/6) | Score practices; label is one Verified input |
| Soil data not linked to products | A barcode does not identify a field | Verified, Inferred, Missing classes; measurement study |
| Mould toxin in stored produce | [Patulin in stored apples](https://pmc.ncbi.nlm.nih.gov/articles/PMC10891703) | Include safety indicators, avoid "more microbes is better" |
| Basis of comparison | Per kilogram, calorie or portion can rank differently | Fix and publish the basis |

### 9.5 Owners and mitigations

| Risk | Owner (role) | Mitigation |
|---|---|---|
| Missing product data | Science lead | Pilot one category, show missing |
| Evidence on microbiome and soil | Science lead | Research-grade flag, measurement study |
| Label and claims rules | Legal adviser | Opinion before any seal or index |
| Harm to users | Project lead | Ethics review |
| Competitors move first | Project lead | Talks with Planet Score and HowGood |
| Funding deadlines missed | Transfer office | Calendar of dates, early contact |
| Budget overrun | Project lead | Fixed scope, review at month 3 |

Names are to be assigned. The scarcest resources are scientific time and data partners.

---

## 10. Plan

### 10.1 Stages and decision points (timings are assumptions)

| Stage | Period | Main work | Decision point |
|---|---|---|---|
| 0 Prepare | Weeks 0 to 4 | First legal check, partner and host, method outline, funding calendar | Go for a demo |
| 1 Validate | Months 0 to 3 | Demo for about 200 products, indicators per dimension, apple pilot design, method note, about ten expert reviews | The pilot separates similar products in useful ways; experts accept the outline; at least 5 buyers show interest |
| 2 Prove | Months 4 to 9 | Weighting tests, measurement study if funded, institutional test, legal opinion | Method reviewed; at least 2 buyers ready for a paid pilot |
| 3 Transfer | Months 10 to 21 | Funding decided, company or research project, more categories | Clear revenue path, legal sign-off, team funded for 12 months |

### 10.2 Indicative stage 1 budget, about €9,000 (planning estimate)

| Item | Euro |
|---|---|
| AI tooling and development | 2,000 |
| Data licences and hosting | 1,000 |
| Expert review of indicators | 2,500 |
| Legal check on label rules | 2,000 |
| Consumer and user tests | 1,500 |

### 10.3 Decisions needed

1. Approve stage 1, up to €10,000.
2. Confirm "framework first" as the direction.
3. Confirm the eight dimensions, or merge microbiome and plant health into research-grade sub-ratings.
4. Name a science lead and a legal adviser.
5. Open talks with the transfer office on EXIST, and share the soil-focused funder's call text so section 5 can be matched to its criteria.
6. Decide on a FutureFoodS pre-proposal by early January 2027.

---

## 11. Reconciliation with the second report

| Topic | Second report | This report |
|---|---|---|
| Number of tools | About 41 apps and platforms | About 34 named, unreconciled |
| Lupa | Could not be confirmed | [Found in a store-statistics listing](https://chrome-stats.com/d/com.lupagida.app) |
| Planet Score on health | None | Part, optional indicators; judgement differs |
| HowGood on processing and soil | Processing yes, regenerative part | Part and part to yes; consumer ratings weigh processing and certifications |
| Eaternity prices | €1,428 to 2,268 per site per year for restaurants | [Current page](https://eaternity.org/pricing) shows a three-year contract at €5,999; an [older statement of work](https://briefcreatives.github.io/assets/product-info/2022-06-30-SOW%20Eaternity-Gastro-EN.pdf) shows €2,268 per user and year |
| Label rules | In force since 27 September 2026 | Same, and German law applies ([IHK](https://www.ihk.de/koblenz/unternehmensservice/umwelt-nachhaltigkeit/aktuelles-und-termine/aktuelles/empco-richtlinie-7143098)); earlier note said transposition incomplete, now outdated |
| Nutri-Score challenge | Reported June 2026 | Verified, CJEU referral on 16 June 2026 |
| AI Act Article 50 | Applies since 2 August 2026, fines up to €15 million or 3% | Verified |
| Prototype Fund amounts | €47,500 single, €95,000 team | €95,000 team verified |
| Olive, Ivy, GoodSwap, Reewild, EuroScan, bgood goodbag, Eco Scan | Store figures and prices | Not verified |
| EXIST Research Transfer, EIT Food, NLnet, FFG, EIC | Amounts and dates | Not verified |
| Agribalyse licence, OFF image licence | Stated | Not verified |
| Framing of soil, plant, microbiome | Not covered | Corrected here: four independent questions, judged by practice or measurement, not by label |

---

## 12. Limits of this report

- A broad review of apps through public listings, not a census. Store figures are signals, not audits.
- Peer-reviewed work was read from abstracts and open texts. Strength labels are my reading, not a formal appraisal. About 45 targeted searches in five rounds.
- Some links are news, think-tank, company or listing pages (for example the Our World in Data summaries of the organic meta-analyses, which I did not read in the original journals). They are labelled where it matters.
- Evidence on gut effects of specific foods is small-sample, partly in vitro and mostly short-term. The product microbiome has expert-estimate classifications, not routine measurements.
- Soil and water scoring at product level is a design proposal. The literature supports practice effects but not barcode-level data.
- The apple comparison combines studies of different durations, cultivars and methods. It is a map of evidence, not a trial.
- Not researched: soil funding programmes (at your request), DFG and foundation funding, health-claim wording under EU rules, storage-energy accounting, variety registers, pesticide use during bloom, other home-test microbiome providers.
- Coverage ratings, budgets, checkpoints and timelines are judgements and assumptions. Prices and calls change and must be checked again.
- Legal points are risk areas for counsel, not advice.

---

## 13. Conclusion

The demand for food scores is proven and the gap is real: no tool joins the dimensions with honest evidence classes. This version sharpens the idea into four independent questions about a product: does producing it preserve soil and water, does it preserve plant health, does it keep its own microbial diversity, and does it support gut microbiome diversity. The evidence shows why each must be judged from practice or measurement and not from an organic label, since organic and conventional systems overlap on tillage, land use, pollinator support and, for the gut, the data do not separate them. It also shows how thin the product-level data are: no tool scores these questions, and most of the science is small or indirect. SFI should therefore show these ratings as inferred or missing until measured, treat the microbiome and plant dimensions as research-grade, and use the apple comparison as a first measurement study. That study, together with the soil health section, gives the proposal a concrete and fundable core.

---

## References

### A. Scientific literature (full details available unless noted)

1. Marco ML, Hutkins R, Hill C, Fulgoni VL, Cifelli CJ, Gahche J, Slavin JL, Merenstein D, Tancredi DJ, Sanders ME. A classification system for defining and estimating dietary intake of live microbes in US adults and children. *J Nutr* 2022;152(7):1729-1736. doi:[10.1093/jn/nxac074](https://doi.org/10.1093/jn/nxac074). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC9258558).
2. Carlino N, Blanco-Míguez A, Punčochář M, et al. Unexplored microbial diversity from 2,500 food metagenomes and links with the human microbiome. *Cell* 2024;187(20):5775-5795. doi:[10.1016/j.cell.2024.07.039](https://doi.org/10.1016/j.cell.2024.07.039). [PubMed](https://pubmed.ncbi.nlm.nih.gov/39214080/).
3. Wassermann B, Müller H, Berg G. An apple a day: which bacteria do we eat with organic and conventional apples? *Front Microbiol* 2019;10:1629. doi:[10.3389/fmicb.2019.01629](https://doi.org/10.3389/fmicb.2019.01629). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6667679).
4. The influence of long-term storage on the epiphytic microbiome of postharvest apples and on *Penicillium expansum* occurrence and patulin accumulation. *Toxins* 2024;16(2):102. doi:[10.3390/toxins16020102](https://doi.org/10.3390/toxins16020102). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10891703).
5. Barański M, Średnicka-Tober D, Volakakis N, et al. Higher antioxidant and lower cadmium concentrations and lower incidence of pesticide residues in organically grown crops: a systematic literature review and meta-analyses. *Br J Nutr* 2014;112(5):794-811. doi:[10.1017/S0007114514001366](https://doi.org/10.1017/S0007114514001366). [PubMed](https://pubmed.ncbi.nlm.nih.gov/24968103/).
6. Impact of storage controlled atmosphere on the apple phenolic acids, flavonoids, and anthocyanins and antioxidant activity in vitro. *Plants* 2022;11(2):201. doi:[10.3390/plants11020201](https://doi.org/10.3390/plants11020201). [Full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8781301/).
7. The effect of storage conditions on the content of molecules in *Malus domestica* 'Chopin' cv. and their in vitro antioxidant activity. *Molecules* 2022. [Full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9610424/).
8. Storage of fruits and vegetables in refrigerator increases their phenolic acids but decreases the total phenolics, anthocyanins and vitamin C. *Antioxidants* 2017;6(3):59. doi:[10.3390/antiox6030059](https://doi.org/10.3390/antiox6030059). [Full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5618087/).
9. Effect of 1-methylcyclopropene on vitamin C, polyphenols and chlorogenic acid in apples after 6 months of storage (Honeygold, Idared, Szampion). [PDF](https://yadda.icm.edu.pl/yadda/element/bwmeta1.element.agro-a53711b5-8925-43b4-83ed-e5aa384d40ff/c/12-12a_nagowek.pdf). Title, journal and parameter wording to be confirmed.
10. Ultra-processed foods: a narrative review of the impact on the human gut microbiome and variations in classification methods. *Nutrients* 2024;16(11):1738. doi:[10.3390/nu16111738](https://doi.org/10.3390/nu16111738). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11174918/).
11. Rondinella D, Raoul PC, Valeriani E, et al. The detrimental impact of ultra-processed foods on the human gut microbiome and gut barrier. *Nutrients* 2025;17(5):859. doi:[10.3390/nu17050859](https://doi.org/10.3390/nu17050859). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11901572/).
12. Ultra-processed food and gut microbiota: do additives affect eubiosis? A narrative review. *Nutrients* 2025;17(1):2. doi:[10.3390/nu17010002](https://doi.org/10.3390/nu17010002). [Full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11723215/).
13. Ultra-processed foods, gut microbiota, and inflammatory bowel disease: a critical review of emerging evidence. *Nutrients* 2025;17(16):2677. doi:[10.3390/nu17162677](https://doi.org/10.3390/nu17162677). [Full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12389707/).
14. Kase BE, et al. The development and evaluation of a literature-based dietary index for gut microbiota. *Nutrients* 2024;16(7):1045. doi:[10.3390/nu16071045](https://doi.org/10.3390/nu16071045). [PubMed](https://pubmed.ncbi.nlm.nih.gov/38613077/).
15. Lehmann J, Bossio DA, Kögel-Knabner I, Rillig MC. The concept and future prospects of soil health. *Nat Rev Earth Environ* 2020;1:544-553. doi:[10.1038/s43017-020-0080-8](https://doi.org/10.1038/s43017-020-0080-8). [Open text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7116140).
16. National Academies of Sciences, Engineering, and Medicine. *Exploring Linkages Between Soil Health and Human Health*. Washington, DC: National Academies Press; 2024. doi:[10.17226/27459](https://doi.org/10.17226/27459). [Chapter 4, impacts of agricultural management practices on soil health](https://www.nationalacademies.org/read/27459/chapter/6).
17. Hashemi F, et al. Meta-analysis of the environmental impacts of organic versus conventional farming (100 assessments). *Commun Earth Environ* 2024. Title and details to be confirmed; read through the [Our World in Data summary](https://ourworldindata.org/is-organic-farming-better-for-the-environment-than-conventional-farming).
18. Clark M, Tilman D. Comparative analysis of environmental impacts of agricultural production systems, agricultural input efficiency, and food choice. *Environ Res Lett* 2017. Details to be confirmed; read through the [Our World in Data summary](https://ourworldindata.org/is-organic-agriculture-better-for-the-environment).
19. Dalin C, Wada Y, Kastner T, Puma MJ. Groundwater depletion embedded in international food trade. *Nature* 2017;543:700-704. doi:[10.1038/nature21403](https://doi.org/10.1038/nature21403). [Open record](https://pure.iiasa.ac.at/id/eprint/14499/).
20. Khoury CK, Brush S, Costich DE, et al. Crop genetic erosion: understanding and responding to loss of crop diversity. *New Phytol* 2022;233(1):84-118. doi:[10.1111/nph.17733](https://doi.org/10.1111/nph.17733). [PubMed](https://www.pubmed.gov/34515358/).
21. van de Wouw M, Kik C, van Hintum T, van Treuren R, Visser B. Genetic erosion in crops: concept, research results and challenges. *Plant Genet Resour* 2010;8(1):1. doi:[10.1017/S1479262109990062](https://doi.org/10.1017/S1479262109990062). [Record](https://www.gov.uk/dfid-research-outputs/genetic-erosion-in-crops-concept-research-results-and-challenges).
22. Aoun M. Unlocking heirloom diversity: a pathway to bridging global challenges in modern apple cultivation (mini review). *Front Hortic* 2024;2:1268970. doi:[10.3389/fhort.2023.1268970](https://doi.org/10.3389/fhort.2023.1268970). [Full text](https://www.frontiersin.org/journals/horticulture/articles/10.3389/fhort.2023.1268970/full).
23. Eeraerts M, Osterman J, Batáry P, Klein A-M, et al. Global synthesis of apple pollination research highlights general pollen limitation and positive contributions of wild bees compared to honeybees. *J Appl Ecol* 2025. doi:[10.1111/1365-2664.70155](https://doi.org/10.1111/1365-2664.70155). [Record](https://publications.jrc.ec.europa.eu/repository/handle/JRC141303).
24. Hulsmans E, Daelemans R, Cuypers V, et al. Cascading effects of management and landscape on insect pollinators, pollination services and yield in apple orchards. *Agric Ecosyst Environ* 2023. [Record](https://hal.inrae.fr/hal-04200940).
25. Effects of commercial apple varieties on human gut microbiota composition and metabolic output using an in vitro colonic model. *Nutrients* 2017;9(6):533. doi:[10.3390/nu9060533](https://doi.org/10.3390/nu9060533). [PubMed](https://pubmed.ncbi.nlm.nih.gov/28538678/).
26. Barnett MPG, Young W, Armstrong K, et al. A polyphenol enriched variety of apple alters circulating immune cell gene expression and faecal microbiota composition in healthy adults: a randomized controlled trial. *Nutrients* 2021;13(4):1092. doi:[10.3390/nu13041092](https://doi.org/10.3390/nu13041092). [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8065949).
27. Bowel habits, faecal microbiota and faecal bile acid composition of healthy adults consuming fruit pomace fibres: two-arm, randomised, double-blinded, placebo-controlled trials. *Br J Nutr* 2022. [Record](https://www.cambridge.org/core/product/90DBA560250B1E0B038220F27D262CE7/core-reader). Authors to be added.
28. Apples and cardiovascular health: is the gut microbiota a core consideration? *Nutrients* 2015;7(6):3959-3998. doi:[10.3390/nu7063959](https://doi.org/10.3390/nu7063959). [Table of study results](https://pmc.ncbi.nlm.nih.gov/articles/PMC4488768/table/nutrients-07-03959-t002).
29. Potential health benefits of a diet rich in organic fruit and vegetables versus a diet based on conventional produce: a systematic review. *Nutr Rev* 2025;83(3):e1101-e1114. doi:[10.1093/nutrit/nuae104](https://doi.org/10.1093/nutrit/nuae104). [PubMed](https://pubmed.ncbi.nlm.nih.gov/39101594/).
30. Effects of Italian Mediterranean organic diet on the gut microbiota: a pilot comparative study with conventional products and free diet. *Microorganisms* 2025;13(7):1694. doi:[10.3390/microorganisms13071694](https://doi.org/10.3390/microorganisms13071694). [Full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12298657/).
31. Ye C, Wu Q, Wang Z, Zhang C. Pesticide residues, gut microbiota, and gastrointestinal outcomes: a scoping review of human evidence. *Compr Rev Food Sci Food Saf* 2026. doi:[10.1111/1541-4337.70622](https://doi.org/10.1111/1541-4337.70622). [Full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC13500746/).
32. Mesnage R, et al. Pesticide biomonitoring and gut microbiome association study in the TwinsUK registry. *Environ Health* 2022. doi:[10.1186/s12940-022-00860-0](https://doi.org/10.1186/s12940-022-00860-0). [Link](https://link.springer.com/doi/10.1186/s12940-022-00860-0). Exact title to be confirmed.
33. Salutogenesis and nutrition: systematic review of sense of coherence and eating behaviour. [PubMed](https://pubmed.ncbi.nlm.nih.gov/34693902/); framework paper in *Am J Health Promot* ([link](https://journals.sagepub.com/doi/full/10.4278/ajhp.140127-CIT-46)); sense of coherence synthesis ([link](https://pmc.ncbi.nlm.nih.gov/articles/PMC2563977)).

### B. Scientific literature cited from earlier research rounds (bibliographic details to be completed before publication)

These were read from abstracts and open texts. Titles, authors and years should be added from the linked records.

34. Nutri-Score criterion validation review of 29 studies. [Oxford record](https://www.phc.ox.ac.uk/publication/1553245).
35. Nutri-Score profile and mortality, EPIC cohort. [Cambridge repository](https://www.repository.cam.ac.uk/items/9bd3b76f-875c-4709-9680-c5ad5e48669e).
36. Food Compass validation in US adults. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9681774).
37. Nutrient profile systems, validation and calibration review (2026). [Record](https://research.unipd.it/handle/11577/3581684).
38. Ultra-processed food and health outcomes, umbrella review. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10899807).
39. NOVA classification reproducibility. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13402793); ultra-processed food and cancer certainty. [PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC13763042/).
40. European food LCA labels, methodological comparison. [Wageningen](https://edepot.wur.nl/704940).
41. Regenerative agriculture literature review. [Groningen](https://rug.nl/rudolf-agricola-school/research/sustainable-landscapes-and-regions/final-report-regenerative-agriculture-lit-review-18-09-24-with-ms-1-1.pdf); [Frontiers in Nutrition 2025](https://www.frontiersin.org/articles/10.3389/fnut.2025.1638507/full).
42. Social life cycle assessment of food. [Springer](https://link.springer.com/article/10.1007/s44498-026-00081-5).
43. Combined nutrition and environment indices, systematic review. [PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0346150).
44. Composite environmental indices, rickety rankings. [PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10720475/).
45. Indices for measurement of sustainable diets, scoping review. [PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10732454/).
46. Dual health and environment labels, scoping review. [Leuphana](https://pubdata.leuphana.de/bitstreams/87f56088-1341-4f86-8ce2-f121fd9b4195/download).
47. Joint Nutri-Score and Eco-Score label trial, Belgium. [Preprint record](https://econpapers.repec.org/RePEc:osf:osfxxx:evzyf).
48. Environmental labels, Australian experiment. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13699170/).
49. Nutritional and environmental labels, German consumer study. [ScienceDirect](https://www.sciencedirect.com/science/article/pii/S266615432600654X).
50. Food scanner apps versus front-of-pack labels. [ScienceDirect](https://www.sciencedirect.com/science/article/pii/S019566632400374X).
51. Environmental sustainability labels, systematic review and meta-analysis. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8384304); [willingness-to-pay meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8398923); [real-setting effects](https://pmc.ncbi.nlm.nih.gov/articles/PMC10489983/); [further review](https://www.cambridge.org/core/product/D9D3DDD6913BD7218DCFBFB7DB663EEC/core-reader).
52. Food barcode scanner use and orthorexia in women. *Acta Psychologica* 2024. [Record](https://doaj.org/article/dc0c228d0d8e4a61b07228b7491a6498).
53. Mobile food tracking apps and disordered eating, longitudinal study. [PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11556259/).
54. Diet apps and eating-disorder behaviours, qualitative study. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8485346).
55. Reliability of nutrition databases behind diet apps. [Record](https://agris.fao.org/search/en/records/65de4cd56eef00c2cea04b01).
56. Open food data and the FoodRepo experience. *Front Nutr* 2018. [Full text](https://frontiersin.org/article/10.3389/fnut.2018.00057/full).
57. EAT-Lancet Commission 2025 on healthy, sustainable and just food systems. [EAT Forum summary](https://eatforum.org/update/eat-lancet-commission-warns-food-systems-breach-planetary-limits/).
58. Mancini et al. 2023, social footprint of food. [PDF](https://cris.unibo.it/retrieve/beb83223-ac54-417d-bba8-2fcf11a2e388/Social%20Footprint%201_Mancini%20et%20al%202023.pdf).
