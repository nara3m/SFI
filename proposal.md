# Project Proposal: The Salutogenic Food Index (SFI)

**An Open, Evidence-based Data Foundation for Farm-to-Product Food Evaluation**

**Requested Funding:** €50,000 | **Duration:** 12 Months | **Scope:** Open Data Model, 200-Product German Knowledge Base, Web Prototype and Coverage Evaluation

---

## 1. Executive Summary and Context

Walk down any German supermarket aisle today and you can watch a quiet contradiction play out. A shopper picks up a heavily processed product stamped with a reassuring green Nutri-Score A, then scans it with a popular smartphone app that flags an additive while saying nothing about how the ingredients were grown. Next to it sits an organic staple that carries a trusted seal, even though the farm behind it may rely on frequent tillage or draw from depleted regional groundwater. Consumers are surrounded by scores, apps and seals, yet they remain blind to the biological reality of their food.

For the past decade, food evaluation tried to solve complexity by flattening it into narrow proxies. Nutrient-based labels like Nutri-Score, backed by a [review of 29 validation studies](https://www.phc.ox.ac.uk/publication/1553245) and broader frameworks like [Food Compass, validated in 47,999 US adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC9681774), taught consumers to track sugar, salt and fat. Consumer demand for this clarity is undeniable: [Yuka alone reports 85 million users](https://yuka.io/wp-content/uploads/Presskit-Yuka.pdf) and more than ten AI-driven food scanners have entered the market. Yet in our review of roughly 35 apps, platforms and labels, not a single consumer tool evaluates soil health, plant resilience or microbial quality at the product level. Business platforms that approach this depth are sold exclusively to corporate procurement teams, leaving shoppers and public kitchens locked out.

Relying on existing eco-labels does not close this gap. As a [2024 report by the US National Academies](https://www.nationalacademies.org/read/27459/chapter/6) highlights, farming practice matters more than certification status: an organic farm can till intensively while a conventional neighbor practices conservation tillage. A [meta-analysis of 100 assessments](https://ourworldindata.org/is-organic-farming-better-for-the-environment-than-conventional-farming) found no significant per-kilogram advantage for organic farming in greenhouse gases, acidification or eutrophication, alongside higher land use. Similarly, roughly [11 percent of non-renewable groundwater used for irrigation is embedded in traded crops](https://www.nasa.gov/science-research/earth-science/nasa-university-study-finds-11-percent-of-disappearing-groundwater-used-to-grow-internationally-traded-food/), a function of crop and geography rather than a label. Meanwhile, European soils continue to degrade through [erosion, compaction and loss of organic matter and biodiversity](https://www.mdpi.com/2077-0472/15/9/998/xml), prompting new policy momentum under the [EU Soil Strategy and proposed Soil Monitoring Law](https://www.frontiersin.org/journals/soil-science/articles/10.3389/fsoil.2025.1549290/epub).

The market itself offers a sobering lesson on why rushing to build another consumer app fails. [inoqo discontinued its consumer app](https://www.inoqo.com/blog/inoqo-secures-7-figure-funding-fueling-the-future-of-food-impact-assessments) to focus on B2B impact infrastructure and [Yuka had to prevail on appeal](https://www.foodtimes.eu/?p=81535) against industry legal challenges. Attempting to score complex ecological and biological qualities without an auditable, scientifically defensible data layer creates two immediate failures: statistical guesses get laundered into authoritative-looking scores and legal liability overwhelms consumer platforms.

**The Salutogenic Food Index (SFI)** addresses this bottleneck at its root. Rather than launching a premature mass-market app that hides uncertainty behind a single letter grade, this twelve-month, €50,000 project builds and stress-tests the **open, evidence-graded data foundation** required to make farm-level and biological qualities visible at the product level. Our central research question is concrete: *how far can open public data, transparent domain rules and human-audited AI go in making soil, water and biological qualities visible on everyday German supermarket products?*

---

## 2. Scientific Vision and Architecture

The goal of SFI is not to invent a black-box score that dictates what people should eat. The vision is a contestable, unbundled layer of food intelligence that rewards regenerative stewardship, respects scientific boundaries and makes uncertainty visible.

### The Provenance Core: Verified, Inferred or Missing
A barcode does not identify a field. Because commingled supply chains make farm-level traceability rare today, SFI embeds epistemological honesty directly into its data schema. Every single indicator on every product is stored and displayed under one of three strict evidence classes:

* **Verified:** Direct farm records, audited practices (tillage, cover cropping, rotation, irrigation source) or product-linked certifications.
* **Inferred:** Crop and origin mapped to public soil, climate and water datasets, displayed transparently as an estimate alongside the exact rule that produced it.
* **Missing:** Unverifiable or absent data, explicitly rendered as unknown and **never** penalized or averaged into a good-or-bad score.

By refusing to score gaps, SFI avoids punishing smallholder farms that lack audit budgets while turning data coverage itself into a measurable, publishable finding.

### Unbundled Dimensions and Scientific Guardrails
SFI organizes its evaluation into three domains: **People** (nutrition, processing and handling, microbiome), **Farm and Plant** (soil and water preservation, plant health and biodiversity) and **Place and Society** (ecological footprint, regionality and seasonality, social responsibility). Unlike harm-only labels, SFI explicitly credits positive regenerative contributions, such as rebuilding topsoil, preserving genetic diversity and fair labor practices.

Four themes extend beyond existing consumer scores, each bounded by strict scientific guardrails:

| Theme | Core Question | Scientific Basis & Guardrail |
| :--- | :--- | :--- |
| **Soil and water** | Do practices protect soil structure and groundwater? | [Practice decides, not the label](https://www.nationalacademies.org/read/27459/chapter/6). Accounts for context dependency, including cases where [reduced tillage lowers yields or soil carbon](https://www.nature.com/articles/s43017-020-0080-8) alongside proven benefits of [conservation tillage, cover crops and rotation](https://mdpi.com/2077-0472/14/12/2114). |
| **Plant health** | Are genetic diversity and pollination kept intact? | Grounded in [crop genetic erosion research](https://www.pubmed.gov/34515358/), where evidence is mixed and requires regional context. |
| **Own microbiome** | Does the product preserve its native live microbes? | Inferred from food category and processing rules using [live-microbe food classifications](https://pmc.ncbi.nlm.nih.gov/articles/PMC9258558); flagged strictly as *research-grade*. |
| **Gut effect** | Does it support gut microbial diversity? | Bounded to [diet-level indices](https://pubmed.ncbi.nlm.nih.gov/38613077/). Because no product-level causal measurements exist, SFI never makes deterministic gut-health claims. |

Crucially, no product receives an automatic bonus for being organic or regional. A [2025 systematic review](https://pubmed.ncbi.nlm.nih.gov/39101594/) could not conclude that an organic fruit and vegetable diet is inherently healthier and [literature reviews of regenerative farming](https://rug.nl/rudolf-agricola-school/research/sustainable-landscapes-and-regions/final-report-regenerative-agriculture-lit-review-18-09-24-with-ms-1-1.pdf) show improved soil and plant quality without yet proving direct human health outcomes. SFI treats labels as one verified input among many, never as a shortcut.

---

## 3. Implementation Plan

Rather than attempting a full-market rollout, the project executes across four overlapping phases governed by explicit gate criteria. In this architecture, **AI proposes and humans decide**: language and vision models extract label text, match products across public databases and propose inferred values, while human curators define every rule and verify every inferred entry.

| Phase | Timeline | Core Scope & Deliverables | Gate Criteria to Advance |
| :--- | :--- | :--- | :--- |
| **Phase 1: Data Audit & Thin Core Model** | Months 1 to 3 | Audit public product, LCA, certification and soil/water datasets; establish a unified license registry; design the open provenance schema (value, evidence class, source, timestamp). | Signed license compliance registry (including ODbL share-alike duties); finalized open schema reviewed by domain advisors. |
| **Phase 2: Rule Set & 200-Product Curation** | Months 3 to 8 | Author open scoring rules per dimension; deploy AI-assisted extraction and matching; manually curate ~200 products across 2 to 3 German retail categories. | 100% human verification of all AI-proposed inferences; inter-curator agreement protocol established across two independent reviewers. |
| **Phase 3: Evidence-Marked Web Prototype** | Months 5 to 10 | Build a lightweight mobile web app displaying unbundled profiles and explicit *Verified / Inferred / Missing* badges, paired with a public methodology page. | Ethics review passed (zero calorie tracking, zero single good/bad verdict); transparent display of rules and uncertainty verified in usability pre-tests. |
| **Phase 4: Evaluation & Open Release** | Months 9 to 12 | Measure indicator coverage by evidence class, inter-curator agreement and divergence from Nutri-Score, Green-Score and Yuka; run comprehension tests with consumers and one canteen or retailer; publish open code, rules, dataset and legal opinion. | Completed coverage and agreement report; independent legal opinion on EU AI Act and German sustainability-claim compliance; open repository live. |

---

## 4. Governance, Compliance and Risk Mitigation

Operating at the intersection of food law, environmental claims and AI requires treating governance as a core design constraint from month one, not an afterthought.

* **Data Sparsity and Quality:** [Open food data is best-effort](https://wiki.openfoodfacts.org/Quality) and farm-level records will frequently be absent. SFI mitigates this by never scoring missing fields, reporting coverage rates transparently and positioning the coverage gap itself as an actionable roadmap for future agricultural data collection.
* **Licensing and IP Clarity:** Public sources such as [Open Food Facts carry attribution and share-alike obligations](https://wiki.openfoodfacts.org/ODBL_License). We maintain a single license ledger from Phase 1 and formalize IP ownership with the host institution in writing before publishing.
* **Regulatory Compliance (EmpCo & EU AI Act):** Germany's stricter law on sustainability claims took effect on [27 September 2026](https://www.ihk.de/koblenz/unternehmensservice/umwelt-nachhaltigkeit/aktuelles-und-termine/aktuelles/empco-richtlinie-7143098) and the EU AI Act's [transparency obligations have applied since 2 August 2026](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force). To remain fully compliant, SFI launches strictly as a research demonstrator, publishes all methods and weights openly, avoids regulated health claims and secures an independent legal opinion prior to any public release.
* **User Well-Being:** Because [food scanner apps correlate with orthorexia](https://doaj.org/article/dc0c228d0d8e4a61b07228b7491a6498), the interface excludes calorie counting and avoids reductive "good vs. bad" verdicts, undergoing a dedicated UX ethics review in Phase 3.

---

## 5. Budget Estimate

| Cost Category | Amount (€) | Purpose |
| :--- | :---: | :--- |
| Project staff (data science, web development) | 25,000 | Schema architecture, AI extraction pipeline, mobile web prototype |
| Data curation support (student assistants) | 9,000 | Manual verification and dual-curator auditing of ~200 products |
| Expert review of indicators | 2,500 | External scientific review of soil, plant and microbiome rules |
| Consumer and institutional user tests | 2,500 | Comprehension and utility testing with shoppers and one canteen/retailer |
| AI tooling and compute | 2,000 | Model APIs for label parsing and cross-database entity matching |
| Data licenses and hosting | 2,000 | Dataset access, open repository and prototype hosting |
| Legal check on labeling and AI rules | 2,000 | Formal legal opinion on German EmpCo and EU AI Act compliance |
| Dissemination and contingency | 5,000 | Open-access method paper, workshops and project buffer |
| **Total** | **50,000** | *Planning estimate over 12 months* |

---

## 6. Impact 

If this project succeeds, the outcome is not merely another food app, but a new standard of honesty for how food systems communicate value. At the end of twelve months, the German and European food ecosystem will have an open, licensed data model, a 200-product benchmark dataset, a working research prototype, a formal legal assessment and the first empirical map of where public food data succeeds and where it breaks down.

That empirical map unlocks two clear follow-on pathways: a research-driven expansion supported by programs such as [DBU project funding for sustainable nutrition](https://www.dbu.de/en/promotion/project-funding/funding-topics/sustainable-nutrition-and-food-production/) and a venture or transfer track via [EXIST](https://exist.de/programm/gruendungsstipendium/) through the host institution. More importantly, it lays the groundwork for a future where a canteen manager can source regional, soil-preserving staples with confidence, a farmer who rebuilds topsoil is no longer invisible behind a generic barcode and a shopper can see—clearly and honestly—what is verified, what is estimated and what the food industry still needs to reveal.

---

## References

1. Lehmann J, Bossio DA, Kögel-Knabner I, Rillig MC. The concept and future prospects of soil health. *Nat Rev Earth Environ* 2020;1:544-553. [doi:10.1038/s43017-020-0080-8](https://doi.org/10.1038/s43017-020-0080-8)
2. National Academies of Sciences, Engineering and Medicine. *Exploring Linkages Between Soil Health and Human Health*. 2024. [doi:10.17226/27459](https://doi.org/10.17226/27459)
3. Dalin C, Wada Y, Kastner T, Puma MJ. Groundwater depletion embedded in international food trade. *Nature* 2017;543:700-704. [doi:10.1038/nature21403](https://doi.org/10.1038/nature21403)
4. Hashemi F, et al. Organic versus conventional farming, meta-analysis of 100 assessments. *Commun Earth Environ* 2024, read via an [Our World in Data summary](https://ourworldindata.org/is-organic-farming-better-for-the-environment-than-conventional-farming).
5. Khoury CK, et al. Crop genetic erosion: understanding and responding to loss of crop diversity. *New Phytol* 2022;233(1):84-118. [doi:10.1111/nph.17733](https://doi.org/10.1111/nph.17733)
6. Marco ML, et al. A classification system for dietary intake of live microbes. *J Nutr* 2022;152(7):1729-1736. [doi:10.1093/jn/nxac074](https://doi.org/10.1093/jn/nxac074)
7. Kase BE, et al. A literature-based dietary index for gut microbiota. *Nutrients* 2024;16(7):1045. [doi:10.3390/nu16071045](https://doi.org/10.3390/nu16071045)
8. Organic versus conventional fruit and vegetable diets, systematic review. *Nutr Rev* 2025;83(3):e1101-e1114. [doi:10.1093/nutrit/nuae104](https://doi.org/10.1093/nutrit/nuae104)