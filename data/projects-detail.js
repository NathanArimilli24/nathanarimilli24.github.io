window.PROJECT_DETAILS = {
  "portfolio-tlh-optimizer": {
    "overview": "A tax-aware portfolio rebalancing and tax-loss-harvesting (TLH) simulation engine, built as a UT Austin MSBA capstone sponsored by Vise, that measures the after-tax value of harvesting across rebalancing strategies, portfolios, and market environments. It pairs a transparent, lot-level Python engine with an interactive Streamlit dashboard so a financial advisor can see and defend exactly why a harvest or rebalance fired. It matters because TLH is a core commercial feature that is hard to explain to clients, and this tool turns it into an auditable, measurable decision.",
    "problem": "Vise manages personalized portfolios for advisors, and its production optimizer produces trades without always surfacing the strategy logic behind them, which makes harvests and rebalances hard to explain to clients. The goal was not to replace that optimizer but to build an explainable measurement tool that quantifies what TLH actually adds or costs after tax. Pinning this down matters because low interpretability raises advisor service burden and churn risk.",
    "approach": "I helped validate and structure roughly 700 ETFs of daily S&P Capital IQ price, dividend, and split data spanning 1980 to 2026, then built and ran a comparative backtest and evaluation framework on top of the team's lot-level tax engine. The engine models short-term and long-term capital gains, a $3,000 ordinary-income offset, character-preserving loss carry-forward, the IRS 30-day wash-sale rule with automatic proxy substitution, and both calendar and drift-band rebalancing, all net of transaction costs. The headline backtest is a 384-run combinatorial study of 192 matched TLH-versus-no-TLH comparisons across 4 portfolios, 6 market periods, and 8 rebalancing strategies, with a secondary sweep scaling the same engine to 158 real model portfolios. I then translated the output into a ranked strategy playbook and a reproducible pipeline where one command regenerates every reported number.",
    "methodology": [
      "Validated and structured the source price, dividend, and split feeds, including mapping a missing ticker field that had silently disabled dividend reinvestment",
      "Ran a 384-run combinatorial backtest of 192 matched TLH-vs-no-TLH comparisons over 4 portfolios x 6 market periods x 8 rebalancing strategies",
      "Decomposed each net result into its tax-saving and replacement-ETF tracking components to isolate the true driver",
      "Compared calendar and drift-band rebalancing rules (for example relative-25%, absolute-20%, monthly, yearly) and ranked them by client outcome",
      "Scaled the engine to a full sweep across 158 real model portfolios to confirm the pattern beyond the core four",
      "Built a reproducible pipeline so a single command regenerates every figure and headline number"
    ],
    "results": "Tax-loss harvesting reliably reduced taxes, cutting cumulative tax in 86% of the 192 comparisons by roughly +$10,000 per $1M on average, but the net effect on portfolio value was decided by how well the wash-sale replacement ETF tracked the original holding rather than by the tax saving itself. Net value-add was positive in only 55% of comparisons before liquidation and 37% after a full liquidation. Diversified portfolios with good replacements gained up to +$30,335 per $1M (3-ETF SPY/TLT/GLD: +$17,973 tax saved, +$15,371 replacement tracking), while concentrated model-ETF portfolios lost value when a growth sleeve was mapped to a broad substitute that drifted (100/0 model ETF: -$26,490 net; worst single run -$492k, of which -$410k was replacement tracking and only -$73k was tax). On strategy choice, lower-churn rules (relative-25%, absolute-20%, and yearly rebalancing) ranked best while monthly rebalancing ranked worst overall.",
    "results_table": [
      [
        "Portfolio",
        "Tax saved (per $1M)",
        "Replacement tracking",
        "Net value-add"
      ],
      [
        "3-ETF (SPY/TLT/GLD)",
        "+$17,973",
        "+$15,371",
        "+$30,335"
      ],
      [
        "2-ETF (IVV/EFA)",
        "+$8,860",
        "+$9,277",
        "+$15,879"
      ],
      [
        "40/60 (model ETF)",
        "+$8,524",
        "-$18,761",
        "-$13,275"
      ],
      [
        "100/0 (model ETF)",
        "+$5,370",
        "-$28,588",
        "-$26,490"
      ]
    ],
    "takeaways": [
      "TLH almost always saves tax, but the replacement ETF's tracking quality, not the tax saving, decides whether harvesting actually adds value",
      "Harvesting helps diversified portfolios with close replacements and can destroy value for concentrated, style-tilted portfolios whose proxies drift",
      "Lower-turnover rebalancing rules tend to produce better after-tax client outcomes than frequent monthly rebalancing",
      "A transparent, lot-level, fully reproducible engine makes a complex tax feature explainable and auditable for advisors and clients"
    ],
    "images": [
      {
        "src": "assets/img/projects/portfolio-tlh-optimizer/fig1.png",
        "caption": "Net after-tax value-add of harvesting per $1M, decomposed into tax saved and replacement-ETF tracking by portfolio"
      },
      {
        "src": "assets/img/projects/portfolio-tlh-optimizer/fig2.png",
        "caption": "Interactive Streamlit dashboard for configuring a portfolio and viewing after-tax metrics and strategy comparisons"
      }
    ]
  },
  "RnD-factor-asset-pricing": {
    "overview": "An empirical asset pricing study testing whether a firm's R&D intensity predicts its stock returns after controlling for known risk factors, using more than four decades of U.S. equity data. I sorted stocks on a five-year weighted R&D measure and tested the resulting long-short portfolios with CAPM and Fama-French three-factor regressions. It matters because accounting rules force firms to expense R&D immediately, which can make heavy innovators look less profitable than they are and may leave their long-horizon payoffs mispriced.",
    "problem": "Because R&D is expensed rather than capitalized, markets may be slow to price the uncertain, long-horizon payoffs of innovation, so R&D intensity could behave like a priced characteristic rather than a simple proxy for size or risk. The question is whether that effect is real, priced, and robust, or just an artifact of size, value, or micro-cap noise. Answering it cleanly across 40 years is worth doing because it speaks to whether innovation is systematically mispriced.",
    "approach": "Using CRSP and Compustat data from 1980 to 2022 accessed through WRDS, I built a five-year weighted R&D measure for every firm-year and scaled it by June market cap to rank firms by intensity rather than raw spending. Each July I formed annual portfolios from prior-fiscal-year data following Fama-French timing to avoid look-ahead: a Zero-R&D bucket plus quintiles Q1 (low) through Q5 (high), held with monthly rebalancing in both equal-weighted and value-weighted form. I constructed two self-financing long-short strategies (High-Low and High-Zero) and ran CAPM and Fama-French three-factor regressions across the full sample and two subperiods. To confirm the result is not driven by extremes, I re-ran the entire pipeline with a universe filter that drops the top 100 mega-caps and the bottom 10% micro-caps each year, and verified end-to-end data handling including delisting returns, share-class aggregation, and lagged value weights.",
    "methodology": [
      "Built a five-year weighted R&D measure per firm-year, scaled by June market cap to capture intensity rather than raw spending",
      "Formed annual July portfolios from prior-fiscal-year data (Fama-French timing, no look-ahead): Zero-R&D bucket plus quintiles Q1 to Q5",
      "Constructed equal-weighted and value-weighted portfolios with monthly rebalancing and two self-financing long-short strategies (High-Low, High-Zero)",
      "Ran CAPM and Fama-French three-factor regressions across the full 1980-2022 sample and early/late subperiods",
      "Re-ran the full pipeline with a universe filter dropping the top 100 mega-caps and bottom 10% micro-caps each year as a robustness check",
      "Incorporated delisting returns, aggregated share classes to the company level, and lagged value weights to avoid look-ahead"
    ],
    "results": "The equal-weighted High-Low strategy earned a CAPM alpha of 1.159% per month (t = 5.71) and an FF3 alpha of 1.150% (t = 6.26) over the filtered 1980-2022 sample, all significant at the 1% level. Equal-weighted mean returns rise monotonically from 0.62% (Q1) to 1.89% (Q5), and the premium is two-sided, with a positive Q5 alpha and a negative Q1 alpha. The effect is concentrated in smaller firms (equal-weighted alphas roughly double the value-weighted ones), robust to the universe filters (about a 16% reduction yet still highly significant; the all-firms full-sample High-Low CAPM alpha is 1.386%, t = 6.03), and roughly halved in the later subperiod, falling from 1.567% (1980-2000, t = 5.59) to 0.813% (2001-2022, t = 2.83). Equal-weighted High-Low growth-of-$1 reaches roughly $400 by 2022 versus about $20 for the value-weighted version.",
    "results_table": [
      [
        "Universe / Period / Strategy",
        "CAPM alpha (t)",
        "FF3 alpha (t)"
      ],
      [
        "Filtered, Full 1980-2022, High-Low EW",
        "1.159% (5.71)",
        "1.150% (6.26)"
      ],
      [
        "Filtered, Early 1980-2000, High-Low EW",
        "1.567% (5.59)",
        "1.631% (6.70)"
      ],
      [
        "Filtered, Late 2001-2022, High-Low EW",
        "0.813% (2.83)",
        "0.747% (2.74)"
      ],
      [
        "All firms, Full 1980-2022, High-Low EW",
        "1.386% (6.03)",
        "1.377% (6.65)"
      ],
      [
        "EW mean return Q1 -> Q5",
        "0.62% -> 1.89%",
        ""
      ]
    ],
    "takeaways": [
      "R&D intensity behaves like a priced characteristic: high-R&D firms outearn low-R&D firms even after adjusting for market, size, and value factors",
      "The premium is two-sided and concentrated in smaller firms, where equal-weighted alphas are roughly double value-weighted ones",
      "It survives dropping both mega-caps and micro-caps, so it is not just a size or micro-cap noise artifact",
      "The effect roughly halves after 2000, consistent with markets growing more efficient at pricing intangible capital"
    ],
    "images": [
      {
        "src": "assets/img/projects/RnD-factor-asset-pricing/fig1.png",
        "caption": "Growth of $1 in the equal- and value-weighted long-short strategies versus the market (filtered universe)"
      },
      {
        "src": "assets/img/projects/RnD-factor-asset-pricing/fig2.png",
        "caption": "CAPM alpha by R&D-intensity quintile, showing a near-monotonic rise from low to high R&D"
      },
      {
        "src": "assets/img/projects/RnD-factor-asset-pricing/fig3.png",
        "caption": "Mean monthly returns rising across R&D-intensity quintiles Q1 to Q5"
      }
    ]
  },
  "CVaR-Portfolio-Optimization-LP": {
    "overview": "A convex risk-optimization project that builds a linear-programming optimizer to minimize the Conditional Value-at-Risk (CVaR, or Expected Shortfall) of a 100-stock NASDAQ-100 portfolio. It trains on 2019 returns and stress-tests the result through the 2020 COVID crash, then asks whether tuning the confidence level, switching to a worst-month objective, or re-optimizing monthly does any better. It matters as a clear, honest case study in downside tail-risk management and the trade-offs that come with chasing the tail.",
    "problem": "The core problem is to minimize the downside tail risk of a 100-stock NASDAQ portfolio, then test how that book survives a severe out-of-sample shock. Beyond the baseline, it asks whether raising the confidence level, optimizing for the single worst month, or rebalancing monthly genuinely improves outcomes. This is worth solving because tail risk, not average volatility, is what hurts investors most in a crash, and the naive fixes are not obviously better.",
    "approach": "I implemented the Rockafellar-Uryasev CVaR linear program in Gurobi (roughly 351 variables and 252 constraints) on daily prices for 100 NASDAQ-100 constituents plus the NDX index over 2019 to 2020, with the portfolio fully invested, long-only, and required to clear a minimum daily return of 0.02%. Everything runs through one reproducible, parameterized pipeline with no hard-coded numbers, so it re-runs on any new price CSVs. I ran the full study: baseline versus the NDX benchmark, sensitivity to the confidence level beta, a minimax worst-month objective, rolling monthly re-optimization, and a stability and turnover analysis. I also quantified diversification using Herfindahl and effective-holdings measures and confirmed the equivalence between the minimax objective and the high-beta solution with cosine similarity.",
    "methodology": [
      "Formulated and solved the Rockafellar-Uryasev CVaR linear program in Gurobi (~351 variables, ~252 constraints)",
      "Imposed fully invested, long-only, and minimum daily return >= 0.02% constraints",
      "Trained on 2019 returns and stress-tested out-of-sample through the 2020 COVID crash against the NDX benchmark",
      "Ran a beta confidence-level sensitivity sweep and tracked effective number of holdings via Herfindahl concentration",
      "Implemented a minimax (worst-month) objective and showed its near-identity to the high-beta solution via cosine similarity",
      "Performed rolling monthly re-optimization and a stability/turnover analysis, all from one parameterized, reproducible pipeline"
    ],
    "results": "The baseline portfolio (beta = 0.95) had an in-sample 2019 CVaR of 1.11% and an out-of-sample 2020 CVaR of 4.66%, lower than the NDX index's 5.65%, so it held less tail risk than the benchmark in both years. The analysis also documents the limits honestly: pushing the confidence level to beta = 0.99 over-fits the tail and nearly doubles out-of-sample CVaR to 9.66%, the effective number of holdings collapses from 7.1 to 5.4 to 3.6 as beta rises from 0.90 to 0.95 to 0.99, and the minimax worst-month portfolio is essentially identical to the beta = 0.99 portfolio (cosine similarity 1.00). Rolling monthly re-optimization averaged a 3.23% monthly CVaR but beat the static portfolio in only 5 of 12 months while tripling turnover. The recommendation is beta = 0.95 with turnover-controlled rebalancing.",
    "results_table": [
      [
        "Metric",
        "Value"
      ],
      [
        "Baseline CVaR, in-sample 2019 (beta = 0.95)",
        "1.11%"
      ],
      [
        "Baseline CVaR, out-of-sample 2020",
        "4.66% (NDX: 5.65%)"
      ],
      [
        "Out-of-sample CVaR at beta = 0.99",
        "9.66% (over-fits the tail)"
      ],
      [
        "Effective holdings, beta 0.90 / 0.95 / 0.99",
        "7.1 / 5.4 / 3.6"
      ],
      [
        "Rolling re-optimization, avg monthly CVaR",
        "3.23% (beat static 5/12 months)"
      ]
    ],
    "takeaways": [
      "A CVaR-minimizing portfolio can carry lower tail risk than the index both in calm markets and through a crash",
      "Downside protection is paid for in forgone upside: the optimized book takes a shallower 2020 drawdown but lags the recovery",
      "Chasing the extreme tail backfires: a higher confidence level over-fits, concentrates holdings, and nearly doubles out-of-sample losses",
      "Frequent re-optimization did not reliably beat a static portfolio and tripled turnover, favoring beta = 0.95 with turnover control"
    ],
    "images": [
      {
        "src": "assets/img/projects/CVaR-Portfolio-Optimization-LP/fig1.png",
        "caption": "Cumulative return of the CVaR-optimized portfolio versus NDX, showing a shallower 2020 drawdown and a lagging recovery"
      },
      {
        "src": "assets/img/projects/CVaR-Portfolio-Optimization-LP/fig2.png",
        "caption": "Out-of-sample CVaR as a function of the confidence level beta, illustrating tail over-fitting at high beta"
      },
      {
        "src": "assets/img/projects/CVaR-Portfolio-Optimization-LP/fig3.png",
        "caption": "Effective number of holdings shrinking as beta rises (Herfindahl-based diversification)"
      }
    ]
  },
  "stock-split-event-study": {
    "overview": "An empirical finance event study measuring abnormal returns around stock split announcements and ex-dates across 54 years of CRSP data. It separates the announcement (an information release) from the ex-date (a mechanical execution) across two market eras to locate where any real return comes from. It matters because, in a frictionless market, a split should be irrelevant, yet the data repeatedly shows the market reacting.",
    "problem": "A stock split multiplies shares and divides price proportionally, leaving firm value unchanged, so in theory it should not move returns at all. Yet the literature keeps finding real abnormal returns around splits, which raises the question of whether the effect lives at the announcement or at the ex-date. Pinning that down on a long, clean sample distinguishes an information-signaling story from a purely mechanical one.",
    "approach": "I pulled forward stock splits, daily returns, and the market index from CRSP via WRDS, covering 1970 to 2024 (34.4 million daily observations and 14,871 splits), applying standard event-study filters such as distribution code 5523, NYSE/AMEX/NASDAQ listing, and ordinary common shares. I built four event-time panels, announcement and ex-date each split into 1970-1999 and 2000-2024, aligned on a trading-day index. Expected returns came from a constant mean model estimated over a post-event window, after which I computed abnormal returns, cumulative abnormal returns, and their cross-sectional averages (AAR and CAAR) with standard errors and t-statistics. I added a robustness check over an alternative estimation window and documented the announcement-clustering and standard-error limitations.",
    "methodology": [
      "Pulled splits, daily returns, and the market index from CRSP via WRDS using SQL, stored as parquet (34.4M daily obs, 14,871 splits)",
      "Applied standard event-study filters: distribution code 5523, NYSE/AMEX/NASDAQ, ordinary common shares",
      "Built four event-time panels (announcement and ex-date, each split into 1970-1999 and 2000-2024) on a trading-day index",
      "Estimated expected returns with a constant mean model over a post-event window",
      "Computed AR, CAR, AAR, and CAAR with cross-sectional standard errors and t-statistics",
      "Ran a robustness check over an alternative estimation window and documented clustering and standard-error limitations"
    ],
    "results": "The announcement carries a large, highly significant positive return in both eras: announcement-day AAR is +1.59% (t = 41.9) in 1970-1999 and +1.26% (t = 13.2) in 2000-2024. The ex-date effect is real but weaker and weakest in the modern period, with ex-date AAR of +1.45% (t = 30.5) in 1970-1999 falling to +0.63% (t = 6.7) in 2000-2024. This is exactly the pattern the signaling view predicts: the information is in the announcement, which the market prices within days, while the split itself is essentially a non-event. Conclusions are stable across the alternative estimation window, and the writeup notes that announcement clustering inflates the t-statistics.",
    "results_table": [
      [
        "Panel",
        "N events",
        "AAR at event day",
        "t-stat"
      ],
      [
        "Announcement 1970-1999",
        "11,782",
        "+1.59%",
        "41.9"
      ],
      [
        "Announcement 2000-2024",
        "3,076",
        "+1.26%",
        "13.2"
      ],
      [
        "Ex-date 1970-1999",
        "11,750",
        "+1.45%",
        "30.5"
      ],
      [
        "Ex-date 2000-2024",
        "3,121",
        "+0.63%",
        "6.7"
      ]
    ],
    "takeaways": [
      "The market reaction to splits lives at the announcement, not the mechanical ex-date, supporting an information-signaling interpretation",
      "The ex-date effect is real but weaker and nearly fades after 2000, consistent with more efficient modern pricing",
      "Results hold across alternative estimation windows, so the finding is not an artifact of one window choice",
      "Honest reporting of announcement clustering shows it inflates the t-statistics, tempering the apparent significance"
    ],
    "images": [
      {
        "src": "assets/img/projects/stock-split-event-study/fig1.png",
        "caption": "Cumulative average abnormal returns (CAAR) for all four panels under the primary estimation window"
      },
      {
        "src": "assets/img/projects/stock-split-event-study/fig2.png",
        "caption": "CAAR under the alternative estimation window, confirming the results are stable"
      },
      {
        "src": "assets/img/projects/stock-split-event-study/fig3.png",
        "caption": "Number of stock splits per year across the 1970-2024 sample"
      }
    ]
  },
  "custom-equity-indexes": {
    "overview": "This project builds three custom U.S. equity indexes from the same universe of stocks, differing only in how they weight their holdings (equally, by market cap, or by share price), and measures how far apart they end up. It isolates a single design choice that quietly drives an index's return, risk, and how closely it tracks the broad market.",
    "problem": "Most investors treat an index as a neutral snapshot of the market, but the weighting scheme alone can meaningfully change performance and market co-movement. The question this project answers is concrete: starting from one identical set of stocks, how much does the weighting rule change total return and correlation with the S&P 500?",
    "approach": "I pulled and cleaned 25 years of CRSP monthly stock data through WRDS, covering U.S. common shares on the major exchanges, and computed market capitalization from price and shares outstanding. I merged delisting returns to reduce survivorship bias and selected and weighted constituents using only lagged information to avoid look-ahead bias. From this universe I built equal-, value-, and price-weighted Top-100 indexes with monthly reconstitution, all rebased to 100. I then benchmarked each index against SPY, DIA, and QQQ and analyzed the correlation matrix of monthly log returns.",
    "methodology": [
      "Pulled ~25 years (2000-2024) of CRSP monthly data via WRDS and SQL, restricted to U.S. common shares on major exchanges",
      "Computed market cap from price and shares outstanding, and merged delisting returns to reduce survivorship bias",
      "Selected and weighted constituents using only lagged (t-1) information to avoid look-ahead bias",
      "Constructed equal-, value-, and price-weighted Top-100 indexes with monthly reconstitution, rebased to 100",
      "Benchmarked against SPY, DIA, and QQQ ETFs",
      "Built and analyzed a correlation matrix of monthly log returns across custom indexes and benchmarks"
    ],
    "results": "Weighting scheme alone produced roughly a 3x spread in 2000-2024 total return across indexes built from the same 100 stocks. The price-weighted Top-100 index returned +1,311.9% (11.2% per year), beating DIA (+619.4%) and SPY (+569.4%), while the value-weighted index returned +504.6% (7.5% per year) and the equal-weighted index +438.3% (7.0% per year). The equal- and value-weighted indexes correlated about 0.98 to 0.99 with SPY, whereas the price-weighted index was far more idiosyncratic at 0.33 to 0.61, because price-weighting concentrates exposure in a handful of very high-priced names.",
    "results_table": [
      [
        "Index",
        "Total return",
        "Annualized"
      ],
      [
        "Price-Weighted (custom)",
        "+1,311.9%",
        "11.2%"
      ],
      [
        "DIA (benchmark)",
        "+619.4%",
        "-"
      ],
      [
        "SPY (benchmark)",
        "+569.4%",
        "-"
      ],
      [
        "Value-Weighted (custom)",
        "+504.6%",
        "7.5%"
      ],
      [
        "Equal-Weighted (custom)",
        "+438.3%",
        "7.0%"
      ]
    ],
    "takeaways": [
      "A single design choice (the weighting rule) can drive a roughly 3x difference in long-run total return from an identical stock universe",
      "Price-weighting delivered the highest return but the lowest diversification, concentrating exposure in a few high-priced names",
      "Cap- and equal-weighted indexes tracked the S&P 500 almost perfectly, confirming why those schemes dominate mainstream benchmarks",
      "Careful controls for look-ahead and survivorship bias are essential for credible index backtests"
    ],
    "images": [
      {
        "src": "assets/img/projects/custom-equity-indexes/fig1.png",
        "caption": "Index levels and correlation matrix comparing the three custom indexes against SPY, DIA, and QQQ"
      },
      {
        "src": "assets/img/projects/custom-equity-indexes/fig2.png",
        "caption": "Cumulative index levels over 2000-2024 for the three weighting schemes"
      },
      {
        "src": "assets/img/projects/custom-equity-indexes/fig3.png",
        "caption": "Correlation matrix of monthly log returns across custom indexes and benchmarks"
      }
    ]
  },
  "minimum-variance-portfolio-optimization": {
    "overview": "This project tests whether the Ledoit-Wolf shrinkage estimator builds more stable and implementable minimum-variance portfolios than the textbook sample covariance matrix. It is a full out-of-sample backtest on 20 blue-chip stocks using CRSP data, comparing the two estimation approaches on risk, return, drawdown, and trading turnover.",
    "problem": "Minimum-variance portfolios depend entirely on the covariance matrix used to build them, and with 20 assets that means estimating 210 covariance parameters from only 36 monthly observations per window. That is noisy enough that the plain sample estimate overfits and produces wild, unstable portfolios, so the practical question is whether shrinkage actually pays off out of sample.",
    "approach": "I built a Python pipeline that pulls CRSP returns from WRDS, validates data coverage, and runs a 36-month rolling-window backtest with monthly rebalancing. Each month it estimates covariance two ways, sample and Ledoit-Wolf, then solves the constrained minimum-variance problem with cvxpy using OSQP, ECOS, and SCS solver fallbacks. The resulting weights are applied to the next month's returns, making it a genuine out-of-sample test with no look-ahead. The pipeline reports return and risk metrics, turnover, and weight-stability diagnostics, with figures and CSV outputs.",
    "methodology": [
      "Pulled and validated monthly CRSP returns via WRDS for 20 blue-chip stocks over 2010-2024",
      "Implemented a 36-month rolling-window, out-of-sample backtest with monthly rebalancing",
      "Estimated covariance two ways each month: the sample matrix and the Ledoit-Wolf shrinkage estimator (scikit-learn)",
      "Solved the constrained minimum-variance optimization with cvxpy and OSQP/ECOS/SCS solver fallbacks",
      "Tracked turnover and weight-stability diagnostics across rebalances",
      "Stress-tested the gross return edge against realistic transaction costs (10 and 20 bps per unit of turnover)"
    ],
    "results": "Over 2014-2024, the sample-covariance method posted a higher gross return (315.79% total, 13.83% annualized) than Ledoit-Wolf (242.30% total, 11.84% annualized), but only by taking on far more risk and trading relentlessly. Shrinkage cut annualized volatility by about 25% (14.03% vs 18.67%), roughly halved maximum drawdown (-19.20% vs -30.88%), and reduced average monthly turnover nearly fourfold (25.2% vs 106.7%), while edging out a better Sharpe (0.576 vs 0.570) and a clearly better Sortino (0.930 vs 0.777). Once realistic transaction costs are applied, the sample method's roughly 2% per year edge erodes by about half at 10 bps and vanishes near 20 bps, making shrinkage the practical winner.",
    "results_table": [
      [
        "Metric",
        "Sample covariance",
        "Ledoit-Wolf"
      ],
      [
        "Total return (2014-2024)",
        "315.79%",
        "242.30%"
      ],
      [
        "Annualized return",
        "13.83%",
        "11.84%"
      ],
      [
        "Annualized volatility",
        "18.67%",
        "14.03%"
      ],
      [
        "Sharpe ratio",
        "0.570",
        "0.576"
      ],
      [
        "Maximum drawdown",
        "-30.88%",
        "-19.20%"
      ],
      [
        "Avg. monthly turnover",
        "106.7%",
        "25.2%"
      ]
    ],
    "takeaways": [
      "Shrinkage produces dramatically more stable and tradeable portfolios: about 25% lower volatility, half the drawdown, and a quarter of the turnover",
      "The sample method's higher gross return is mostly risk compensation and is eaten away by trading costs",
      "After realistic transaction costs the shrinkage portfolio is the clear practical winner",
      "Regularizing a noisy covariance estimate matters as much as the optimization itself when data is limited"
    ],
    "images": [
      {
        "src": "assets/img/projects/minimum-variance-portfolio-optimization/fig1.png",
        "caption": "Cumulative returns, 12-month rolling Sharpe and volatility, and Ledoit-Wolf shrinkage intensity over time"
      },
      {
        "src": "assets/img/projects/minimum-variance-portfolio-optimization/fig2.png",
        "caption": "Monthly turnover comparison between sample and shrinkage portfolios"
      },
      {
        "src": "assets/img/projects/minimum-variance-portfolio-optimization/fig3.png",
        "caption": "Efficient frontier and minimum-variance portfolio positioning"
      }
    ]
  },
  "testing-asset-pricing-models": {
    "overview": "This project tests whether the CAPM and the Fama-French three-factor model can explain the returns of 25 portfolios sorted by size and book-to-market. It puts two foundational asset pricing models head to head to see which better explains real returns and whether abnormal returns (alphas) survive after the factors are accounted for.",
    "problem": "Asset pricing models are the benchmark analysts use to judge whether a portfolio earned a fair return for its risk, but they only work if they actually explain the cross-section of returns. CAPM claims market risk is all that matters, while Fama and French argued you also need size (SMB) and value (HML) factors, so this project asks which model fits better and whether mispricing remains.",
    "approach": "I built a modular Python program that downloads and aligns the Ken French data, converts portfolio returns to excess returns, and runs time-series regressions for all 25 portfolios under both models. The analysis window is the 372 months from January 1963 to December 1993 to line up with Fama and French's original work. I hand-coded the Gibbons-Ross-Shanken (GRS) F-test to jointly test whether all alphas are zero, and implemented the Fama-MacBeth two-pass procedure with an intercept and Shanken-corrected standard errors to estimate each factor's price of risk. Results were exported to a 12-sheet Excel workbook along with three diagnostic figures.",
    "methodology": [
      "Downloaded and aligned the Ken French 25 size/book-to-market portfolios and FF factors, monthly, 1963-1993 (372 obs)",
      "Computed excess returns and per-portfolio summary statistics",
      "Ran time-series regressions for all 25 portfolios under both CAPM and FF3F",
      "Hand-coded the Gibbons-Ross-Shanken (GRS) F-test for the joint hypothesis that all 25 alphas are zero",
      "Implemented the Fama-MacBeth two-pass cross-sectional procedure with an intercept",
      "Applied Shanken-corrected standard errors to the estimated factor risk premia"
    ],
    "results": "Adding size and value factors raised the average R-squared across the 25 portfolios from 0.77 under CAPM to 0.93 under FF3F, and cut the number of statistically significant alphas from 13 of 25 (CAPM) to 4 of 25 (FF3F), with average absolute alpha falling from 0.33% to 0.10% per month. Even so, the GRS test rejected both models (CAPM F = 2.68, p < 0.001; FF3F F = 1.99, p approximately 0.004), so some mispricing remains, concentrated in the small-cap extremes (Small-High alpha +0.33% per month, Small-Low -0.28%). In the Fama-MacBeth cross-section, only the value premium was reliably priced (HML +0.55% per month, Shanken t = 3.96), while the size premium was positive but insignificant (+0.19%, t = 1.21) and the market premium was weak and negative.",
    "results_table": [
      [
        "Metric",
        "CAPM",
        "FF3F"
      ],
      [
        "Average R-squared (25 portfolios)",
        "0.77",
        "0.93"
      ],
      [
        "GRS F-statistic",
        "2.68",
        "1.99"
      ],
      [
        "Significant alphas (|t| > 2)",
        "13 of 25",
        "4 of 25"
      ],
      [
        "Fama-MacBeth HML premium (Shanken t)",
        "-",
        "+0.55% (3.96)"
      ],
      [
        "Fama-MacBeth SMB premium (Shanken t)",
        "-",
        "+0.19% (1.21)"
      ]
    ],
    "takeaways": [
      "Adding size and value factors clearly improves the fit, explaining far more return variation and shrinking abnormal returns",
      "The value premium came through strongly (t approximately 4); size on its own was not consistently rewarded over this window",
      "Both models were still rejected by the GRS test, so real returns hold onto some mispricing the textbook factors miss",
      "Hand-coding the GRS and Shanken-corrected Fama-MacBeth procedures demonstrates rigorous, reproducible econometric testing"
    ],
    "images": [
      {
        "src": "assets/img/projects/testing-asset-pricing-models/fig1.png",
        "caption": "FF3F alphas across the 25 portfolios, sorted long vs short; Small-High is the largest positive, Small-Low the most negative"
      },
      {
        "src": "assets/img/projects/testing-asset-pricing-models/fig2.png",
        "caption": "Fama-French three-factor diagnostics: security characteristic lines and security market lines"
      },
      {
        "src": "assets/img/projects/testing-asset-pricing-models/fig3.png",
        "caption": "CAPM diagnostics: security characteristic line and cross-sectional security market line"
      }
    ]
  },
  "binary-RnD-portfolios": {
    "overview": "This project tests whether reporting R&D expenditure predicts abnormal stock returns by sorting the U.S. equity universe into R&D and no-R&D portfolios and measuring each one's CAPM alpha. It is an individual empirical asset pricing study built on a clean, survivorship-adjusted CRSP/Compustat pipeline spanning 1980 to 2022.",
    "problem": "Accounting rules force firms to expense R&D immediately, which raises a classic question: does the market underprice research-intensive firms so that they earn positive abnormal returns? This project tests the simplest version of that idea by sorting stocks on R&D status and checking whether either group beats the market on a risk-adjusted basis.",
    "approach": "I built the full CRSP/Compustat pipeline using WRDS, applying the assignment's sample filters, CCM linking, a one-year-lagged R&D signal, delisting-adjusted returns, and prior-month value weights. I formed four portfolios (R&D vs no-R&D, each in equal- and value-weighted versions) and estimated each one's CAPM alpha against the CRSP value-weighted market index, with significance tests. I then added robustness checks using 3-, 4-, and 12-month reporting lags and an investability screen to confirm the conclusion did not depend on timing conventions or micro-cap names.",
    "methodology": [
      "Built a CRSP/Compustat pipeline via WRDS with the assignment's sample filters and CCM linking",
      "Constructed a one-year-lagged R&D signal with July portfolio formation so only public information is used",
      "Compounded delisting returns into monthly returns to avoid survivorship bias",
      "Used prior-month market cap for value weights to avoid look-ahead in weighting",
      "Estimated single-factor CAPM alphas against the CRSP value-weighted index with t-stats and p-values",
      "Ran robustness checks across 3/4/12-month reporting lags and a $15M market-cap investability screen"
    ],
    "results": "None of the four portfolios earned a statistically significant alpha: all |t| values were below about 1.4 and all p-values above 0.18. Monthly alphas ranged from a few basis points to about a quarter of a percent (No R&D equal-weighted 0.160%, t = 1.20; No R&D value-weighted 0.054%, t = 0.93; With R&D equal-weighted 0.229%, t = 1.32; With R&D value-weighted 0.039%, t = 0.66). The R&D firms' higher returns came with a higher market beta (1.26 vs 1.07 equal-weighted), so the apparent edge is risk compensation rather than alpha, and the result held across all reporting-lag variants and the investability screen.",
    "results_table": [
      [
        "Portfolio (Weighting)",
        "Monthly alpha",
        "t-stat",
        "Beta"
      ],
      [
        "No R&D (Equal-weighted)",
        "0.160%",
        "1.20",
        "1.07"
      ],
      [
        "No R&D (Value-weighted)",
        "0.054%",
        "0.93",
        "0.91"
      ],
      [
        "With R&D (Equal-weighted)",
        "0.229%",
        "1.32",
        "1.26"
      ],
      [
        "With R&D (Value-weighted)",
        "0.039%",
        "0.66",
        "1.07"
      ]
    ],
    "takeaways": [
      "A clean, standard methodology shows R&D status alone does not predict abnormal returns relative to the market",
      "The higher returns of R&D firms are explained by their higher market beta, not by mispricing",
      "The null result is robust across 3-, 4-, and 12-month reporting lags and an investability screen",
      "A carefully built, survivorship-adjusted pipeline that controls for look-ahead bias is what makes the null result credible"
    ],
    "images": [
      {
        "src": "assets/img/projects/binary-RnD-portfolios/fig1.png",
        "caption": "Monthly CAPM alpha by portfolio with significance markers; no portfolio reaches statistical significance"
      }
    ]
  },
  "Credit_Card_Fraud_Detection": {
    "overview": "This project builds a supervised classification pipeline to flag fraudulent credit card transactions and explain which signals drive fraud. It compares four classifiers on a synthetic transaction dataset and prioritizes recall, since the cost of missing real fraud is high. The work matters because fraud is rare but expensive, so even small improvements in catching it while limiting false alarms have real business value.",
    "problem": "Credit card fraud accounts for only about 0.39 percent of transactions in the raw data of 555,719 records, a severe class imbalance that makes detection hard. The core questions are which customer and transaction features distinguish fraudulent charges, and how accurately fraud can be predicted while balancing recall against precision. Because the goal is detection, recall is weighted most heavily.",
    "approach": "I worked from a 10,000-row balanced sample that includes all 2,145 fraud rows plus 7,855 randomly sampled non-fraud rows using a fixed seed. Each transaction was enriched with engineered features such as customer age, a night-time flag, a weekend flag, log transaction amount, and customer-to-merchant distance, along with frequency and target encodings for high-cardinality fields. All encoders and scalers were fit on the training split only to avoid train and test leakage. Four classifiers were then trained and compared on a single shared stratified 80/20 split so the numbers are directly comparable. The pipeline also produced ROC, confusion-matrix, and feature-importance figures.",
    "methodology": [
      "Built a balanced 10,000-row sample (all 2,145 fraud rows plus 7,855 non-fraud) with a fixed random seed",
      "Engineered behavioral and time features: age, is_night, is_weekend, log_amt, and customer-to-merchant distance_km",
      "Applied train-only target and risk encodings to high-cardinality fields (merchant, category, job, city) to prevent leakage",
      "Trained and compared Decision Tree, KNN, Naive Bayes, and Logistic Regression on one shared stratified 80/20 split (seed 42)",
      "Evaluated with accuracy, precision, recall, F1, and ROC-AUC on the same 2,000-row test set",
      "Generated ROC overlay, confusion-matrix grid, and feature-importance charts for interpretation"
    ],
    "results": "On the shared stratified test set of 2,000 rows, the Decision Tree (depth 10) was the strongest model on every metric, reaching 96.2 percent accuracy, 92.7 percent precision, 89.3 percent recall, an F1 of 0.910, and a 0.971 ROC-AUC. KNN (k=7) followed closely at 94.9 percent accuracy and 0.963 ROC-AUC, while Naive Bayes (0.911 accuracy, 0.927 ROC-AUC) and Logistic Regression (0.902 accuracy, 0.943 ROC-AUC) trailed, especially on recall. Transaction amount was by far the dominant signal, accounting for about 72 percent of the tree's predictive importance, followed by night-time transactions and risky merchant categories.",
    "results_table": [
      [
        "Model",
        "Accuracy",
        "Recall",
        "ROC-AUC"
      ],
      [
        "Decision Tree (depth 10)",
        "0.962",
        "0.893",
        "0.971"
      ],
      [
        "KNN (k=7)",
        "0.949",
        "0.872",
        "0.963"
      ],
      [
        "Naive Bayes",
        "0.911",
        "0.737",
        "0.927"
      ],
      [
        "Logistic Regression",
        "0.902",
        "0.685",
        "0.943"
      ]
    ],
    "takeaways": [
      "A well-tuned decision tree captured non-linear interactions (like high amount combined with night-time) that linear and distance-based models missed",
      "Careful leakage control and a single shared split made the model comparison genuinely apples-to-apples",
      "Transaction amount and time-of-day were the clearest fraud signals, giving an interpretable basis for prioritizing reviews",
      "Results are on a balanced synthetic sample, so real deployment would re-evaluate with PR-AUC and cost-based threshold tuning on naturally imbalanced data"
    ],
    "images": [
      {
        "src": "assets/img/projects/Credit_Card_Fraud_Detection/fig1.png",
        "caption": "ROC curves for all four classifiers on the shared test set"
      },
      {
        "src": "assets/img/projects/Credit_Card_Fraud_Detection/fig2.png",
        "caption": "Confusion-matrix grid comparing model errors"
      },
      {
        "src": "assets/img/projects/Credit_Card_Fraud_Detection/fig3.png",
        "caption": "Feature importance, with transaction amount dominating"
      }
    ]
  },
  "medicine-data-warehouse-snowflake": {
    "overview": "This project builds an end-to-end cloud data warehouse in Snowflake over a public catalog of roughly 11,800 medicines, using a Bronze to Silver to Gold medallion architecture. The core work transforms messy free-text fields into a clean dimensional model that feeds three business reports and an interactive dashboard. It matters because the raw catalog buries its most useful information in unstructured strings that cannot be queried directly.",
    "problem": "A flat catalog of about 11,800 medicines packs its most useful fields, including composition, uses, and side effects, into messy free-text strings. That format makes it impossible to answer practical questions about manufacturer quality, top medicines, or ingredient performance. The project models this raw data into a clean, queryable warehouse and delivers reporting on top of it.",
    "approach": "I helped load the raw CSV verbatim into a Bronze layer of about 11,825 rows, then designed a Silver dimensional model with medicine and manufacturer dimensions plus child and bridge tables. Multi-step SQL using regex, LATERAL FLATTEN, and array aggregation parsed the free-text composition, uses, and side-effects fields into tidy one-value-per-row tables. Three auto-refreshing Gold dynamic tables were built, one per business question, and surfaced through a Streamlit-in-Snowflake dashboard with interactive Plotly charts. An incremental load was simulated and verified to flow through all three layers, and Snowflake Cortex AI features added LLM summaries, semantic search, and natural-language querying.",
    "methodology": [
      "Loaded the raw Kaggle CSV into a Bronze layer (about 11,825 rows) without transformation",
      "Designed a Silver dimensional model with medicine and manufacturer dimensions plus child/bridge tables",
      "Parsed free-text fields with multi-step SQL using regex, LATERAL FLATTEN, and array aggregation",
      "Built three auto-refreshing Gold dynamic tables, one per business question",
      "Created a Streamlit-in-Snowflake dashboard with three interactive Plotly visualizations",
      "Validated an incremental load end to end and added Snowflake Cortex AI features (COMPLETE, SUMMARIZE, Cortex Search, SENTIMENT)"
    ],
    "results": "The three Gold tables answered the project's business questions directly. For manufacturer quality, Tidal Laboratories Pvt Ltd led among manufacturers with at least five medicines, with a quality score of 0.712. The top-medicines leaderboard topped out at 100 percent excellent reviews, and the ingredient analysis found Metformin to be the most common ingredient, with the top 30 ingredients used in roughly 142 medicines on average. The incremental-load test confirmed new data propagated correctly across all three layers, including a new GSK medicine appearing in Gold.",
    "results_table": [
      [
        "Business question",
        "Gold table",
        "Headline finding"
      ],
      [
        "Highest-quality manufacturers",
        "DM_MANUFACTURER_PERFORMANCE",
        "Tidal Laboratories Pvt Ltd leads, score 0.712"
      ],
      [
        "Best-satisfaction medicines",
        "DM_TOP_MEDICINES",
        "Leaderboard tops out at 100% excellent reviews"
      ],
      [
        "Common/best ingredients",
        "DM_INGREDIENT_ANALYSIS",
        "Metformin most common; top 30 used in ~142 medicines on average"
      ]
    ],
    "takeaways": [
      "A medallion architecture turned an unqueryable free-text catalog into clean, reportable business tables",
      "The hardest and most valuable work was the Silver-layer SQL that parsed unstructured strings into a tidy dimensional model",
      "Auto-refreshing dynamic tables and a verified incremental load show the pipeline keeps reports current as new data arrives",
      "Snowflake Cortex AI added practical LLM features (summaries, semantic search, natural-language querying) on top of the structured warehouse"
    ],
    "images": [
      {
        "src": "assets/img/projects/medicine-data-warehouse-snowflake/fig1.png",
        "caption": "Bronze, Silver, and Gold warehouse schema"
      }
    ]
  },
  "movies-to-books-recommendation-system": {
    "overview": "This project tests whether large language model embeddings can recommend books from a user's movie taste alone, with no shared users or ratings between the two domains. It places Rotten Tomatoes movies and millions of Amazon book reviews into one shared semantic space and recommends across that bridge. It matters because it tackles the cold-start problem, where a user is rich in one domain and empty in another.",
    "problem": "Recommenders break down when a user has history in one domain but none in the target domain, for example a reader with a deep movie history and zero book ratings on platforms that share no user IDs. Traditional collaborative filtering treats that user as an empty row and cannot make a recommendation. The project asks whether embeddings can bridge movies and books through meaning alone.",
    "approach": "The team built one 768-dimensional vector per movie and book by embedding plot, reviews, metadata, and rating text with the all-mpnet-base-v2 sentence transformer, then fusing them with a weighted average. Zero-shot retrieval in the shared space was compared against a small MLP mapping network trained with triplet loss on synthetic movie-book pairs. A book-only neural collaborative filtering model served as an in-domain anchor. Everything was evaluated with ranking metrics, a Nolan-style user case study, and embedding-space diagnostics on the full Kaggle datasets.",
    "methodology": [
      "Embedded plot, reviews, metadata, and rating text into 768-d vectors with all-mpnet-base-v2 and fused them by weighted average",
      "Implemented zero-shot cross-domain retrieval in the shared embedding space",
      "Trained a small MLP mapping network with triplet loss on synthetic movie-book pairs",
      "Built a book-only NCF baseline as an in-domain reference point",
      "Evaluated with HitRate@10, NDCG@10, Recall@10, Precision@10, and GenreMatch@1 on about 48k synthetic pairs",
      "Ran a 26-movie Nolan-style user case study and t-SNE/PCA embedding diagnostics"
    ],
    "results": "On about 48,000 cross-domain synthetic pairs, zero-shot retrieval led the ranking metrics with a HitRate@10 of 0.4625 and NDCG@10 of 0.2361, versus 0.3055 and 0.1666 for the learned mapping, though the team notes the evaluation pairs were built from the zero-shot neighbor space. The learned mapping won category alignment with a GenreMatch@1 of 0.4060 against 0.3500, and it sharpened the signal-to-noise gap by pushing random-pair cosine similarity down from 0.254 to 0.073 while keeping true pairs near 0.56. The book-only NCF baseline reached about 0.24 HitRate@10 in-domain and could not operate cross-domain at all. In the user case study, recommendations showed about 0.70 genre overlap with the user's movie genres and an average book rating of 4.18 out of 5.",
    "results_table": [
      [
        "Metric",
        "Zero-shot",
        "Learned mapping"
      ],
      [
        "HitRate@10",
        "0.4625",
        "0.3055"
      ],
      [
        "NDCG@10",
        "0.2361",
        "0.1666"
      ],
      [
        "GenreMatch@1",
        "0.3500",
        "0.4060"
      ],
      [
        "Random-pair cosine",
        "0.254",
        "0.073"
      ]
    ],
    "takeaways": [
      "Sentence-transformer embeddings can bridge two domains by meaning alone, enabling recommendations where collaborative filtering cannot start",
      "Zero-shot retrieval and a learned mapping trade off differently: raw ranking recall versus cleaner genre alignment and sharper signal-to-noise",
      "The NCF baseline confirms a true cold-start gap, since an in-domain recommender cannot operate cross-domain",
      "The team reads its own metrics honestly, noting the evaluation pairs favor the zero-shot approach"
    ],
    "images": [
      {
        "src": "assets/img/projects/movies-to-books-recommendation-system/fig1.png",
        "caption": "t-SNE of movie and book embeddings in the shared space"
      },
      {
        "src": "assets/img/projects/movies-to-books-recommendation-system/fig2.png",
        "caption": "Semantic genre profiles across domains"
      },
      {
        "src": "assets/img/projects/movies-to-books-recommendation-system/fig3.png",
        "caption": "Cross-domain similarity heatmap between genres and categories"
      }
    ]
  },
  "Machine-Learning-Austin-Housing-Price-Prediction-Project": {
    "overview": "This project builds a spatially-aware machine learning pipeline in R to predict Austin home sale prices for a graduate prediction contest. It pairs careful feature engineering, including GIS-based location features, with a comparison of six tree-based model families. It matters as a clear demonstration that thoughtful features often outperform reaching for a fancier algorithm.",
    "problem": "Given thousands of Austin home listings with structural, location, and school attributes, the task is to predict sale price on a held-out validation set as accurately as possible. The contest emphasized a central machine learning lesson: smart feature engineering often beats a more complex model. Accurate price prediction is also directly useful for buyers, sellers, and analysts in a fast-moving market.",
    "approach": "I explored and screened about 30 raw variables for redundancy and predictive value, removing issues like collinear date fields. The standout work was engineering location intelligence with GIS, computing each home's distance to the Colorado River and to downtown from OpenStreetMap data along with directional and zone features. I added derived features such as log transforms for skewed measures and ratio features like baths-per-bedroom, lot-per-square-foot, a school-quality score, and an amenity score. Six model families were trained and tuned on a log-price target with a fixed train/test split and 10-fold cross-validation, then the chosen model was retrained on the full dataset to generate the contest submission.",
    "methodology": [
      "Screened about 30 raw variables for redundancy and predictive value across roughly 13,000 Austin homes",
      "Engineered GIS location features (distance to the Colorado River and downtown) from OpenStreetMap with sf and osmdata",
      "Built derived features: log transforms, baths-per-bedroom, lot-per-square-foot, school-quality score, and amenity score",
      "Modeled a log-price target with a fixed train/test split and 10-fold cross-validation",
      "Trained and tuned six families: regression trees, pruned trees, bagging, random forest (mtry sweep), XGBoost, and BART",
      "Retrained the chosen model on the full dataset to produce the contest submission"
    ],
    "results": "The tree ensembles clustered closely, and a tuned Random Forest edged out the field with the best held-out test RMSE of about 148.67 (in $000s, roughly $149K). Bagging followed at 150.53, XGBoost at 151.26, and BART at 157.33, while an unpruned regression tree trailed at 181.28. The most important predictors were living area, zip code, distance to the Colorado River, and distance to downtown, a data-driven confirmation that location dominates Austin home prices and validation of the engineered distance features.",
    "results_table": [
      [
        "Model",
        "Test RMSE ($000s)"
      ],
      [
        "Random Forest (best mtry)",
        "148.67"
      ],
      [
        "Bagging",
        "150.53"
      ],
      [
        "XGBoost",
        "151.26"
      ],
      [
        "BART",
        "157.33"
      ],
      [
        "Regression Tree (unpruned)",
        "181.28"
      ]
    ],
    "takeaways": [
      "Engineered GIS distance features became some of the strongest predictors, showing feature work can outweigh algorithm choice",
      "Tree ensembles performed similarly, with a tuned Random Forest taking a narrow lead",
      "The important predictors confirm that location rules Austin real estate",
      "A disciplined workflow with cross-validation and a fixed split produced a defensible, reproducible contest submission"
    ],
    "images": [
      {
        "src": "assets/img/projects/Machine-Learning-Austin-Housing-Price-Prediction-Project/fig1.png",
        "caption": "Geographic heatmap of Austin home prices, highlighting the high-price corridor west of downtown and along the river"
      }
    ]
  },
  "airline-pricing-dynamic-programming-optimization": {
    "overview": "This project models how an airline should price and overbook a single flight across a 365-day booking window to maximize expected discounted profit. It pairs a finite-horizon dynamic program with a forward simulation to produce a clear, defensible overbooking recommendation. The work matters because overbooking is a real revenue-management lever where getting the limit wrong is costly in both directions.",
    "problem": "An airline sells coach and first-class tickets for one flight over 365 days, choosing a price per cabin each day that sets the chance of a sale. Because some passengers no-show, the airline can profitably sell more tickets than seats, but bumping too many coach passengers is expensive (50 dollars into first class or 425 dollars off the flight). The question is what pricing and overbooking policy maximizes expected discounted profit and how aggressively the airline should overbook.",
    "approach": "I formulated the problem as a backward-induction dynamic program over the state of days remaining, coach tickets sold, and first-class tickets sold, with an exact binomial terminal condition for the expected overbooking cost. I swept the overbooking limit from plus 5 to plus 20 extra coach seats to find the profit-maximizing cap. I then compared that simple fixed cap against a more flexible no-sale policy that can pause coach sales on any day. Finally I ran a full sensitivity analysis on each demand probability, added a seasonality extension, and validated the policies with a 10,000-run forward simulation. All inputs are defined parametrically in code, so the analysis needs no external dataset.",
    "methodology": [
      "Backward-induction dynamic programming over the (days remaining, coach sold, first-class sold) state with a Bellman value function",
      "Exact binomial show-up distributions to compute the expected overbooking cost at departure",
      "Overbooking-limit sweep from plus 5 to plus 20 extra coach seats to locate the optimum",
      "Comparison of a fixed-cap policy against a flexible no-sale policy that can pause sales daily",
      "Sensitivity analysis perturbing each demand probability up and down, plus a seasonality extension",
      "10,000-run forward Monte Carlo simulation (seed 42) measuring profit, volatility, overbooking frequency, and passengers bumped"
    ],
    "results": "Overbooking coach by plus 9 seats (selling up to 109) is optimal, yielding 42,171.35 dollars in expected discounted profit versus 41,909.75 dollars for the plus 5 baseline. The profit curve is asymmetric: moving from plus 5 to the plus 9 optimum adds about 262 dollars while over-overbooking all the way to plus 20 costs only about 114 dollars, so under-overbooking is roughly twice as costly as over-overbooking. The flexible no-sale policy earns 42,177.14 dollars, only 5.79 dollars more than the best fixed cap, and in simulation it actually performs worse operationally (higher overbooking cost and more passengers bumped). The forward simulation gave a mean profit of 41,864.32 dollars (std 894.41) for the fixed cap, landing within about 7 dollars of the dynamic-program value and confirming the two methods agree. First-class demand at the 500 dollar price was the most sensitive input, with an 1,800 dollar profit swing across plus or minus 10 percentage points.",
    "results_table": [
      [
        "Policy / scenario",
        "Expected discounted profit"
      ],
      [
        "Baseline (+5 seats)",
        "$41,909.75"
      ],
      [
        "Optimal hard cap (+9 seats)",
        "$42,171.35"
      ],
      [
        "Flexible no-sale policy",
        "$42,177.14 (+$5.79)"
      ],
      [
        "Simulation, fixed-cap +9",
        "mean $41,864.32 (std $894.41)"
      ]
    ],
    "takeaways": [
      "Overbooking is clearly profitable, and because under-overbooking hurts about twice as much as over-overbooking, the airline should lean toward selling slightly more when uncertain",
      "The simpler fixed-cap policy is the practical recommendation: the flexible rule adds only about 5 dollars while bumping more passengers and adding volatility",
      "The strategy is robust, since no tested demand perturbation makes overbooking unprofitable, and better forecasting pays off most on first-class demand",
      "Agreement of the simulated mean with the dynamic-program value within about 7 dollars is a strong internal validity check"
    ],
    "images": [
      {
        "src": "assets/img/projects/airline-pricing-dynamic-programming-optimization/fig1.png",
        "caption": "Expected profit versus overbooking limit alongside the value function"
      },
      {
        "src": "assets/img/projects/airline-pricing-dynamic-programming-optimization/fig2.png",
        "caption": "Sensitivity of profit to each demand probability"
      },
      {
        "src": "assets/img/projects/airline-pricing-dynamic-programming-optimization/fig3.png",
        "caption": "Simulated profit distribution across 10,000 runs"
      }
    ]
  },
  "marketing-budget-optimization": {
    "overview": "This project formulates a 10 million dollar marketing budget allocation across ten advertising channels as a mathematical optimization problem, where each channel's return on investment is a tiered, piecewise-constant function of spend. It shows how the right model formulation changes when ROI assumptions break standard concavity, and it stress-tests the resulting plan. The work matters because budget decisions of this scale are highly sensitive to which ROI estimate turns out to be correct.",
    "problem": "A chief marketing officer must split a 10 million dollar budget across ten channels whose ROI is a step function of how much is spent, subject to management rules (Print plus TV at or below Facebook plus Email, social at least twice search, and at most 3 million dollars per channel). The goal is the allocation that maximizes total return. It is worth solving because acting on a wrong ROI estimate can forfeit a large share of the achievable return.",
    "approach": "When ROI declines with spend the total return is concave, so I solved the allocation as a linear program over per-tier variables. When a second firm's estimates rose in later tiers and broke concavity, a plain LP would illegally skip cheaper early tiers, so I reformulated it as a mixed-integer program using SOS2 piecewise-linear constraints. I cross-evaluated each allocation under the other firm's ROI to measure the cost of acting on a wrong estimate, then added binary on or off variables to enforce minimum-spend rules. Finally I modeled reinvestment by solving 12 sequential monthly MIPs where half of each month's return rolls into the next month's budget, and I checked month-to-month stability. Everything was built in Python with Gurobi.",
    "methodology": [
      "Linear program over per-tier variables for the concave ROI case",
      "Mixed-integer program with SOS2 convex-combination constraints for the non-concave case",
      "Cross-evaluation of each allocation against the other firm's ROI to price estimation error",
      "Binary on or off variables to enforce minimum-investment thresholds per channel",
      "Twelve sequential monthly MIPs with a budget that grows by reinvesting half of each month's return",
      "Month-to-month swing analysis and a specification for a joint 12-month stabilizing model"
    ],
    "results": "On the concave firm-1 ROI, the LP optimum returned 543,640 dollars (5.44 percent on 10 million dollars), allocating 3 million dollars each to TV, Instagram, and Email plus 1 million dollars to AdWords. On the non-concave firm-2 ROI, the MIP optimum returned 452,827 dollars (4.53 percent), shifting spend to Print and Facebook at 3 million dollars each, AdWords at 2.33 million dollars, and LinkedIn at 1.67 million dollars. Cross-evaluation showed that acting on the wrong allocation costs between 38.7 and 49.4 percent of achievable return, which justifies the 3 million dollar per-channel cap as a diversification hedge. Reinvesting half of each month's return grew the budget from 10 million to 13.23 million dollars (plus 32.3 percent) over the year for a total annual return of 7.08 million dollars, with the best month October (5.97 percent) and the worst February (4.10 percent). The monthly plan was not stable, with 9 of 10 channels swinging by more than 1 million dollars in some month.",
    "results_table": [
      [
        "Scenario",
        "Optimal return"
      ],
      [
        "Concave ROI (LP)",
        "$543,640 (5.44%)"
      ],
      [
        "Non-concave ROI (MIP)",
        "$452,827 (4.53%)"
      ],
      [
        "Cost of wrong allocation",
        "38.7%-49.4% of return lost"
      ],
      [
        "Reinvestment, budget growth",
        "$10M to $13.23M (+32.3%)"
      ],
      [
        "Reinvestment, annual return",
        "$7.08M"
      ]
    ],
    "takeaways": [
      "Matching the model to the ROI structure matters: a non-concave return profile requires a MIP with SOS2 constraints, not a plain LP",
      "The high cost of acting on a wrong ROI estimate (up to about 49 percent) makes the per-channel spending cap a sensible diversification hedge",
      "Reinvesting returns compounds the budget by roughly a third over a year, materially increasing total return",
      "An unconstrained monthly plan is too volatile to execute, motivating an explicit stability constraint in a joint model"
    ],
    "images": [
      {
        "src": "assets/img/projects/marketing-budget-optimization/fig1.png",
        "caption": "Return given up when each firm's allocation faces the other firm's true ROI"
      },
      {
        "src": "assets/img/projects/marketing-budget-optimization/fig2.png",
        "caption": "Monthly channel allocations under the reinvestment model"
      }
    ]
  },
  "newsvendor-pricing-optimization": {
    "overview": "This project decides how a publisher should jointly price and produce a demand-uncertain, price-sensitive product to maximize expected profit. It then answers the practical management question of whether switching from the firm's existing standard newsvendor model is actually worth it. The work matters because it separates the value of better cost modeling from the value of price optimization, giving an honest answer to a real decision.",
    "problem": "A publisher prints a product whose demand is random and price-sensitive: each unit costs 0.50 dollars to produce, shortfalls can be rush-ordered at 0.75 dollars per unit, and overproduction is disposed of at 0.15 dollars per unit. Given 99 daily price and demand observations, the goal is to choose the price and the print quantity that maximize expected profit. The follow-up question is whether replacing the firm's current standard newsvendor model raises profit enough to justify the change.",
    "approach": "I fit a linear regression of demand on price and used its residuals as demand scenarios. I solved the fixed-price quantity decision as a linear program in Gurobi, linearizing the shortage and excess terms with auxiliary variables. I then made price a decision variable and solved the joint price and quantity problem as a convex quadratic program, exploiting the negative price coefficient to keep the revenue term concave. A 500-replication bootstrap quantified how stable the optimal price, quantity, and profit are to sampling noise. Finally I built the boss's standard newsvendor model and compared all decisions on a single real-world profit metric.",
    "methodology": [
      "OLS regression fitting demand as a function of price, with residuals reused as demand scenarios",
      "Linear program for the fixed-price optimal print quantity, with positive-part terms linearized",
      "Convex quadratic program for the joint price and quantity decision, using the negative slope to keep revenue concave",
      "500-replication bootstrap to measure stability of the optimal price, quantity, and profit",
      "Reconstruction of the standard newsvendor model and evaluation of every decision on the firm's true cost structure",
      "Decomposition of the profit gain into cost-modeling and price-optimization components"
    ],
    "results": "The fitted demand curve was Demand approximately 1924.72 minus 1367.71 times Price, so demand is strongly price-sensitive. The joint price and quantity model recommended a price of 0.954 dollars and a quantity of 535 units for an expected profit of 234.42 dollars, beating the fixed-price benchmark of 231.48 dollars (at price 1, quantity 472). Compared on the firm's true costs, the boss's standard model earned 222.63 dollars, so switching to the joint model raised expected profit by 11.80 dollars per cycle, a 5.3 percent gain. That gain decomposes into about 8.86 dollars from modeling the firm's true rush and disposal costs and about 2.94 dollars from optimizing price. Across 500 bootstrap resamples the optimal price was remarkably stable (mean 0.955, std 0.014) while quantity was more sensitive (mean 535, std 35).",
    "results_table": [
      [
        "Decision",
        "Expected profit (true costs)"
      ],
      [
        "Boss standard newsvendor, p=1, q=570",
        "$222.63"
      ],
      [
        "Right cost model, fixed p=1, q=472",
        "$231.48"
      ],
      [
        "Joint price-quantity model, p=0.954, q=535",
        "$234.42"
      ],
      [
        "Profit lift vs boss",
        "+$11.80 (+5.3%)"
      ]
    ],
    "takeaways": [
      "Jointly optimizing price and quantity beats the standard model by 5.3 percent on the firm's real costs",
      "Most of the gain comes from modeling the true rush and disposal cost structure rather than from price optimization, an honest decomposition for a switch decision",
      "The recommended price is highly stable to sampling noise, while the quantity is more sensitive, which management can plan around",
      "The recommendation holds because the firm genuinely faces rush and disposal costs, not because the existing model's math was wrong for its own assumptions"
    ],
    "images": [
      {
        "src": "assets/img/projects/newsvendor-pricing-optimization/fig1.png",
        "caption": "Expected profit by decision and the profit gain decomposed"
      },
      {
        "src": "assets/img/projects/newsvendor-pricing-optimization/fig2.png",
        "caption": "Fitted price-demand curve and residuals"
      },
      {
        "src": "assets/img/projects/newsvendor-pricing-optimization/fig3.png",
        "caption": "Expected profit versus print quantity"
      }
    ]
  },
  "social-media-influence-analytics": {
    "overview": "This project builds a model that decides which of two Twitter users is more influential, identifies what truly drives influence, and prices that influence in dollars for a retailer running a promotion. It then applies the model to a real Twitter conversation to rank the most influential accounts. The work matters because it connects a predictive model directly to a business decision about where promotional spending earns the most return.",
    "problem": "Brands spend heavily on social-media influencers, but identifying who actually is one and knowing what reaching the right person is worth in dollars is hard. The first question is which of two users, each described by activity metrics, is more influential and what drives that. The second is who the top influencers are in a live Twitter conversation and what targeting them is worth to a retailer compared with spending blindly.",
    "approach": "For the predictive part I trained a logistic-regression classifier on 5,500 labelled user pairs, applying a log-ratio transform of log(1+A) minus log(1+B) to tame the extremely heavy-tailed engagement counts, then min-max scaled the features. I quantified the financial value of the model using the assignment's economics (per-follower buy probabilities, a 10 dollar margin, and the retailer's pay structure), comparing profit against spending blindly and against a perfect model. For the network part I parsed roughly 3,900 tweets into a directed interaction network of retweets, quotes, replies, and mentions, then computed degree, betweenness, and closeness centralities. I combined those centralities into a single influence score weighted by the model coefficients to rank the top 20 accounts.",
    "methodology": [
      "Logistic regression on 9 log-ratio features, with a log(1+A) minus log(1+B) transform to handle heavy-tailed counts",
      "Correlation check and removal of two near-collinear features before modeling",
      "5-fold cross-validation to confirm the in-sample accuracy is not overfit",
      "Profit quantification from the assignment economics, comparing the model against no analytics and a perfect model",
      "Parsing of about 3,900 tweets into a directed, weighted interaction network",
      "Weighted in-degree, betweenness, and closeness centralities combined into a model-weighted influence score"
    ],
    "results": "The log-ratio logistic regression reached 77.0 percent accuracy, with in-sample and 5-fold cross-validation agreeing, lifting accuracy from about 68 percent for a naive difference approach. The strongest predictors of influence were being listed and retweeted by others rather than raw posting volume, which actually carried a slightly negative coefficient. Translated into the retailer's promotion economics, the model raised net profit from 5.32 million dollars with no analytics to 7.43 million dollars, a 2.11 million dollar lift that captures roughly 78 percent of the 8.01 million dollar perfect-model ceiling. The interaction network spanned 5,199 users and 4,037 weighted edges and was hub-and-spoke in structure, with closeness tracking in-degree almost perfectly (r about 0.998). The top-ranked influencer was @BarackObama with 164 weighted references.",
    "results_table": [
      [
        "Metric",
        "Value"
      ],
      [
        "Accuracy",
        "77.0% (in-sample = 5-fold CV)"
      ],
      [
        "Net profit, no analytics",
        "$5.32M"
      ],
      [
        "Net profit, with model",
        "$7.43M"
      ],
      [
        "Net profit, perfect model",
        "$8.01M"
      ],
      [
        "Profit lift from model",
        "$2.11M (about 78% of ceiling)"
      ],
      [
        "Top influencer",
        "@BarackObama (164 weighted references)"
      ]
    ],
    "takeaways": [
      "Being listed and retweeted by others drives influence far more than posting volume, which is mildly negative, so activity is not influence",
      "A simple log-ratio transform meaningfully improved accuracy by taming heavy-tailed engagement counts",
      "The model translates into a 2.1 million dollar profit lift for targeted promotion spending, capturing most of the perfect-model opportunity",
      "The conversation's network is hub-and-spoke, so reach concentrates in a few highly referenced accounts and betweenness adds little signal"
    ],
    "images": [
      {
        "src": "assets/img/projects/social-media-influence-analytics/fig1.png",
        "caption": "Most-referenced accounts in the conversation, led by @BarackObama"
      },
      {
        "src": "assets/img/projects/social-media-influence-analytics/fig2.png",
        "caption": "Hub-and-spoke structure of the retweet interaction network"
      },
      {
        "src": "assets/img/projects/social-media-influence-analytics/fig3.png",
        "caption": "Relative importance of each predictor of influence"
      }
    ]
  },
  "goodreads-bipartite-network-recommender": {
    "overview": "This project treats Goodreads reading behavior as a network, building a two-mode (bipartite) graph of 404 books and 13,783 reviewers connected by 60,600 review interactions. I used it to build book recommenders and detect reading communities, showing how network structure alone can power personalization and discovery.",
    "problem": "Goodreads connects readers to books through reviews, a structure that is naturally bipartite since edges only ever run reader-to-book. The questions were how to visualize a graph this sparse, whether recommending on the bipartite graph directly beats working on a flattened one-mode projection, and whether readers organize into taste communities a platform could use to personalize.",
    "approach": "I built the reader-book bipartite network in networkx and visualized it with four sampling-based layouts so the sparse structure stays legible. I then built two recommenders and compared what each surfaces: a bipartite one that finds a reader's nearest reading twins by Jaccard similarity and weights recommendations by similarity, and a unipartite one that projects to a book-book graph weighted by shared reviewers with popularity damping. For community detection I ran greedy modularity on the projection, and for bonus credit implemented bipartite spectral co-clustering from scratch to cluster books and readers jointly on the two-mode graph, scored with Barber's bipartite modularity.",
    "methodology": [
      "Constructed a bipartite reader-book graph in networkx (404 books, 13,783 readers, 60,600 edges, density approximately 0.0006)",
      "Visualized the sparse network with edge-sampled spring, Kamada-Kawai, node-sampled, and two-layer bipartite layouts",
      "Built a bipartite recommender using Jaccard similarity on readers' book sets to find nearest reading twins",
      "Built a unipartite recommender on the book-book projection, weighting edges by shared reviewers and damping popularity with a log transform",
      "Ran greedy modularity community detection on the pruned projection (edges with 10 or more shared reviewers)",
      "Implemented Dhillon spectral co-clustering by hand to cluster books and readers together, scored with Barber's bipartite modularity"
    ],
    "results": "The network spans 404 books and 13,783 readers across 60,600 edges, with 6,049 multi-book readers carrying the cross-book signal. Across 500 readers with 5 or more books, the bipartite and unipartite recommenders produced completely different top-5 lists for 46.6% of them, and the bipartite recommender surfaced 400 unique titles the unipartite one never did (versus 204 the other way) because it routes through individual readers and crosses genre lines. The pruned projection (403 books, 34,841 edges) split into 3 communities of 196, 170, and 37 books (classic/literary, contemporary/popular, and thrillers). My from-scratch spectral co-clustering produced 3 joint book-and-reader co-clusters with Barber modularity Q_B = 0.24 (0.27 at K=4), moderately agreeing with the projection (adjusted Rand index approximately 0.40) while cleanly isolating a tight fantasy/series-continuation cohort the projection scatters.",
    "results_table": [
      [
        "Metric",
        "Value"
      ],
      [
        "Network size",
        "404 books, 13,783 readers, 60,600 edges"
      ],
      [
        "Recommender divergence (500 readers, 5+ books)",
        "46.6% completely different top-5"
      ],
      [
        "Unique titles only bipartite recommender found",
        "400 (vs 204 unipartite)"
      ],
      [
        "Projection communities",
        "3 (196 / 170 / 37 books)"
      ],
      [
        "Bipartite-direct co-clusters",
        "Barber modularity 0.24 (0.27 at K=4)"
      ]
    ],
    "takeaways": [
      "Working on the bipartite graph directly surfaces far more cross-genre discoveries than a flattened projection, since it routes recommendations through individual readers",
      "The two recommenders diverge for nearly half of active readers, showing the modeling choice has a large practical effect on what users would see",
      "Co-clustering the two-mode graph segments readers as well as books, giving a platform ready-made taste cohorts for personalization",
      "Implementing spectral co-clustering from scratch enabled community detection that off-the-shelf networkx tooling cannot do on bipartite graphs"
    ],
    "images": [
      {
        "src": "assets/img/projects/goodreads-bipartite-network-recommender/fig1.png",
        "caption": "Books and a sample of readers plotted in the shared spectral embedding that lets the method cluster both at once"
      },
      {
        "src": "assets/img/projects/goodreads-bipartite-network-recommender/fig2.png",
        "caption": "Two-layer bipartite layout of the reader-book network"
      },
      {
        "src": "assets/img/projects/goodreads-bipartite-network-recommender/fig3.png",
        "caption": "Communities in the book-book projection"
      }
    ]
  },
  "entry-level-luxury-brand-analysis": {
    "overview": "This project mines roughly 10,000 Edmunds enthusiast-forum posts from 2002 to 2007 to reconstruct the entry-level luxury sedan market from how buyers actually talk, rather than from surveys or sales data. Acting as analytics consultants for J.D. Power, the goal was to surface the real competitive set, brand associations, the attributes that dominate the conversation, and the brand people most want to own.",
    "problem": "J.D. Power wanted a competitive read on the entry-level luxury sedan market built from social-media conversation instead of survey or sales figures. The task was to determine which brands really compete, which are discussed together, which product attributes drive the conversation, and which brand is the most aspirational, all from unstructured forum text.",
    "approach": "I built a Selenium and BeautifulSoup scraper that strips reply block-quotes so quoted posts are never double-counted, collecting 9,977 usable posts. I tested Zipf's law econometrically over the full vocabulary, then wrote a high-precision brand recognizer that maps brand names and unambiguous era model codes (like g35, is300, e46, cts, tl) to brands, counting each brand at most once per post. From there I computed pairwise co-occurrence lift, projected brands into a 2-D map with multidimensional scaling on 1/lift distances, ran an attribute-to-brand lift analysis using attribute lexicons, and measured aspiration as the lift between ownership-desire language and each brand.",
    "methodology": [
      "Scraped the Edmunds forum with Selenium and BeautifulSoup, removing blockquote elements to prevent double-counting",
      "Tested Zipf's law by regressing log frequency on log rank across all word types",
      "Built a whole-token brand recognizer keyed on names and digit-bearing model codes to avoid false positives",
      "Computed pairwise brand lift as P(A,B)/(P(A)P(B)) to measure co-occurrence strength",
      "Ran multidimensional scaling on 1/lift distances to draw a 2-D brand map",
      "Measured attribute-to-brand lift with attribute lexicons and quantified aspiration from ownership-desire language"
    ],
    "results": "The vocabulary is strongly Zipf-like with a log-log R-squared of 0.98 and estimated exponent of about 1.46. BMW anchors the conversation at 36.2% of posts, followed by Acura (20.3%), Infiniti (18.4%), Lexus (14.8%), Cadillac (10.7%), and Audi (9.4%). The strongest luxury association is Audi and Mercedes-Benz (lift 3.02), and the MDS map (stress-1 approximately 0.19) resolves four neighborhoods: mainstream Japanese, established luxury, Acura-Infiniti sport-luxury, and Cadillac standing alone. Performance (37.4%) and Price/Value (28.1%) dominate the attribute conversation, with Lexus owning luxury and comfort and Cadillac owning styling. Audi emerged as the most aspirational brand, with the highest ownership-desire lift (1.58) among robust-sample luxury brands despite being discussed less than BMW or Acura.",
    "results_table": [
      [
        "Metric",
        "Value"
      ],
      [
        "Usable posts analyzed",
        "9,977 (2002-2007)"
      ],
      [
        "Top brand",
        "BMW (36.2% of posts)"
      ],
      [
        "Strongest luxury pair",
        "Audi-Mercedes-Benz (lift 3.02)"
      ],
      [
        "Top attribute",
        "Performance (37.4%)"
      ],
      [
        "Most aspirational brand",
        "Audi (ownership-desire lift 1.58)"
      ]
    ],
    "takeaways": [
      "Online conversation alone can reconstruct an intuitive competitive map, with BMW anchoring the segment and Audi-Mercedes-Benz as the tightest luxury pair",
      "Attributes are differentiated by brand: Lexus owns comfort and luxury while Cadillac owns styling, and performance is undifferentiated table-stakes",
      "Aspiration and discussion volume diverge, with Audi wanted more than its share of conversation would predict",
      "A high-precision brand recognizer that uses unambiguous model codes keeps brand counts conservative and trustworthy"
    ],
    "images": [
      {
        "src": "assets/img/projects/entry-level-luxury-brand-analysis/fig1.png",
        "caption": "MDS brand map showing four competitive neighborhoods"
      },
      {
        "src": "assets/img/projects/entry-level-luxury-brand-analysis/fig2.png",
        "caption": "Zipf's law fit: log frequency regressed on log rank"
      }
    ]
  },
  "crowdsourced-beer-recommender-system": {
    "overview": "This project builds the core of a crowdsourced content-based recommender: a customer names a few attributes they want and the system returns three relevant picks. Using 3,034 BeerAdvocate reviews across 249 top-rated craft beers as the test bed, it turns rich free-text reviews into a ranking that matches a specific request rather than just overall popularity.",
    "problem": "A crowdsourced recommender should take a few desired product attributes and return a short, relevant shortlist. Beer reviews are a strong test case because they are dense with sensory vocabulary, and the challenge is converting thousands of free-text reviews into a ranking that reflects what a specific customer actually asked for, not just which beers are most popular.",
    "approach": "I collected roughly 3,000 reviews and derived the customer's three target attributes from the data itself using word-frequency and lift analysis, which surfaced chocolate, dark, and coffee. I then recommended beers four ways and compared them: TF-IDF bag-of-words, spaCy pretrained word vectors, custom Word2Vec embeddings trained on the reviews, and a naive highest-rated baseline. Each beer's reviews were pooled into one document, the customer query was placed in the same vector space, and beers were ranked by a composite score blending cosine similarity (40%), average rating (30%), sentiment (20%), and review count (10%).",
    "methodology": [
      "Derived customer attributes (chocolate, dark, coffee) from word-frequency and lift co-occurrence analysis on the reviews",
      "Pooled each beer's reviews into a single document and embedded the query in the same vector space",
      "Built a TF-IDF bag-of-words recommender with cosine similarity",
      "Compared spaCy pretrained word vectors and custom gensim Word2Vec embeddings trained on the reviews",
      "Scored every beer with a composite of cosine similarity (40%), average rating (30%), TextBlob sentiment (20%), and review count (10%)",
      "Benchmarked against a naive highest-rated baseline and ran a beer-to-beer similarity task"
    ],
    "results": "For a customer wanting a beer that is chocolate, dark, and coffee, the TF-IDF bag-of-words method's top pick was Triple Shot (composite 0.66), followed by KBS and Parabajava. Bag-of-words and the embedding methods agreed on 5 of their top 10, with embeddings adding semantically related beers like V.S.O.J. that do not literally repeat the query words. The naive highest-rated baseline (average rating 4.94 out of 5) shared 0 of 3 beers with the personalized list and almost none of the requested attributes, showing that high ratings alone do not satisfy a specific preference. In the beer-to-beer task, the closest match to Barrel Aged Bomb! was Abraxas - Coffee at cosine 0.639.",
    "results_table": [
      [
        "Method",
        "Top 3"
      ],
      [
        "TF-IDF bag-of-words",
        "Triple Shot, KBS, Parabajava"
      ],
      [
        "spaCy word vectors",
        "KBS, Triple Shot, V.S.O.J."
      ],
      [
        "Custom Word2Vec",
        "V.S.O.J., CBS, Abraxas - Barrel-Aged"
      ],
      [
        "Highest-rated baseline",
        "10 Year Barleywine, M.J.K., O.W.K."
      ]
    ],
    "takeaways": [
      "Deriving the query attributes from the reviews themselves grounds the recommender in what drinkers actually describe",
      "Bag-of-words keeps recommendations tightly anchored to the stated attributes, while embeddings add semantically related context, suggesting a hybrid would work best",
      "A naive highest-rated baseline overlaps 0 of 3 with the personalized list, making the case for similarity- and sentiment-aware ranking",
      "Blending similarity, rating, sentiment, and review count produces picks that match a specific request rather than just popularity"
    ],
    "images": [
      {
        "src": "assets/img/projects/crowdsourced-beer-recommender-system/fig1.png",
        "caption": "Top-20 beer recommendations by composite score"
      },
      {
        "src": "assets/img/projects/crowdsourced-beer-recommender-system/fig2.png",
        "caption": "Frequency of key attributes across the review corpus"
      },
      {
        "src": "assets/img/projects/crowdsourced-beer-recommender-system/fig3.png",
        "caption": "Distribution of review sentiment"
      }
    ]
  },
  "lululemon-instagram-engagement-analysis": {
    "overview": "This project asks whether what an image shows predicts Instagram engagement better than what the caption says, using roughly 575 scraped Lululemon posts (527 after cleaning). Acting as analytics consultants to Lululemon, the goal was to turn a fuzzy goal of posting better content into a specific, data-backed content recommendation.",
    "problem": "Lululemon wants more Instagram engagement, so the sharp version of the question is which signal predicts it better: what the photo shows (image labels) or what the post says (caption). The work then identifies which kinds of images earn the most likes and translates that into concrete content advice.",
    "approach": "I scraped roughly 575 brand posts with Selenium, then converted every image into text labels with the Google Cloud Vision LABEL_DETECTION API, keeping posts with at least 3 labels for a final 527 posts. I defined engagement as a binary outcome, high if a post's likes were at or above the median (17,600) and low otherwise, giving a balanced split of 266 high and 261 low. I trained logistic regression on Bag-of-Words features from image labels, captions, and the two combined using an 80/20 stratified split, then ran LDA topic modeling with 5 topics on the labels and compared topic weights between the top and bottom engagement quartiles.",
    "methodology": [
      "Scraped roughly 575 Lululemon posts with Selenium, parsing like strings like 7.8K into integers",
      "Labeled every image via the Google Cloud Vision LABEL_DETECTION API, keeping posts with 3 or more labels",
      "Defined a balanced binary engagement target at the median like count (17,600)",
      "Trained logistic regression on Bag-of-Words features from image labels, captions, and both combined",
      "Ran LDA topic modeling (5 topics) on the image labels",
      "Compared average topic weights between the top and bottom engagement quartiles"
    ],
    "results": "Image labels were the strongest predictor of engagement at 63.21% accuracy (39 of 106 test errors), beating the caption (51.89%, barely above a coin flip) and even the two combined (61.32%), meaning adding the caption slightly hurt accuracy. Topic modeling found that Yoga and Fitness Activities posts dominate high-engagement content, with topic weight 0.363 in the top quartile versus 0.171 in the bottom (a +0.192 gap), while static Footwear and Casual Athletic Wear shots skew low-engagement (-0.104). The top quartile averaged 71,668 likes versus 7,680 in the bottom, and the polished fashion-and-lifestyle aesthetic was present everywhere but differentiated nothing.",
    "results_table": [
      [
        "Model (logistic regression, BoW)",
        "Accuracy"
      ],
      [
        "Image labels only",
        "63.21%"
      ],
      [
        "Post caption only",
        "51.89%"
      ],
      [
        "Combined (labels + caption)",
        "61.32%"
      ],
      [
        "Top vs bottom quartile average likes",
        "71,668 vs 7,680"
      ]
    ],
    "takeaways": [
      "What a photo shows predicts engagement better than the words next to it, and combining the two does not help",
      "Posts of people actively doing yoga and fitness draw far more likes than static product or footwear shots",
      "The findings translate a fuzzy post-better-content goal into a specific, data-backed content recommendation",
      "Results come from a single 80/20 split on a small test set, so they carry sampling noise and describe correlation rather than causation"
    ],
    "images": [
      {
        "src": "assets/img/projects/lululemon-instagram-engagement-analysis/fig1.png",
        "caption": "Average topic weight in high- versus low-engagement posts"
      },
      {
        "src": "assets/img/projects/lululemon-instagram-engagement-analysis/fig2.png",
        "caption": "Confusion matrix for the image-labels-only model (best performer)"
      },
      {
        "src": "assets/img/projects/lululemon-instagram-engagement-analysis/fig3.png",
        "caption": "Confusion matrix for the caption-only model"
      }
    ]
  }
};
