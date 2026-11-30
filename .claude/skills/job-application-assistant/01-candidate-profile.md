---
framework_version: 1.1.1
---

# Candidate Profile

<!-- Populated by /setup Path A on 2026-10-29 from documents/ (7 CVs, LinkedIn export, MSc Record of
Achievement, experience certificate, recommendation letter, 4 past cover letters). Facts below were
cross-referenced and confirmed by the candidate. -->

## Identity
- **Name:** Dipanshu Singh
- **Location:** Berlin, Germany
- **Phone:** +49 176 25846714
- **Email:** dipdhrusingh@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/dipanshu-s-b94384174
- **GitHub:** https://github.com/dipdhru
- **Status:** MSc graduate (Nov 2025), looking for a full-time analyst role in Germany.
- **Work permit:** German residence permit, Aufenthaltserlaubnis **§20 AufenthG (job search after studies)**, valid until **27.05.2027** (both confirmed by the candidate 2026-11-17). This permit allows work in Germany while job searching and converts to a work permit / EU Blue Card with a qualifying job offer. It does **not** allow working in other Schengen countries. In letters, the candidate can say he already holds a German residence permit that allows him to work (no visa needed to start); never claim a Blue Card or permanent residence.
- **Constraints:** Lives in Berlin, but open to roles anywhere in Germany, including relocating within Germany (confirmed by the candidate 2026-11-17). Remote roles based in Germany also fit. Outside Germany: not stated, so treat as a FLAG and ask.

### Languages
<!-- Every language you can work in professionally, with your honest level. Used by the
Language Gate in 04-job-evaluation.md and by job-scraper/search-queries.md's query-language
generation. Omit any language you don't actually work in - an undeclared language is treated as
a hard no, not a gap to smooth over. -->

| Language | Level | Notes |
|----------|-------|-------|
| English | Fluent (LinkedIn: Full Professional) | Working language for all past roles and the MSc |
| German | B1.1 (course level); **A2 for job matching** | Actively learning. CVs and letters still state B1.1. For job matching, the candidate asked (2026-11-17) to be treated as A2 because he is not yet confident working in German: only roles needing no German, or German at A2 at most, count as a language PASS. |
| Hindi | Native | From LinkedIn |

## Education

| Degree | Period | Institution | Key Topics |
|--------|--------|-------------|------------|
| MSc Data Science, AI and Digital Business | Sep 2024 - Nov 2025 (degree awarded 09 Nov 2025) | Gisma University of Applied Sciences, Berlin | Intro to AI & ML, AI and Applications, Methods of Prediction, Big Data Analytics, Research Methods and Scientific Work, Project Management, Digital Marketing and Analytics, Innovation Management and Digital Transformation, Behavioral Competencies in Virtual Teams |
| B.Tech Mechanical Engineering | 2017 - 2021 | Maharshi Dayanand University (MDU), Rohtak, India | |

