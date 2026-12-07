/**
 * TSUIJAF Volume 5, Issue 1 (June 2026): 8 papers, pp. 1–125.
 * Source: the journal's Google Drive folder "Archive / 2026 June V5I1"
 * (shared by tsuijaf@gmail.com, 7 Dec 2026). Titles, authors, affiliations,
 * abstracts, keywords and page ranges were taken from each PDF's first page;
 * titles are converted from ALL CAPS to title case, author names to
 * "Given Family" order without honorifics.
 */
export type ImportAuthor = { name: string; affiliation?: string; email?: string; isCorresponding?: boolean };
export type ImportArticle = {
  driveId: string;
  slug: string;
  title: string;
  authors: ImportAuthor[];
  abstract: string;
  keywords: string[];
  firstPage: number;
  lastPage: number;
};
export type ImportIssue = {
  journalId: string;
  issueId: string;
  volume: number;
  issueNumber: number;
  year: number;
  period: string;
  publishedAt: string;
  articles: ImportArticle[];
};

const BOWEN = "Accounting and Finance Programme, Bowen University, Iwo, Osun State, Nigeria";
const TSU_ACC = "Department of Accounting, Taraba State University, Jalingo, Nigeria";

export const ISSUE: ImportIssue = {
  journalId: "journal-tsuijaf",
  issueId: "issue-tsuijaf-v5-i1",
  volume: 5,
  issueNumber: 1,
  year: 2026,
  period: "June",
  publishedAt: "2026-06-30",
  articles: [
    {
      driveId: "1f7zdaZqaUZzFWeRsvGdPMhakTwVMkRge",
      slug: "institutional-ownership-risk-management-financial-performance-oil-and-gas-firms",
      title:
        "The Moderating Effects of Institutional Ownership on the Relationship Between Company Risk Management Strategies and Financial Performance of Listed Oil and Gas Firms in Nigeria",
      authors: [
        {
          name: "Mohammed Tahir Garba",
          affiliation: "Department of Accountancy, College of Business and Management Studies, Kaduna Polytechnic, Kaduna State, Nigeria",
          email: "garbakangi@gmail.com",
        },
        {
          name: "Ishaq Sama'ila Alhaji",
          affiliation: "Department of Accounting, Faculty of Management Sciences, Bayero University, Kano, Nigeria",
          email: "iaismaila.acc@buk.edu.ng",
        },
      ],
      abstract:
        "The study examined the moderating effect of institutional ownership on the relationship between company risk management strategies and financial performance of listed oil and gas firms in Nigeria. Company risk management strategies are proxied by the existence of a risk management committee, the presence of a chief risk officer, adoption of a whistleblower policy, existence of board financial expertise and the board independence, while financial performance is proxied by stock market returns and return on equity. The relevant data for the study were collected from sampled oil and gas firms actively trading on the floor of the Nigeria Exchange Group (NGX) ltd from 2014 to 2023; the data collected were analyzed using various relevant regressions. Before the moderation, the result showed that Risk management committee has a positive and significant effect on the financial performance; Chief risk officer has a negative but insignificant effect on the financial performance; Whistle blowing policy has a positive and significant effect on the financial performance. Furthermore, Board financial expertise has a negative and insignificant effect on the financial performance of the oil and gas firms. Board Independence has a positive but insignificant effect on the financial performance; While, during the interaction of the moderator, it was also found that Institutional ownership moderates the relationship between company risk management strategies and financial performance. It is therefore recommended amongst others that National Regulatory Bodies such as Securities and Exchange Commission (SEC), Nigeria Exchange Group (NGX) and also, the oil and gas sector regulatory agencies such as the Nigeria Upstream Petroleum Regulatory Commission (NUPRC), the Nigeria Midstream and Downstream Petroleum Regulatory Authority (NMDPRA) should ensure that the oil and gas companies comply strictly with the corporate governance codes and global best practices as it relate to risk matters and risk handling.",
      keywords: [
        "Risk Management Committee",
        "Chief Risk Officer",
        "Whistleblower Policy",
        "Board Financial Expertise",
        "Board Independence",
        "Stock Market Returns",
        "Institutional Ownership",
      ],
      firstPage: 1,
      lastPage: 18,
    },
    {
      driveId: "1YpRUDviN3tjk6zXu-jDQKfMRNoFPPScU",
      slug: "management-accounting-techniques-decision-making-food-and-water-manufacturing-abuja",
      title:
        "Influence of Management Accounting Techniques on the Decision-Making Process in Selected Food and Water Manufacturing Companies in Abuja",
      authors: [
        { name: "Peace E. Kolawole", affiliation: BOWEN, email: "peace.kolawole@bowen.edu.ng", isCorresponding: true },
        { name: "Bisola R. Odewade" },
        { name: "Olateju D. Aregbesola", affiliation: BOWEN },
        { name: "Temiloluwa O. Akinsola", affiliation: BOWEN },
        { name: "Olatunde Wright", affiliation: BOWEN },
      ],
      abstract:
        "The purpose of this study was to assess how Management Accounting Techniques (M.A.T.) adopted by food and water manufacturing firms in Abuja have influenced the decision-making process in terms of planning, directing and controlling of organisational activities. The study adopted the descriptive research design to determine the relationships existing between management accounting techniques and the decision-making process while a structured questionnaire was used to solicit responses from fifty-eight (58) respondents. Data obtained was analysed using the descriptive statistics, cross-tabulation and Pearson chi-square tests. Empirical evidence showed to a good extent; the existence of effective Management Accounting unit or department is in place. For those who don't have, there was a unanimous agreement that their firms have means of gathering information for management to formulate policies, direct, control, and make decisions. Also, Capital budgeting scored highest among the most adopted management accounting techniques used to formulate policies, direct, control, and make decisions. The study found that M.A.T. serve as tools to ease the decision-making process of organisations in terms of planning, directing and controlling. The study concluded that there is a significant relationship between management accounting techniques and the decision-making process. Managers and decision makers are therefore expected to equip themselves with various management accounting techniques that would assist them in making valuable decisions.",
      keywords: ["Management Accounting Techniques", "Decision-Making Process", "Food and Water Manufacturing Firms", "Capital Budgeting"],
      firstPage: 19,
      lastPage: 34,
    },
    {
      driveId: "1U095hc0wV7ukozuclER-uJ3FSKzStbts",
      slug: "retained-earnings-debt-maturity-structure-market-value-manufacturing-firms",
      title:
        "Effect of Retained Earnings and Debt Maturity Structure on Market Value of Listed Manufacturing Firms in Nigeria",
      authors: [
        {
          name: "Sule John Shilo",
          affiliation: "Department of Accounting, Nasarawa State University, Keffi, Nigeria",
          email: "shilomyjoy@gmail.com",
          isCorresponding: true,
        },
        { name: "Abdullahi A. Musa", affiliation: "Department of Taxation, Nasarawa State University, Keffi, Nigeria" },
        { name: "Shamshudeen Babatunde Ogunjimi", affiliation: "Department of Taxation, Nasarawa State University, Keffi, Nigeria" },
      ],
      abstract:
        "Manufacturing firms play a critical role in Nigeria's economic development through employment generation, industrial output, and value creation. However, sustaining firm value has become increasingly challenging due to financing constraints, rising borrowing costs, and unstable macroeconomic conditions, making financing decisions a strategic concern for corporate managers and investors. Against this background, this study examined the effects of retained earnings and debt maturity structure on the market value of quoted manufacturing firms in Nigeria. Specifically, the study evaluated how internal financing and the composition of corporate debt influenced firm valuation over the 2015–2024 period. An ex post facto research design was employed using panel data obtained from thirty-five purposively selected manufacturing companies listed on the Nigerian Exchange. The findings revealed that retained earnings had a positive and significant effect on firm value, whereas debt maturity structure exerted a significant negative effect on firm value. The study concluded that firms achieve higher market valuation by strengthening internal financing while maintaining prudent debt maturity structures. Accordingly, managers were encouraged to improve profit retention policies and carefully align debt maturities with projected cash flow patterns.",
      keywords: ["Debt Maturity Structure", "Firm Value", "Manufacturing Firms", "Retained Earnings", "Tobin's Q"],
      firstPage: 35,
      lastPage: 46,
    },
    {
      driveId: "15LwI0Ib6A8RT7DpkBR3r5XVE_tVBnz15",
      slug: "ifrs-adoption-quality-central-bank-of-nigeria-financial-reports",
      title:
        "Adoption of International Financial Reporting Standards (IFRS) and Quality of the Central Bank of Nigeria (CBN) Financial Reports",
      authors: [
        { name: "Peace Ebunoluwa Kolawole", affiliation: BOWEN, email: "peace.kolawole@bowen.edu.ng", isCorresponding: true },
        { name: "Sunday Festus Olasupo", affiliation: BOWEN, email: "supovestus@yahoo.com" },
        {
          name: "Rafiu Oyesola Salawu",
          affiliation: "Department of Management and Accounting, Obafemi Awolowo University, Ile-Ife, Nigeria",
          email: "osalawu02@yahoo.co.uk",
        },
      ],
      abstract:
        "The study examined the effect of IFRS adoption on the quality of CBN financial reports. Consequent upon the adoption of IFRS in Nigeria and the staged implementation plan necessitating Publicly Listed Entities (PLCs) and significant Public Interest Entities (PIEs) to implement IFRS by 1st January 2012, CBN was required to adopt this set of standards. The study employed descriptive and explanatory research design while secondary data was obtained from CBN Annual Reports and Statistical Bulletins from 2005 to 2015. Data analysis was conducted by means of the descriptive and inferential statistics while the Autoregressive Distributed Lag (ARDL) was used as the regression model. The result showed that at 5% level of significance, IFRS adoption has a significant effect on the quality of CBN financial reports though positively in the short-run but negatively in the long-run. IFRS which are much more targeted towards special legal entities as central banks, should thus be investigated as it will invariably influence the quality of their financial reports.",
      keywords: ["Adoption", "IFRS", "Quality", "Central Bank", "Financial Reports"],
      firstPage: 47,
      lastPage: 58,
    },
    {
      driveId: "1Z5Cq5RkezUb17-81FJ-sXXEBbSDMYXXO",
      slug: "ownership-structure-leverage-financial-performance-insurance-companies",
      title:
        "Ownership Structure, Leverage, and Financial Performance: Evidence from Listed Insurance Companies in Nigeria",
      authors: [
        {
          name: "Habakkuk Masaibi Zakka",
          affiliation: "Department of Accounting, Faculty of Management Sciences, Taraba State University, Jalingo, Nigeria",
          email: "zakka4me@gmail.com",
        },
        { name: "Zachariah Peter", affiliation: "Department of Accounting, Federal University Wukari, Taraba State, Nigeria", email: "pahudankaya@gmail.com" },
        {
          name: "Maryam I. Mohammad",
          affiliation: "Department of Accounting, Modibbo Adama University, Yola, Adamawa State, Nigeria",
          email: "isyakumarima@gmail.com",
        },
      ],
      abstract:
        "This study examines the effect of ownership structure on the financial performance of listed insurance companies in Nigeria and investigates the moderating role of leverage in this relationship. The study was motivated by the persistent fluctuations in the financial performance of Nigerian insurance companies despite several corporate governance reforms aimed at improving managerial efficiency and enhancing shareholders' wealth. The study adopted an ex post facto research design using panel data obtained from the annual reports and accounts of ten listed insurance companies in Nigeria over the period 2015–2024, yielding 100 firm-year observations. Financial performance was measured using Return on Equity (ROE), while ownership structure was proxied by ownership concentration, institutional ownership, managerial ownership, and foreign ownership. Leverage was introduced as a moderating variable, whereas firm size and capital intensity were included as control variables. Data were analysed using descriptive statistics, correlation analysis, diagnostic tests, and panel regression techniques with robust standard errors. The findings reveal that ownership concentration, institutional ownership, managerial ownership, and foreign ownership exert insignificant direct effects on financial performance. However, leverage has a significant negative effect on financial performance and significantly moderates the relationship between ownership structure and financial performance through positive interaction effects. The study concludes that financing decisions play a crucial role in shaping the effectiveness of ownership mechanisms in enhancing firm performance. The study recommends that listed insurance companies adopt prudent debt policies and strengthen governance structures capable of improving managerial monitoring and maximizing shareholders' wealth.",
      keywords: ["Ownership Structure", "Leverage", "Financial Performance", "Corporate Governance", "Insurance Companies", "Nigeria"],
      firstPage: 59,
      lastPage: 79,
    },
    {
      driveId: "10SKIZbSXKAO9cVgUQCAwnkBrMR5prdug",
      slug: "human-capital-sustainability-accounting-disclosure-non-financial-firms",
      title:
        "Effect of Human Capital on Sustainability Accounting Disclosure of Listed Non-Financial Firms in Nigeria",
      authors: [
        { name: "Ibro Sule Bala", affiliation: TSU_ACC, email: "ibglobally@gmail.com" },
        { name: "Etu Ernest Nkasi", affiliation: "Department of Accountancy, Federal Polytechnic Bali, Taraba State, Nigeria", email: "stanleynkasi@gmail.com" },
        {
          name: "Pitiko Timothawus Shawulu",
          affiliation: "Department of Accounting, Federal University Wukari, Taraba State, Nigeria",
          email: "shawulupitiko@gmail.com",
        },
      ],
      abstract:
        "Sustainability accounting disclosure among Nigerian listed non-financial firms remains voluntary, compliance-driven, and misaligned with global environmental, social, and governance expectations. While human capital is widely acknowledged as a central component of intellectual capital and a potential driver of corporate transparency, its effect on sustainability accounting disclosure in the Nigerian context remains underexplored and empirically contested. This study examined the effect of human capital on sustainability accounting disclosure among listed non-financial firms in Nigeria. The study covered 74 firms across ten subsectors of the Nigerian Exchange Group over the period 2015 to 2024, yielding an unbalanced panel dataset of 696 firm-year observations. The Feasible Generalised Least Squares (FGLS) estimator was adopted to simultaneously address panel-level heteroskedasticity and serial correlation. The findings revealed that human capital exerted a negative and highly significant effect on sustainability accounting disclosure, indicating that a one-unit increase in human capital efficiency led to approximately 1% reduction in sustainability accounting disclosure. This counterintuitive finding implied that human capital investment in Nigerian listed non-financial firms was directed primarily toward financial performance maximisation rather than voluntary sustainability reporting, reflecting short-term profit-driven orientation in an institutionally weak environment. The study contributes to the intellectual capital-sustainability disclosure literature by generating FGLS-based panel evidence that challenges the unconditional predictions of the resource-based view and highlights the decisive role of institutional context in shaping the human capital-sustainability disclosure relationship in Nigeria.",
      keywords: ["Human Capital", "Sustainability Accounting Disclosure", "Non-Financial Firms", "Nigeria"],
      firstPage: 80,
      lastPage: 99,
    },
    {
      driveId: "1ukcYGM_C2VqUqRmwMl-m2p0_08ewMlP4",
      slug: "firm-characteristics-financial-reporting-quality-food-and-beverage-companies",
      title:
        "Firm Characteristics and Financial Reporting Quality of Listed Food and Beverage Companies in Nigeria",
      authors: [
        { name: "Lilian Clement Ndiffen", affiliation: TSU_ACC, email: "lillyclems@gmail.com", isCorresponding: true },
        { name: "Peter Teru", affiliation: "Department of Accounting, Adamawa State University, Mubi, Adamawa State, Nigeria" },
        { name: "James O. Alabede", affiliation: "Department of Accounting, Federal University Wukari, Taraba State, Nigeria" },
        { name: "Usman Tanimu Gadi", affiliation: TSU_ACC },
      ],
      abstract:
        "This study investigates how firm characteristics influence the financial reporting quality of listed food and beverage companies in Nigeria. Persistent concerns about earnings manipulation, misleading disclosures, and weak compliance with accounting standards continue to undermine investor confidence in Nigeria's capital market, and prior evidence on the determinants of financial reporting quality remains mixed and largely sector-specific, creating a research gap in the food and beverage industry. Using a census of all twenty-one food and beverage firms listed on the Nigerian Exchange Group over the 2014–2023 period, the study examined the effect of leverage, firm size, asset tangibility, performance, growth, and age on financial reporting quality, proxied by discretionary accruals derived from the Modified Jones Model. Robust OLS regression results show that all six firm attributes significantly affect financial reporting quality (p < 0.05). Leverage (β = 0.129, p = 0.002), asset tangibility (β = 0.276, p = 0.015), and firm growth (β = 0.724, p = 0.029) exert positive and significant effects, indicating that more leveraged, asset-backed, and faster-growing firms report at higher quality. Firm size (β = −0.307, p = 0.000), firm performance (β = −1.684, p = 0.007), and firm age (β = −0.014, p = 0.015) exert negative and significant effects, indicating that larger, more profitable, and older firms report at lower quality. Diagnostic tests supported the reliability of the model, showing no evidence of multicollinearity (VIF < 1.9) or autocorrelation (Durbin–Watson = 1.921), while robust standard errors corrected for the heteroskedasticity detected in the data. The study concludes that financial reporting quality among Nigerian food and beverage firms is jointly shaped by internal structural attributes and external stakeholder monitoring pressures, rather than by any single dominant factor. It recommends a strategic, moderate use of leverage, stronger internal controls in larger firms, continued investment in tangible assets, tighter internal audit oversight in high-performing firms, sustained disclosure practices in growing firms, and periodic modernization of reporting systems in older firms. These findings offer important implications for investors, regulators, creditors, and policymakers.",
      keywords: ["Financial Reporting Quality", "Firm Characteristics", "Leverage", "Firm Size", "Asset Tangibility"],
      firstPage: 100,
      lastPage: 111,
    },
    {
      driveId: "1Tr5CSLj3HWFLsi0kGVZceIE3CL3GRwdP",
      slug: "financial-information-management-higher-institutions-college-of-education-akwanga",
      title:
        "Effect of Financial Information on the Management of Higher Institutions in Nigeria: Empirical Evidence from the College of Education, Akwanga (2016–2025)",
      authors: [
        { name: "Kayinu Adamu Nikre", affiliation: "Nasarawa State Board of Education, Nigeria" },
        { name: "Sobonya Ngbede", affiliation: "Department of Banking and Finance, University of Nigeria, Enugu Campus, Nigeria" },
        { name: "Best Nuhu B. Barau", affiliation: "College of Education, Akwanga, Nasarawa State, Nigeria" },
        { name: "Nazizi K. Adamu", affiliation: "College of Education, Akwanga, Nasarawa State, Nigeria" },
      ],
      abstract:
        "Financial governance has become central to higher education management in developing countries, where public institutions operate under sustained fiscal constraint. Discussions of tertiary education financing in Nigeria typically emphasise inadequate funding, while comparatively little attention has gone to how financial information systems shape management effectiveness once funds, however limited, actually arrive. This study examines the effect of financial reporting quality, budgetary control, and financial transparency on management effectiveness at the College of Education, Akwanga, between 2016 and 2025. Using a descriptive and explanatory survey design anchored in agency and stewardship theory, data were drawn from 162 management and administrative staff and analysed through descriptive statistics, Pearson correlation, and multiple regression, with the full complement of OLS diagnostic checks (normality, multicollinearity, and autocorrelation). Financial reporting quality (β = 0.28, p < .05), budgetary control (β = 0.35, p < .05), and financial transparency (β = 0.22, p < .05) each significantly predicted management effectiveness, jointly explaining 64 per cent of its variance (R² = .64, F(3,158) = 93.09, p < .001), with budgetary control emerging as the strongest determinant. The findings indicate that management effectiveness in this setting depends not only on the volume of funding received but, on the quality, timeliness, and transparency of the financial information that accompanies it. By modelling all three financial information dimensions jointly within a single, theoretically grounded framework, the study extends a literature that has generally examined them in isolation. Policy implications point toward strengthening variance-monitoring systems, enhancing audit timeliness, and institutionalising transparent financial communication.",
      keywords: ["Financial Reporting Quality", "Budgetary Control", "Transparency", "Management Effectiveness", "Nigerian Higher Education"],
      firstPage: 112,
      lastPage: 125,
    },
  ],
};
