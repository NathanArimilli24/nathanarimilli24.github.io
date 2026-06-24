window.PROJECTS = [
  {
    "id": "portfolio-tlh-optimizer",
    "title": "Tax-Aware Rebalancing & Tax-Loss Harvesting Engine",
    "type": "Quant finance engine + interactive dashboard + backtest",
    "hook": "A lot-level simulation engine and Streamlit dashboard that quantifies when tax-loss harvesting actually adds after-tax value.",
    "description": "A lot-level, tax-aware simulation engine and interactive Streamlit dashboard that models capital-gains treatment, IRS wash-sale rules with proxy substitution, and calendar and drift-band rebalancing. A 384-run backtest (192 matched TLH vs no-TLH comparisons) across portfolios, market regimes, and strategies showed harvesting reliably cuts taxes, but its net value is decided by how closely the wash-sale replacement ETF tracks the original holding.",
    "result": "TLH cut taxes in 86% of 192 comparisons (~+$10k per $1M); diversified portfolios gained up to +$30k per $1M",
    "tools": [
      "Python",
      "Streamlit",
      "pandas",
      "NumPy",
      "SciPy",
      "Plotly"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/portfolio-tlh-optimizer.png",
    "repo": "https://github.com/NathanArimilli24/portfolio-tlh-optimizer",
    "live": "https://portfolio-tlh-optimizer.streamlit.app"
  },
  {
    "id": "RnD-factor-asset-pricing",
    "title": "R&D Intensity as a Priced Factor",
    "type": "Empirical asset pricing / quantitative finance",
    "hook": "A 40-year study testing whether R&D intensity predicts stock returns after controlling for known risk factors.",
    "description": "A 40-year asset-pricing study (US equities, 1980-2022) that sorts stocks on R&D intensity and tests the long-short premium against the CAPM and the Fama-French 3-factor model. The equal-weighted High-Low portfolio earns an alpha that survives the standard factor controls.",
    "result": "Equal-weighted High-Low CAPM alpha of 1.16%/month (t = 5.71); FF3 alpha 1.15% (t = 6.26)",
    "tools": [
      "Python",
      "pandas",
      "NumPy",
      "statsmodels",
      "WRDS"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/RnD-factor-asset-pricing.png",
    "repo": "https://github.com/NathanArimilli24/RnD-factor-asset-pricing",
    "live": null
  },
  {
    "id": "CVaR-Portfolio-Optimization-LP",
    "title": "CVaR-Based Portfolio Optimization",
    "type": "Convex risk optimization (linear programming)",
    "hook": "A linear-programming optimizer that minimizes the tail risk (CVaR) of a 100-stock NASDAQ-100 portfolio.",
    "description": "A linear-programming optimizer (Rockafellar-Uryasev formulation, Gurobi) that minimizes the Conditional Value-at-Risk of a 100-stock NASDAQ-100 portfolio, trained on 2019 returns and stress-tested through the 2020 COVID crash. The optimized portfolio carried lower out-of-sample tail risk than the index.",
    "result": "Out-of-sample CVaR 4.66% vs NASDAQ-100 5.65%",
    "tools": [
      "Python",
      "Gurobi",
      "pandas",
      "NumPy"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/CVaR-Portfolio-Optimization-LP.png",
    "repo": "https://github.com/NathanArimilli24/CVaR-Portfolio-Optimization-LP",
    "live": null
  },
  {
    "id": "Credit_Card_Fraud_Detection",
    "title": "Credit Card Fraud Detection",
    "type": "Supervised binary classification",
    "hook": "A leakage-free pipeline comparing four classifiers to predict fraud, prioritizing recall while keeping false alarms low.",
    "description": "A leakage-free, reproducible Python pipeline comparing four classifiers (Decision Tree, KNN, Naive Bayes, Logistic Regression) on synthetic credit-card transactions, evaluated on one shared stratified split. Transaction amount and time-of-day emerged as the dominant fraud signals.",
    "result": "Decision Tree: 96.2% accuracy, 89.3% recall, 0.971 ROC-AUC",
    "tools": [
      "Python",
      "scikit-learn",
      "pandas",
      "category_encoders"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/Credit_Card_Fraud_Detection.png",
    "repo": "https://github.com/NathanArimilli24/Credit_Card_Fraud_Detection",
    "live": null
  },
  {
    "id": "medicine-data-warehouse-snowflake",
    "title": "Medicine Data Warehouse on Snowflake",
    "type": "Cloud data warehouse (medallion architecture)",
    "hook": "An end-to-end cloud data warehouse over a ~11,800-row medicine catalog with a Bronze to Gold medallion pipeline.",
    "description": "An end-to-end Snowflake data warehouse over a ~11,800-row medicine catalog built on a Bronze to Silver to Gold medallion architecture, with incremental loading, a Streamlit dashboard, and Snowflake Cortex AI for LLM summarization, semantic search, and sentiment analysis.",
    "result": "Full Bronze-Silver-Gold pipeline with dynamic tables, a live dashboard, and Cortex AI features",
    "tools": [
      "Snowflake SQL",
      "Snowflake Cortex",
      "Streamlit",
      "Plotly",
      "Python"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/medicine-data-warehouse-snowflake.png",
    "repo": "https://github.com/NathanArimilli24/medicine-data-warehouse-snowflake",
    "live": null
  },
  {
    "id": "lululemon-instagram-engagement-analysis",
    "title": "Is a Picture Worth a Thousand Words?",
    "type": "Computer vision + NLP, classification, topic modeling",
    "hook": "Tests whether what a brand's Instagram image shows predicts engagement better than its caption.",
    "description": "Tests whether the visual content of a Lululemon Instagram post predicts engagement better than its caption, using Google Cloud Vision labels, logistic regression, and topic modeling. Image content beat captions at classifying high vs low engagement, and yoga and fitness posts drove the most likes.",
    "result": "Image labels predict engagement at 63% accuracy, beating captions (52%)",
    "tools": [
      "Python",
      "Google Cloud Vision",
      "scikit-learn",
      "Selenium"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/lululemon-instagram-engagement-analysis.png",
    "repo": "https://github.com/NathanArimilli24/lululemon-instagram-engagement-analysis",
    "live": null
  },
  {
    "id": "airline-pricing-dynamic-programming-optimization",
    "title": "Airline Pricing & Overbooking (Dynamic Programming)",
    "type": "Revenue management (finite-horizon dynamic programming)",
    "hook": "Models an airline's 365-day ticket-pricing and overbooking decision as a dynamic program to maximize profit.",
    "description": "Models an airline's 365-day ticket-pricing and overbooking decision as a finite-horizon dynamic program that maximizes expected discounted profit, then validates the policy with sensitivity, seasonality, and a 10,000-run forward simulation.",
    "result": "Overbooking coach by +9 seats lifts expected discounted profit to ~$42,171",
    "tools": [
      "Python",
      "NumPy",
      "SciPy",
      "Matplotlib"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/airline-pricing-dynamic-programming-optimization.png",
    "repo": "https://github.com/NathanArimilli24/airline-pricing-dynamic-programming-optimization",
    "live": null
  },
  {
    "id": "stock-split-event-study",
    "title": "Stock Split Event Study",
    "type": "Empirical finance event study (econometrics)",
    "hook": "An event study on 54 years of CRSP data measuring abnormal returns around stock splits.",
    "description": "An event study on 54 years of CRSP data (1970-2024) measuring abnormal returns around stock splits, separating the announcement effect from the ex-date across two market eras with a constant-mean model and AAR/CAAR robustness checks.",
    "result": "Announcement-day abnormal return +1.59% (t = 41.9, 1970-1999)",
    "tools": [
      "Python",
      "pandas",
      "statsmodels",
      "SciPy",
      "SQL / CRSP"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/stock-split-event-study.png",
    "repo": "https://github.com/NathanArimilli24/stock-split-event-study",
    "live": null
  },
  {
    "id": "custom-equity-indexes",
    "title": "Creating Custom Equity Indexes",
    "type": "Index construction & benchmarking",
    "hook": "Builds equal-, value-, and price-weighted US equity indexes from CRSP data and benchmarks them against the majors.",
    "description": "Constructs equal-, value-, and price-weighted US equity indexes from 25 years of CRSP data, controlling for look-ahead and survivorship bias, and benchmarks them against SPY, DIA, and QQQ.",
    "result": "Price-weighted Top-100 index returned +1,311.9% (11.2%/yr), beating SPY and DIA",
    "tools": [
      "Python",
      "pandas",
      "NumPy",
      "SQL / CRSP"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/custom-equity-indexes.png",
    "repo": "https://github.com/NathanArimilli24/custom-equity-indexes",
    "live": null
  },
  {
    "id": "minimum-variance-portfolio-optimization",
    "title": "Minimum Variance Portfolio Optimization",
    "type": "Portfolio optimization & out-of-sample backtest",
    "hook": "Tests whether Ledoit-Wolf shrinkage builds more stable minimum-variance portfolios than the sample covariance.",
    "description": "A Python backtesting engine that tests whether Ledoit-Wolf covariance shrinkage builds more stable minimum-variance portfolios than the sample covariance matrix, using constrained quadratic programming and rolling out-of-sample windows.",
    "result": "Shrinkage cut volatility ~25%, halved drawdown, and reduced turnover ~4x",
    "tools": [
      "Python",
      "cvxpy",
      "scikit-learn",
      "pandas"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/minimum-variance-portfolio-optimization.png",
    "repo": "https://github.com/NathanArimilli24/minimum-variance-portfolio-optimization",
    "live": null
  },
  {
    "id": "testing-asset-pricing-models",
    "title": "Testing Asset Pricing Models",
    "type": "Empirical asset pricing / econometrics",
    "hook": "Tests whether the CAPM and Fama-French 3-factor model explain Ken French's 25 size/value portfolios.",
    "description": "Empirical tests of the CAPM and the Fama-French 3-factor model on Ken French's 25 size/value portfolios, using GRS and Fama-MacBeth (Shanken-corrected) procedures. Adding size and value factors sharply improves explanatory power.",
    "result": "FF3F lifts average R-squared from 0.77 to 0.93; value (HML) priced at t ~ 4",
    "tools": [
      "Python",
      "pandas",
      "NumPy",
      "statsmodels",
      "SciPy"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/testing-asset-pricing-models.png",
    "repo": "https://github.com/NathanArimilli24/testing-asset-pricing-models",
    "live": null
  },
  {
    "id": "binary-RnD-portfolios",
    "title": "Binary R&D Portfolios (CAPM Alpha Test)",
    "type": "Empirical asset pricing: portfolio construction + alpha test",
    "hook": "Tests whether simply reporting R&D predicts abnormal CAPM returns.",
    "description": "Sorts US stocks into R&D and no-R&D portfolios (CRSP/Compustat, 1980-2022) and tests whether reporting R&D predicts abnormal CAPM returns. No portfolio earns significant alpha, so the apparent R&D premium is explained by market beta.",
    "result": "No significant alpha in any portfolio (all |t| < 1.4, all p > 0.18)",
    "tools": [
      "Python",
      "pandas",
      "NumPy",
      "statsmodels",
      "WRDS"
    ],
    "focus": "Financial & Investment Analytics",
    "image": "assets/img/projects/binary-RnD-portfolios.png",
    "repo": "https://github.com/NathanArimilli24/binary-RnD-portfolios",
    "live": null
  },
  {
    "id": "movies-to-books-recommendation-system",
    "title": "Semantic Bridges: Movies to Books",
    "type": "Cross-domain cold-start recommendation",
    "hook": "Turns a user's movie taste into book recommendations with no shared users or ratings between domains.",
    "description": "A cross-domain cold-start recommender that maps a user's movie taste into book recommendations using sentence-transformer embeddings, comparing zero-shot semantic retrieval against a learned movie-to-book mapping.",
    "result": "Zero-shot retrieval reached ~4x the HitRate@10 of a random baseline",
    "tools": [
      "Python",
      "sentence-transformers",
      "PyTorch",
      "scikit-learn"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/movies-to-books-recommendation-system.png",
    "repo": "https://github.com/NathanArimilli24/movies-to-books-recommendation-system",
    "live": null
  },
  {
    "id": "Machine-Learning-Austin-Housing-Price-Prediction-Project",
    "title": "Austin Housing Price Prediction",
    "type": "Supervised regression / predictive modeling contest",
    "hook": "A spatially-aware ML pipeline in R that predicts Austin home prices using GIS-based location features.",
    "description": "A spatially-aware machine-learning pipeline in R that predicts Austin home sale prices for a graduate prediction contest, engineering GIS-based location features and comparing regression trees, random forests, XGBoost, and BART.",
    "result": "Tuned Random Forest: best test RMSE ~$149K",
    "tools": [
      "R",
      "tidymodels",
      "randomForest",
      "xgboost",
      "BART",
      "sf / osmdata"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/Machine-Learning-Austin-Housing-Price-Prediction-Project.png",
    "repo": "https://github.com/NathanArimilli24/Machine-Learning-Austin-Housing-Price-Prediction-Project",
    "live": null
  },
  {
    "id": "social-media-influence-analytics",
    "title": "Social Media Influence Analytics",
    "type": "Classification + social-network analysis",
    "hook": "Predicts which Twitter user is more influential and prices that influence for a retail campaign.",
    "description": "Predicts which of two Twitter users is more influential with logistic regression, prices that influence for a retail campaign, and ranks a conversation's top voices with network centrality.",
    "result": "77% accuracy; $2.11M profit lift (~78% of the perfect-model ceiling)",
    "tools": [
      "Python",
      "scikit-learn",
      "NetworkX",
      "pandas"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/social-media-influence-analytics.png",
    "repo": "https://github.com/NathanArimilli24/social-media-influence-analytics",
    "live": null
  },
  {
    "id": "goodreads-bipartite-network-recommender",
    "title": "Goodreads Bipartite Network Recommender",
    "type": "Network analysis: bipartite graphs, community detection",
    "hook": "Uses a reader-book bipartite network to recommend books and uncover reading communities.",
    "description": "Builds a bipartite network of 404 Goodreads books and 13,783 readers to power book recommenders and detect reading communities, including a custom bipartite-direct community-detection method.",
    "result": "Custom community detection (Barber modularity 0.24-0.27); recommenders diverge on 46.6% of users",
    "tools": [
      "Python",
      "networkx",
      "SciPy",
      "scikit-learn"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/goodreads-bipartite-network-recommender.png",
    "repo": "https://github.com/NathanArimilli24/goodreads-bipartite-network-recommender",
    "live": null
  },
  {
    "id": "marketing-budget-optimization",
    "title": "Marketing Budget Optimization",
    "type": "Prescriptive analytics / mathematical optimization",
    "hook": "Allocates a $10M marketing budget across ten channels with tiered ROI using LP and integer programming.",
    "description": "Allocates a $10M marketing budget across ten ad channels with tiered ROI, formulated as a linear and then mixed-integer program in Gurobi, including a reinvestment scenario.",
    "result": "Reinvestment grows the budget to $13.23M for $7.08M total return",
    "tools": [
      "Python",
      "Gurobi",
      "pandas",
      "matplotlib"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/marketing-budget-optimization.png",
    "repo": "https://github.com/NathanArimilli24/marketing-budget-optimization",
    "live": null
  },
  {
    "id": "newsvendor-pricing-optimization",
    "title": "Pricing & Production Newsvendor Optimization",
    "type": "Stochastic optimization (newsvendor) - LP, QP, bootstrap",
    "hook": "Decides a publisher's joint optimal price and print quantity under demand uncertainty.",
    "description": "Solves a demand-uncertain publisher's joint price-and-quantity decision with linear and convex quadratic programming, validated by bootstrap resampling.",
    "result": "Optimal p* = $0.954, q* = 535 units: +5.3% expected profit vs the standard model",
    "tools": [
      "Python",
      "Gurobi",
      "scikit-learn",
      "NumPy"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/newsvendor-pricing-optimization.png",
    "repo": "https://github.com/NathanArimilli24/newsvendor-pricing-optimization",
    "live": null
  },
  {
    "id": "entry-level-luxury-brand-analysis",
    "title": "Entry-Level Luxury Brand Analysis",
    "type": "Unstructured-text mining / NLP, market analysis",
    "hook": "Mines ~10,000 Edmunds forum posts to reconstruct the entry-level luxury car market.",
    "description": "Mines ~10,000 Edmunds forum posts to reconstruct the entry-level luxury sedan market: which brands compete, what buyers value, and which brand is most aspirational, using lift analysis and multidimensional scaling.",
    "result": "Recovered an intuitive 4-cluster brand map; Audi the most aspirational brand",
    "tools": [
      "Python",
      "scikit-learn",
      "NLTK",
      "Selenium",
      "BeautifulSoup"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/entry-level-luxury-brand-analysis.png",
    "repo": "https://github.com/NathanArimilli24/entry-level-luxury-brand-analysis",
    "live": null
  },
  {
    "id": "crowdsourced-beer-recommender-system",
    "title": "Crowdsourced Beer Recommender",
    "type": "NLP content-based recommender",
    "hook": "Turns 3,000+ craft-beer reviews into personalized picks ranked by similarity, rating, and sentiment.",
    "description": "A content-based recommender that turns 3,000+ craft-beer reviews into personalized picks, comparing TF-IDF bag-of-words against spaCy and custom Word2Vec embeddings and ranking by similarity, rating, and sentiment.",
    "result": "Compared TF-IDF, spaCy, and Word2Vec embeddings for personalized ranking",
    "tools": [
      "Python",
      "scikit-learn",
      "spaCy",
      "gensim Word2Vec"
    ],
    "focus": "Business Analytics",
    "image": "assets/img/projects/crowdsourced-beer-recommender-system.png",
    "repo": "https://github.com/NathanArimilli24/crowdsourced-beer-recommender-system",
    "live": null
  }
];