- **MSc thesis:** "Integrating ICU Patient Vitals and Clinical Notes Using a Bimodal Transformer Framework to Predict Critical Outcomes More Accurately Than Unimodal Models"
  - **Source:** the submitted thesis PDF (~/Documents/GISMA/Thesis/), read 2026-11-13. All figures below are as reported in Chapter 4.
  - **Data:** MIMIC-IV critical-care database; final cohort 10,000 ICU patients; 92% had both structured data (vitals, labs) and clinical notes (median 12 notes per patient). In-hospital mortality 14.8%, median ICU stay 3.4 days.
  - **Method:** missing-value imputation, scaling and note cleaning (Word2Vec, GloVe, ClinicalBERT embeddings); time-aligned structured events with notes; bimodal transformer with attention-based fusion. Patient-level splits, cross-validation, DeLong's test.
  - **Baselines:** APACHE II (AUROC 0.71), SOFA (0.73), logistic regression (0.75), random forest (0.78), XGBoost (0.80, F1 0.72), CNN (0.81), ClinicalBERT on notes only (0.82), LSTM on vitals/labs only (0.83).
  - **Results:** mortality AUROC 0.88 and F1 0.78, significantly better than the unimodal models (DeLong p < 0.01). Length of stay MAE 1.9 days / RMSE 2.8 (vs LSTM 2.3 / 3.4). Organ failure AUROC 0.86 AKI, 0.84 ARDS, 0.85 septic shock (vs about 0.79-0.81 unimodal). Attention maps showed labs (creatinine, lactate) and note phrases ("renal replacement therapy", "ventilatory support") contributed complementary signal.
  - **Stated limitations (use these honestly):** single-centre data, retrospective only (no prospective/clinical validation), uneven note quality, transformer compute cost.
  - **Dataset version:** MIMIC-IV (confirmed by the candidate 2026-11-13). The thesis text also says "MIMIC-III" in places; that is a writing error, so always write MIMIC-IV.
  - **Supervisor and defense:** Prof. Dr. Reza Babaei; defended 7 Oct 2025 *(Thesis Defense Presentation)*
  - **Architecture (defense slides):** dual-branch transformer: structured branch (standardisation, one-hot encoding) and text branch (BERT embeddings), attention-based fusion layer, Dense-128 -> Dropout -> Dense-64 output heads. KNN and SVM appear only as related work, not as models he ran.
  - **AUROC resolved (candidate, 2026-11-17):** the correct mortality AUROC is 0.88, as in the submitted thesis. The defense slides' 'AUC ROC 0.93' is not to be used anywhere.
- **MSc result:** Complete, 60/60 credits, overall grade 2.5 (German scale). **Do not show the grade on CVs** (candidate's choice). Strongest modules: Project Management (98), Research Methods (94), Big Data Analytics (93), Behavioral Competencies in Virtual Teams (91, highest mark in the module per Dr Markert).

## Professional Experience

### Working Student - Operations & Customer Analytics - Ma'Loa Franchise GmbH (Apr 2025 - Oct 2025)
Berlin, Germany (part-time, alongside the full-time MSc)
- Analyzed sales patterns, peak-hour demand and customer behavior to support staffing, resource allocation and operational efficiency
- Supported daily operations in a high-volume, fast-paced, multilingual service environment using data tracking and performance metrics

### Associate Manager - Customer Success - Assistive (1Systems SaaS Pvt. Ltd.) (Oct 2021 - Jul 2024)
Gurugram, India
<!-- Official title per the experience certificate. CVs may use the descriptor "Analytics & BI - Product
Execution" as a subtitle, but the official title must stay visible: German employers compare against the
Arbeitszeugnis. Start date is 1 Oct 2021 (certificate); older CVs say Aug 2021 and LinkedIn says Sep 2021. -->
Assistive is a B2B SaaS start-up building sales force automation and CRM products; clients spanned FMCG, retail, merchandising, CRM and payroll companies.
- Led 30+ enterprise software implementations as the single point of contact for clients including Acer, Apple, Godrej and Reliance
- Designed and executed SQL queries (PostgreSQL) on product usage data for 25+ enterprise clients across 100K+ monthly active users, tracking adoption, engagement and client health
- Built 25+ BI dashboards in Qlik Sense (attendance, time spent per visit, sales performance, merchandising tracking, audits) and presented them to C-level stakeholders
  - **Wording rule (approved by the candidate 2026-11-17):** write "field-force merchandising" (in-store merchandising compliance tracked by field sales teams for retail and FMCG clients), never plain "merchandising" in fashion or retail applications. It is not fashion buying or merchandise planning. Interview answer: "In-store merchandising compliance for FMCG and retail clients, not buying or planning."
- Taught himself Qlik Sense and advanced Excel in about one month when the team was short on analysts, then handled client dashboard requests on his own (confirmed by the experience certificate)
- Automated scheduled report generation and distribution with Qlik NPrinting, cutting manual reporting time by 70%
- Improved product adoption by ~10% quarter-on-quarter through cohort analysis, behavioral segmentation and KPI-driven recommendations to product teams; noticed falling portal usage, met the client to find out why, and proposed a fix
- Flagged at-risk clients with churn prediction models and usage-pattern analysis, contributing to a 20% reduction in customer churn (analytical models, **not deployed to production**)
- Contributed to a ~15% quarterly revenue uplift through feature-usage analysis and optimization recommendations adopted by product leadership
- Worked with engineering on data quality, new tracking events and ETL pipelines; took part in weekly product reviews
- Key member of the team that migrated reporting from Qlik Sense to Amazon S3 and Power BI; reviewed the queries behind every dashboard so clients saw the same numbers after the switch
- Pitched the product to clients, trained end users in the field, and created new use cases that widened the client portfolio

### Intern - Technical & Data Analysis - Applied Techno Products Pvt. Ltd. (Apr 2021 - Jul 2021)
Gurugram, India
- Analyzed technical specifications and pricing data for 100+ industrial products
- Supported tender evaluation and quotation creation for 20+ enterprise clients (e.g. Siemens, Adani Group)
- Worked with structured and semi-structured data to support procurement decisions

### Intern - Supply Chain & Operations Analytics - Flipkart (Oct 2020 - Nov 2020)
Gurugram, India
- Tracked inventory and demand data for 20+ SKUs in a high-volume warehouse
- Supported fulfillment operations covering 250+ deliveries to 100+ customers; analyzed workflows from inbound logistics to last-mile delivery

<!-- Excluded at the candidate's request: a MAT Digital internship mentioned in one past cover letter.
Do not use it in any CV or cover letter. -->

## Independent Projects
<!-- Projects outside of employment: freelance, open source, personal -->
<!-- The two entries below were added 2026-11-12 from the candidate's own GitHub READMEs, confirmed by the candidate.
berlin-temperature-forecasting is a SEPARATE project, not the MSc thesis (its README wrongly calls it the thesis code;
the thesis is the ICU bimodal transformer listed under Education). -->
- **Berlin Temperature Forecasting** (GitHub: dipdhru/berlin-temperature-forecasting, live Streamlit app): compares a Bidirectional LSTM, a Transformer and Prophet for 1-7 day forecasts of Berlin's daily mean temperature against two naive baselines (persistence, seasonal naive), under a strict leakage-controlled rolling-origin evaluation over 44 weekly, non-overlapping forecasts. Open-Meteo/ERA5 data 2021-2026, 10 daily variables plus day-of-year sin/cos; 30-day input window with direct 7-day output; Keras Tuner and Prophet config search on validation data only; MAE, RMSE, R², sMAPE, MASE with bootstrap confidence intervals. Results: BiLSTM best overall (MAE 3.10 °C, RMSE 3.83 °C, R² 0.81) but its interval overlaps Prophet's (MAE 3.20 °C); for day 1, persistence beats every model (1.72 °C vs 2.89 °C); the Transformer did not beat the simpler BiLSTM. GitHub Actions CI with 19 pytest tests; the Streamlit app retrains BiLSTM and Prophet daily. Stack: Python, TensorFlow/Keras, Prophet, Streamlit.
- **DataAnalyst AI Agent** (GitHub: dipdhru/DataAnalyst_AI_Agent; learning and portfolio project): text-to-SQL analytics agent that answers plain-English business questions with the SQL, a result table and a chart. Builds a catalog (schema, column profiles, inferred joins, descriptions), runs a tool loop (list_tables, describe_table, run_sql, submit_answer) and re-executes the final SQL before answering. Optional trust check answers each question twice independently and labels it "Double-checked" or "Double-check this". Measured on BIRD Mini-Dev (20 questions, execution accuracy, model gpt-oss-120b): 55-60%; answers labelled double-checked were right 9/11 (82%) vs 11/15 (73%) overall; small sample, one run per setup. Read-only in two layers (read-only connection plus a sqlglot SQL guard allowing a single SELECT). Works with Claude via the Anthropic SDK or OpenAI-compatible APIs (Gemini, Groq, Cerebras, Ollama); Streamlit chat UI, FastAPI API, GitHub Actions CI.
- **AI Automation Risk Analysis using NLP** (GitHub, live demo): analyzed 1000+ job descriptions across 50+ occupations. TF-IDF and SentenceTransformer (all-MiniLM-L6-v2) embeddings, HDBSCAN/K-Means clustering, BERTopic topic modeling. Interactive Streamlit dashboard on Streamlit Cloud with 200+ users.
- **Air Pollution Forecasting with LSTM** (GitHub): multi-layer LSTM (1-3 layers) predicting PM2.5 from historical time series, with lag, rolling-mean, cyclical time and pollution-differential features and hyperparameter tuning. RMSE 0.0656, MAE 0.0392, R² 0.93.
- **Spotify Music Genre Classification using NLP & ML** (GitHub, MSc Big Data Analytics project): lyrics and audio features; compared TF-IDF, Word2Vec and BERT embeddings with K-Means, HDBSCAN and LDA, finding 8 thematic clusters (Silhouette-optimized). BERT + LDA beat TF-IDF on semantic understanding.
- **House Price Prediction with Ensemble ML** (GitHub, live demo): 185K+ property records from 81 Indian cities. Compared Linear Regression, ElasticNet, XGBoost and LightGBM with RandomizedSearchCV. LightGBM performed best and was deployed as a Streamlit app.
<!-- Added by /expand 2026-11-17 from public GitHub READMEs. -->
- **Medical RAG Chatbot** (GitHub: dipdhru/medical_chatbot_rag, live demo; one project, confirmed by the candidate 2026-11-17 - the earlier 'RAG-based Question Answering System with LLaMA' is the first version of it): retrieval-augmented chatbot answering health questions from 16,407 MedQuAD Q&A pairs (9 NIH collections), with cited sources and refusal of out-of-scope questions. e5-base embeddings, FAISS cosine search, similarity threshold, GPT-OSS 20B via Groq, Streamlit live demo. On a held-out benchmark (35 in-scope, 20 out-of-scope lay-language questions): right condition in top 3 for 86% (95% CI 71-94%) vs 43% for a TF-IDF baseline; calibrating the threshold (0.50 to 0.83) raised refused off-topic questions from 0 to 17 of 20 while still answering 35 of 35 in-scope. Stated limits: small, non-clinician-reviewed benchmark; answer faithfulness not measured. *(GitHub - medical_chatbot_rag)* Built with LangChain. Earlier version: end-to-end retrieval-augmented generation pipeline (filtering, chunking, tokenization, embeddings, vector-similarity retrieval, LLaMA generation). Evaluated retrieval with Precision, Recall and MRR and generation with ROUGE, BLEU and BERT Score, automated with the RAGAs framework. Never list the two versions as separate projects.
- **Gendered Rules in Seven Scriptures** (content analysis): collected one core rule text per religion (7 texts), keyword-tagged gender-relevant rules and hand-coded each with a codebook; an independent second coder coded a stratified sample of 200 rules, Cohen's kappa 0.79-0.93. Python pipeline plus pandas/matplotlib explainer notebook. *(GitHub - scripture-gender-rules)*
- **Olist Analytics Agent**: text-to-SQL agent over the Olist Brazilian e-commerce dataset, with retrieval, evaluation, tests and a Streamlit UI. README has no metrics yet, so cite no numbers. *(GitHub - olist-ai-agent)*
- **AAPL Stock Price Prediction (LSTM)**: Keras LSTM predicting next-day closing price from yfinance OHLCV data with engineered technical indicators; evaluated with RMSE, MAE, R2 (no result figures in the README, so cite none). *(GitHub - stock-price-prediction-lstm)*
- **NYC Property Sales EDA**: exploratory data analysis of New York City rolling property sales in pandas. *(GitHub - NY-House-Price-EDA)*
<!-- Excluded at the candidate's request (2026-11-17): walkerIO and waste-management-platform. Do not use either, or React/TypeScript/Supabase/Socket.IO skills, in any CV or letter. -->

## Technical Skills

### Programming & ML
- **SQL** (strong): PostgreSQL; analysis queries, data validation, schema checks
- **Python** (strong for analysis): Pandas, NumPy, scikit-learn, XGBoost, LightGBM
- **ML / NLP** (project and MSc level): LSTM, BERT, Word2Vec, TF-IDF, SentenceTransformer, HDBSCAN, K-Means, LDA, BERTopic, spaCy
- **LLM / RAG** (project level): RAG pipelines, LLaMA, RAGAs, ROUGE/BLEU/BERT Score
- **Currently learning (not yet deployed; never claim as working experience):** LangGraph, Metabase, Looker Studio
- **dbt and Google BigQuery** (confirmed by the candidate 2026-11-21): learned through courses and tutorials only; no project and no employer use. Write "familiar with dbt and Google BigQuery from coursework" or "course level"; never claim built dbt models or production BigQuery work.
- **Git** (confirmed by the candidate 2026-11-21): version control on all portfolio projects on GitHub, including GitHub Actions CI (Berlin Temperature Forecasting, DataAnalyst AI Agent).
- **Never claim:** A/B testing. Older CVs and the LinkedIn "Top Skills" list it, but the candidate confirmed no real A/B tests were run at Assistive. Treat experimentation as a gap.
- **Retrieval & vector search** (project level): FAISS, e5 embeddings, retrieval evaluation (top-k hit rate with confidence intervals), similarity-threshold calibration for out-of-scope refusal *(GitHub - medical_chatbot_rag)*
- **Research methods** (project level): codebook-based hand coding, inter-rater reliability (Cohen's kappa), stratified sampling *(GitHub - scripture-gender-rules)*
- **NLTK** *(GitHub profile README tech stack)*
- **LangChain** (project level, confirmed by the candidate 2026-11-17): used in the Medical RAG Chatbot. Portfolio use only; never claim it at an employer or in production.

### Domain Expertise
- B2B SaaS product analytics: adoption, engagement, cohort, funnel, churn and KPI analysis
- Customer success and client health analytics for enterprise accounts
- Sales force automation / field-force data (visit time, attendance, merchandising, audits)
- Operations analytics: demand, staffing, inventory and fulfillment

### Software & Tools
- BI: Qlik Sense, Qlik NPrinting, Power BI (migration project), Tableau, Excel (advanced), Streamlit
- Data engineering: ETL processes, data cleaning and validation, database design, Amazon S3 (migration project)
- Collaboration: Notion, Slack
- Visualisation: Matplotlib, Seaborn *(GitHub - stock-price-prediction-lstm, profile README)*
- Deployment: Docker *(GitHub - DataAnalyst_AI_Agent topic, profile README)*
- Automation: n8n, Zapier *(GitHub profile README only; no repo shows them in use - confirm before claiming)*
- Course: fork of Udemy 'Complete Python 3 Bootcamp' course files *(GitHub fork; completion not confirmed - do not list as a certification)*
- AI tools: uses AI assistants daily, from drafting SQL to building the RAG project (per past cover letters)
- **Claude Code** (confirmed by the candidate, Nov 2026): uses it to run a Python/Bun job-search automation workspace (portal-search CLIs, scraping/ranking scripts, LaTeX document builds). Scope: this workspace only. Do NOT claim Claude Code for professional SQL/Python analysis work at an employer.

## Publications
None.

## Awards
- Toastmasters (StepUp Toastmasters Club Dwarka, Toastmasters International): Club President for 2 consecutive terms. Built Excel reports to track every key club parameter. Previously Logistics Manager, VP Education (met the club's 8 annual goals in under 6 months) and VP Membership (added 30 members). As President, led the club to Distinguished status within 6 months. Rising Star award.

## References
- **Sachin Bhatt**, Sr. Manager - Customer Success, 1Systems SaaS Pvt. Ltd. (Assistive) (sachin@getassistive.com, +91-9953370890). Issued the experience certificate (10 Oct 2023). Quote: "he learned Qlik Sense BI tool and deployed dashboards on his own, which significantly reduced the efforts of our Data Engineering team."
- **Dr Markus Markert**, Gisma University of Applied Sciences (taught Behavioral Competencies in Virtual Teams and assessed his mini-research project; no contact details in the letter). Quote: "distinguished himself as one of the strongest students in the cohort."

More references available upon request.
