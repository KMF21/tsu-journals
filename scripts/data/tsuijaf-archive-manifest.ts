/**
 * TSUIJAF back issues (V1 I1 to V4 I3) from the journal's Google Drive "Archive" folder,
 * listed via the Drive connector on 7 Dec 2026. `hold` entries are skipped by the import
 * until the journal confirms them. V5 I1 is handled separately (tsuijaf-v5i1.ts).
 */
export type ArchiveFile = { driveId: string; fileTitle: string; hold?: string };
export type ArchiveIssue = {
  key: string; volume: number; issueNumber: number; year: number; period: string; publishedAt: string; folderId: string; files: ArchiveFile[];
};

export const ARCHIVE: ArchiveIssue[] = [
  {
    "key": "V1I1",
    "volume": 1,
    "issueNumber": 1,
    "year": 2021,
    "period": "December",
    "publishedAt": "2021-12-31",
    "folderId": "1Tcbu0c634STMK2ElpwqX66xIb8yEz-JT",
    "files": [
      {
        "driveId": "1rcYHVzL21iAojaS_I98b-3bTgum5a8ip",
        "fileTitle": "TSU_INTERNATIONAL_JOURNAL_OF_ACCOUNTING (3)",
        "hold": "V1I1 file with a generic name; may be a whole issue or front matter. Confirm with the journal."
      },
      {
        "driveId": "1czBel26WWl2uxtDL3ttX7VkSjjpYPLAM",
        "fileTitle": "TSU_INTERNATIONAL_JOURNAL_OF_ACCOUNTING",
        "hold": "V1I1 file with a generic name (1.7 MB); likely the whole issue in one PDF. Needs splitting into papers."
      }
    ]
  },
  {
    "key": "V1I3",
    "volume": 1,
    "issueNumber": 3,
    "year": 2022,
    "period": "September",
    "publishedAt": "2022-09-30",
    "folderId": "1gUENWXr0ZP5Fx8A0KsR_Vnd2IZtrtTcn",
    "files": [
      {
        "driveId": "1aAK_BjBArxE83UF687Iorx2LVeq4znU5",
        "fileTitle": "TSUIJAF V1I3 PRELIMINARY PAGES",
        "hold": "Front matter (preliminary pages), not a paper."
      },
      {
        "driveId": "1FFNcgTwsEHfQYWuXeNUrWuHezUanl1Nr",
        "fileTitle": "IMPLEMENTATION OF BALANCED SCORE CARD__A CASE STUDY OF PHILIPS ELECTRONICS"
      },
      {
        "driveId": "1Uek6IUkOkNkhZSG3oTPxOFP2kfindUun",
        "fileTitle": "EFFECT OF SELECTED BOARD ATTRIBUTES ON TAX AGGRESSIVENESS OF QUOTED MANUFACTURING COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1LxNNqDnYc_EraoqP87dPXW_8ZKle4nqj",
        "fileTitle": "THE IMPACT OF AUDIT COMMITTEE ATTRIBUTES ON FINANCIAL PERFORMANCE OF LISTED CONSUMER INDUSTRIES IN NIGERIA"
      },
      {
        "driveId": "1hdgzhxzzJ5HCfy0jwajTJGZFgfXlHWaf",
        "fileTitle": "EFFECT OF FIRM ATTRIBUTES ON TAX AGGRESSIVENESS OF QUOTED COMMERCIAL BANKS NIGERIA"
      },
      {
        "driveId": "1BuMDKJt7oiAJM_a7b56qGAvKzB0AKunF",
        "fileTitle": "EFFECT OF WORK STRESS ON EMPLOYEE PERFORMANCE IN TARABA STATE CIVIL SERVICE COMMISSION, TARABA STATE"
      },
      {
        "driveId": "1ekV8OyVfN1TUkGgpD7HYvxoO9an24iln",
        "fileTitle": "MODERATING EFFECT OF BOARD FINANCIAL EXPERTISE ON THE RELATIONSHIP BETWEEN INTELLECTUAL CAPITAL AND MARKET VALUE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1tcXTmFeuSqh0phqOvNxNm-m-Cdw3Bs5t",
        "fileTitle": "EFFECT OF CORPORATE GOVERNANCE MECHANISMS ON CORPORATE SOCIAL RESPONSIBILITY OF NIGERIAN LISTED FINANCIAL SERVICE FIRMS"
      },
      {
        "driveId": "1jjk8Y_KYUaC7THtJhPcoyUANz6nREXYw",
        "fileTitle": "EFFECT OF FIRM CHARACTERISTICS ON SUSTAINABILITY REPORTING OF LISTED MANUFACTURING FIRMS IN NIGERIA"
      },
      {
        "driveId": "1WGsJxiJxsIvJAjcCwCUpENAK4iYxE9kl",
        "fileTitle": "IMPACT OF CREDIT FACILITIES ON PERFORMANCE OF SMEs IN JALINGO METROPOLIS"
      },
      {
        "driveId": "1_2mzq1FCCDBz3ZhWh9Hg-cEcimjkzkKd",
        "fileTitle": "IMPACT OF MICROFINANCE INSTITUTIONS ON SMALL AND MEDIUM ENTERPRISES (SMEs) GROWTH IN TARABA"
      },
      {
        "driveId": "1jYkhRp4Uoj5gT_L0uMqaZ9FzzU29z-a4",
        "fileTitle": "DETERMINANTS OF VOLUNTARY INFORMATION DISCLOSURE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1-50wZgG7S5ctumTRyJ6WwoF4hjOkzrmT",
        "fileTitle": "EFFECT OF MICROFINANCE BANKS’ SERVICES ON PERFORMANCE OF SMALL AND MEDIUM SCALE ENTERPRISES IN JALINGO METROPOLIS"
      },
      {
        "driveId": "1r_Ne3dlGFUnX909GvJGjlqEkvcOV6Dus",
        "fileTitle": "EFFECT OF PENSION FUND ASSETS INVESTMENT ON RISK IN NIGERIA"
      },
      {
        "driveId": "1XfBEbvmirUviq9sMxuAxEaR7CIse0-p6",
        "fileTitle": "CORPORATE GOVERNANCE MECHANISMS AND RISK MANAGEMENT OF LISTED DEPOSITS MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1xvJoaLYMOUk3_wyPfX92rjRVkxSie6qd",
        "fileTitle": "IMPACT OF FORENSIC AUDIT ON FRAUD CONTROL IN SOME LISTED DEPOSIT MONEY BANKS"
      },
      {
        "driveId": "1vHaNJkJzKXL0_v_A5cJC4wFp5TabtSwo",
        "fileTitle": "ELECTRONIC TAX ADMINISTRATION AND TAXPAYER_S COMPLIANCE ATTITUDE IN NIGERIAN NORTH EAST REGION_ EMPIRICAL EVIDENCE FROM TARABA STATE"
      },
      {
        "driveId": "1aKZmpp6lR9eOpaQyED4hzQhF0aM4PWWD",
        "fileTitle": "EFFECT OF AUDITORS’ INDEPENDENCE ON FINANCIAL REPORTING QUALITY OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1wED-JqgQ1nE9spoTT8yE_ZC2uO0_a833",
        "fileTitle": "AUDIT COMMITTEE INDEPENDENCE AND AUDIT QUALITY OF NIGERIA LISTED DEPOSIT MONEY BANKS"
      },
      {
        "driveId": "15W6l4VRxwAybBC0dGBMFEcyEE90P7skY",
        "fileTitle": "THE IMPACT OF PENSION ASSETS INVESTED IN TREASURY BILLS ON ALL SHARE INDEX IN NIGERIA FINANCIAL MARKET"
      },
      {
        "driveId": "1YCcT4r7wL5wxsJ1_shGqGMz8A94T8lpg",
        "fileTitle": "RISK PARAMETERS AND PROFITABILITY OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      }
    ]
  },
  {
    "key": "V2I1",
    "volume": 2,
    "issueNumber": 1,
    "year": 2023,
    "period": "March",
    "publishedAt": "2023-03-31",
    "folderId": "1K-Scfk3pI7BL5XFaJ3IHARju7PuBP2yk",
    "files": [
      {
        "driveId": "1hH6w5Ih_W1ltfnPpMdrrVNvCo23vvt6a",
        "fileTitle": "SERVICE QUALITY AND PATIENTS’ SATISFACTION IN PUBLIC HEALTH CARE CENTRES IN ABUJA MUNICIPAL AREA COUNCIL"
      },
      {
        "driveId": "14P7wvgs12gBdPPup58vhJ8QuvfH3Jf8p",
        "fileTitle": "DETERMINANT OF AUDIT EFFICIENCY IN THE PUBLIC SECTOR IN NIGERIA"
      },
      {
        "driveId": "1GpCocipNcsaLZ7edrTmbRCvSAj-1WeV-",
        "fileTitle": "MODERATING EFFECT OF MARKET RISK ON THE RELATIONSHIP BETWEEN INCOME SMOOTHING AND FIRM VALUE OF QUOTED NON-FINANCIAL FIRMS IN NIGERIA"
      },
      {
        "driveId": "1I_fVZNZSyyMGvnjTrCi296dOW5vk1xMk",
        "fileTitle": "IMPACT OF FIRM ATTRIBUTES ON FINANCIAL PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1LdnNr1_ATPPrM0wAkCPrvlt4LOwzAn_e",
        "fileTitle": "Effect of Accounting Ethics on the Quality Of Financial Reports of Nigerian Firms"
      },
      {
        "driveId": "1h_e4MlUXTY3H4pcNO4AfWZnUQjKwkovz",
        "fileTitle": "EFFECT OF BOARD CHARACTERISTICS AND OWNERSHIP STRUCTURE ON SUSTAINABILITY REPORTING OF LISTED CONSUMER GOODS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1bDKp06iG9ITdsXMXjuO9XUTS47GfamBk",
        "fileTitle": "STRATEGIC HUMAN RESOURCE PRACTICES AND ORGANISATIONAL PERFORMANCE AMONG COMMERCIAL BANKS IN ABUJA METROPOLIS"
      },
      {
        "driveId": "197zphFo471oJpGQAPrM3decmx4q_Fak-",
        "fileTitle": "EXTERNAL AUDITOR’S ATTRIBUTES AND FINANCIAL REPORTING QUALITY OF MANUFACTURING COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1O5kTLQRqMWPQsHqA4QWb8VL8uRGSvjuA",
        "fileTitle": "Moderating Role of Audit Committee on Ownership Structure and Earnings Management_ A Proposed Model"
      },
      {
        "driveId": "1MLRogKtLC53A0k9veL_zbcS114sqY3DU",
        "fileTitle": "SELECTED BOARD ATTRIBUTES AND RISK DISCLOSURE OF QUOTED INDUSTRIAL GOODS COMPANIES IN NIGERIA"
      }
    ]
  },
  {
    "key": "V2I2",
    "volume": 2,
    "issueNumber": 2,
    "year": 2023,
    "period": "December",
    "publishedAt": "2023-12-31",
    "folderId": "13cPC-nD5K3py0pJ9qE3ZB52xOzXMblHl",
    "files": [
      {
        "driveId": "1YAC5HmgKEL64XvZ74ZW-3FkS9qBqMdCN",
        "fileTitle": "THE INFLUENCE OF FIRM ATTRIBUTES ON FINANCIAL PERFORMANCE OF LISTED NIGERIA CONSUMER GOODS FIRMS A MODERATING EFFECT OF LEVERAGE"
      },
      {
        "driveId": "1INxj3bOotrOa0NjlfVEQaJHrAErwpsmc",
        "fileTitle": "THE INFLUENCE OF OWNERSHIP STRUCTURE ON INTELLECTUAL CAPITAL OF LISTED NON-FINANCIAL FIRMS IN NIGERIA"
      }
    ]
  },
  {
    "key": "V3I1",
    "volume": 3,
    "issueNumber": 1,
    "year": 2024,
    "period": "March",
    "publishedAt": "2024-03-31",
    "folderId": "14Mq490zKvz1O9DtqOCca3DRu_BsbqpRr",
    "files": [
      {
        "driveId": "1lGVofh936jkJrVWGZkcufSF7rWScBYC2",
        "fileTitle": "EFFECT OF AUDIT QUALITY ON MARKET VALUES OF LISTED FINANCIAL SERVICES COMPANIES IN NIGERIA"
      },
      {
        "driveId": "16L4D5-gsiOH5-vfRtDscuhW-nPBatqVQ",
        "fileTitle": "FIRM CHARACTERISTICS AND FINANCIAL PERFORMANCE"
      },
      {
        "driveId": "1_eRrlfQ6SqooykCqW3ycQBUCu3knwM17",
        "fileTitle": "BOARD ATTRIBUTES, AUDIT COMMITTEE AND FIRM VALUE OF LISTED CONSUMER GOODS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1vUbMdPQCd65ZCRUmlx_7fw3KjP5fz54u",
        "fileTitle": "NON-PERFORMING LOANS, LOAN GROWTH AND THE LIQUIDITY OF DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1GjVS53Hvk6MG_6GmZRo6mCFH6R1IL-CT",
        "fileTitle": "IMPACT OF AUDIT COMMITTEE ATTRIBUTES ON FINANCIAL PERFORMANCE OF LISTED INDUSTRIAL GOODS FIRMS IN NIGERIA"
      },
      {
        "driveId": "1RK5SLlclJR-b_GkHZsoQVXSOPNFEt8fT",
        "fileTitle": "FORENSIC ACCOUNTING AND FRAUD MANAGEMENT IN THE PUBLIC SECTOR ORGANISATIONS IN NIGERIA",
        "hold": "Same title also in V3I3. Confirm which issue it belongs to."
      },
      {
        "driveId": "1nQz1kAtp5XiLJeEdCVum-ii64PQwyoXg",
        "fileTitle": "EFFECT OF DIVIDEND PAYOUT ON SHARE PRICE BEHAVIOUR"
      },
      {
        "driveId": "1ARuOVbPizSiuF7LFgiKVyLTMfdhofFPe",
        "fileTitle": "CONCEPT ANALYSIS OF RELATIONSHIP BETWEEN TAX PLANNING STRATEGIES AND PROFITABILITY"
      },
      {
        "driveId": "1-q6oTx2iki2xomb4Ip8_X3zdj71cn84t",
        "fileTitle": "CAPITAL STRUCTURE AND DIVIDEND POLICY OF LISTED INDUSTRIAL GOODS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1SVflDsTYtnPorsFTDBzcgLC54gXfVsRK",
        "fileTitle": "FORENSIC AUDITING AND FRAUD DETECTION"
      },
      {
        "driveId": "16a0rP9t-uVeT4Gg3cZE-n8RXEMtNSUcQ",
        "fileTitle": "EFFECT OF NON-OIL SECTOR FINANCING ON ECONOMIC GROWTH IN NIGERIA"
      },
      {
        "driveId": "1v3Qf1AbG7p-cHijB8N68qAsyuivg-5gu",
        "fileTitle": "IMPACT OF MICROFINANCE CREDIT FACILITIES ON UTILIZATION CAPACITY OF SMALL AND MEDIUM ENTERPRISES IN SOUTHWESTERN NIGERIA",
        "hold": "Same title also in V3I3. Confirm which issue it belongs to."
      },
      {
        "driveId": "1VysvX9tCn5uJsAdR-jQ6f2NXdSTToS7w",
        "fileTitle": "DETERMINANTS OF GOVERNMENT EXPENDITURE IN NIGERIA"
      }
    ]
  },
  {
    "key": "V3I2",
    "volume": 3,
    "issueNumber": 2,
    "year": 2024,
    "period": "June",
    "publishedAt": "2024-06-30",
    "folderId": "1kG_IXRlXaEwzgEQvzuaq-wamAwLLX6FM",
    "files": [
      {
        "driveId": "1dQMTiGUhz50j3XrE3My7WTcaj_HMYLvA",
        "fileTitle": "MODERATING EFFECT OF PROFITABILITY ON THE RELATIONSHIP BETWEEN FIRM STRUCTURAL ATTRIBUTES AND MARKET SHARE PRICE OF QUOTED CONSUMER GOODS FIRMS IN NIGERIA"
      },
      {
        "driveId": "1ZxKyf-9EjjNiuv2dhzel_Zgas8zn7Dep",
        "fileTitle": "AGRICULTURAL FINANCING AND SUSTAINABLE DEVELOPMENT TOWARDS FOOD SECURITY IN NIGERIA"
      }
    ]
  },
  {
    "key": "V3I3",
    "volume": 3,
    "issueNumber": 3,
    "year": 2024,
    "period": "October",
    "publishedAt": "2024-10-31",
    "folderId": "1I-EnuIIXvhwj55trEdRkPxDlYQULP8rt",
    "files": [
      {
        "driveId": "1Ixz-NoRY7-Tr_oPVJxmmxlTZRwb3Eus4",
        "fileTitle": "EFFECT OF AUDITORS’ INDEPENDENCE AND CAPITAL STRUCTURE ON EARNINGS MANAGEMENT OF QUOTED CONSUMER GOODS FIRMS IN NIGERIA"
      },
      {
        "driveId": "1b7kbtp1Kqc75SnjV_G5WYa0QhEVlt13B",
        "fileTitle": "FINANCIAL INTERMEDIARIES AND NIGERIAN ECONOMY"
      },
      {
        "driveId": "1PHUxxUwfAdY6QOUEJ1iJE6FjhYqThCoh",
        "fileTitle": "EFFECT OF EXCHANGE RATE AND FOREIGN DEBT SERVICING ON ECONOMIC GROWTH OF NIGERIA",
        "hold": "Same title also in V4I1. Confirm which issue it belongs to."
      },
      {
        "driveId": "1daAnMKobml5Mcv-FwPvHbMGNRdUIR5M_",
        "fileTitle": "AN ASSESSMENT OF THE IMPLICATION EXCHANGE RATE POLICY REFORM OF UNIFICATION AND MARKET LIBERALIZATION ON THE VALUE OF NIGERIAN CURRENCY"
      },
      {
        "driveId": "1Y4zRz2KnC2hT4OTYzOb51SNfEm-pQdxh",
        "fileTitle": "EVALUATION OF FINANCIAL REPORTING SYSTEM IN PUBLIC SECTOR"
      },
      {
        "driveId": "1UPfaZespgwFCsV-v4g24IG2BJh-yFJ5x",
        "fileTitle": "FINANCIAL REPORTING AND ACCOUNT RECEIVABLE"
      },
      {
        "driveId": "16k1x-lOFZ26_2idDnqiGpsBzixmXmEZa",
        "fileTitle": "EFFECT OF CORPORATE SOCIAL RESPONSIBILITY ON FINANCIAL PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "17hNs4RGMyof2Zj51yscl7cR6u6Zq743K",
        "fileTitle": "ACCOUNTING THEORY AND ETHICAL DIMENSIONS ON ACCOUNTING PRACTICE IN NIGERIA"
      },
      {
        "driveId": "1UYUOKZkVPj_j6SqBnZcrCR0nGA_hXxul",
        "fileTitle": "EFFECT OF VALUE ADDED TAX ON CONSUMPTION IN NIGERIA"
      },
      {
        "driveId": "1_hUxUe46cY8sX6cvjHGPPcWaB-rQJJ__",
        "fileTitle": "FIRM CHARACTERISTICS AND CORPORATE SOCIAL RESPONSIBILITY DISCLOSURE"
      },
      {
        "driveId": "18AyXcKBK97zsoxNZeRCF8sD4rvY6iKSh",
        "fileTitle": "FORENSIC ACCOUNTING AND FRAUD MANAGEMENT IN THE PUBLIC SECTOR ORGANISATIONS IN NIGERIA",
        "hold": "Same title also in V3I1. Confirm which issue it belongs to."
      },
      {
        "driveId": "1xZa1DpQp4VV-zNhOC-uA0Id0ypYXNNXz",
        "fileTitle": "IMPACT OF MICROFINANCE CREDIT FACILITIES ON UTILIZATION CAPACITY OF SMALL AND MEDIUM ENTERPRISES IN SOUTHWESTERN NIGERIA",
        "hold": "Same title also in V3I1. Confirm which issue it belongs to."
      }
    ]
  },
  {
    "key": "V4I1",
    "volume": 4,
    "issueNumber": 1,
    "year": 2025,
    "period": "March",
    "publishedAt": "2025-03-31",
    "folderId": "1VZDmdgOat3XWIpwi4lnWzjhQw6jkv23P",
    "files": [
      {
        "driveId": "1dNkLieJ4iARCgGwbnGRN3llWuJ4_62yE",
        "fileTitle": "MODERATING EFFECT OF OWNERSHIP CONCENTRATION ON AUDIT COMMITTEE CHARACTERISTICS AND VALUE OF LISTED NON-FINANCIAL COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1I2BInghKrnOcTlYqcfk8tkMgSUg0siZm",
        "fileTitle": "EFFECT OF FISCAL POLICY ON ECONOMIC GROWTH IN NIGERIA. AN EMPIRICAL ANALYSIS"
      },
      {
        "driveId": "1pUeqMcUI0c2l_oLU5E99sW9Gf_4mNCVa",
        "fileTitle": "EFFECT OF OWNERSHIP STRUCTURE ON EARNINGS MANAGEMENT OF LISTED NON-FINANCIAL COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1jpNniROO2aOD-o9qyTf0vf_Ecov0NgBv",
        "fileTitle": "ENTERPRISE RISK MANAGEMENT AND FIRM VALUE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA. MODERATING EFFECT OF BOARD OWNERSHIP"
      },
      {
        "driveId": "1VEbEnDIvbqVFKD6fhDHWWWFXcmWgxoT2",
        "fileTitle": "MODERATING EFFECT OF BOARD FINANCIAL EXPERTISE ON INTELLECTUAL CAPITAL EFFICIENCY AND FINANCIAL PERFORMANCE OF FINTECH COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1CNaEXmqHrH_ZLwvMjXvGgBnIprhTrIdT",
        "fileTitle": "EFFECT OF EXCHANGE RATE AND FOREIGN DEBT SERVICING ON ECONOMIC GROWTH OF NIGERIA",
        "hold": "Same title also in V3I3. Confirm which issue it belongs to."
      },
      {
        "driveId": "12hfdGW-6ObSwHVISmGM3j6r1DENfcizq",
        "fileTitle": "Impact of Foreign Direct Investment and Human Capital on Economic Growth. Examining the Role of Institutions"
      },
      {
        "driveId": "1kzLt5DgH-PIPGqUxVZjDP7uSBuCMuhdf",
        "fileTitle": "FIRM CHARACTERISTICS AND CORPORATE SOCIAL RESPONSIBILITY DISCLOSURE. EVIDENCE FROM LISTED OIL AND GAS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1_oyxOBOJrYqm4lKjqcbxzJIHhWZ7VgXc",
        "fileTitle": "IMPACT OF FOREIGN HEALTH AID ON ECONOMIC GROWTH OF SUB-SAHARAN AFRICAN COUNTRIES. EXAMINING THE EFFECT OF CORRUPTION"
      },
      {
        "driveId": "1cmLlwS3c2JnCkjH6DQNSbWsxphgxTHx6",
        "fileTitle": "RISK COMMITTEE ATTRIBUTES AND VALUE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA. MODERATING EFFECT OF GENDER DIVERSITY"
      },
      {
        "driveId": "1rNiP8xADSlku9nzk5W4NKQ9B08aaq-QO",
        "fileTitle": "EFFECT OF CORPORATE GOVERNANCE ON ACCOUNTING CONSERVATISM OF LISTED CONSUMER GOODS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1m0RjzoM1S8RzeED4wPOhHSNPG_fp_o7c",
        "fileTitle": "INVENTORY MANAGEMENT PRACTICES AND FINANCIAL PERFORMANCE OF LISTED NIGERIAN MANUFACTURING FIRMS"
      },
      {
        "driveId": "1na05qadX3KdJ3WernaQSg3U9270yws6D",
        "fileTitle": "EFFECT OF MONETARY POLICY ON ECONOMIC GROWTH IN NIGERIA. AN EMPIRICAL ANALYSIS"
      },
      {
        "driveId": "1aLGgtSmTK5cQlFGGvVXzZawtOh06HF6f",
        "fileTitle": "EFFECT OF STATUTORY AUDIT COMMITTEE QUALITY ON THE VALUE RELEVANCE OF ACCOUNTING INFORMATION EVIDENCE OF LISTED MANUFACTURING FIRMS IN NIGERIA"
      },
      {
        "driveId": "1brP0V21bSSuqYEooDM9eF_JhRx0iVgJY",
        "fileTitle": "EFFECT OF INTERNATIONAL PUBLIC SECTOR ACCOUNTING STANDARDS ADOPTION ON QUALITY OF FINANCIAL REPORTING IN ADAMAWA STATE"
      },
      {
        "driveId": "1XTJiXavvCnY0Pa-SwUKAtFJx2FiO80ts",
        "fileTitle": "COMMUNITY DEVELOPMENT AND ENVIRONMENTAL EXPENDITURE ON FINANCIAL PERFORMANCE OF LISTED CONSUMER GOODS FIRMS IN NIGERIA"
      },
      {
        "driveId": "1Y9YcRzpLEbyi82ryv75W-PeQK7OypJy6",
        "fileTitle": "EFFECT OF RISK COMMITTEE INDEPENDENCE ON FINANCIAL STABILITY OF QUOTED DEPOSIT MONEY BANKS IN NIGERIA"
      }
    ]
  },
  {
    "key": "V4I3",
    "volume": 4,
    "issueNumber": 3,
    "year": 2025,
    "period": "September",
    "publishedAt": "2025-09-30",
    "folderId": "1tIURZSmgAT4Doi-5gRy0n_WAjlaw-kAv",
    "files": [
      {
        "driveId": "13yVfSQ6051pFIc1G4fawkxMwGnH7T47a",
        "fileTitle": "AUDIT COMMITTEE ATTRIBUTES AND AUDIT QUALITY. MODERATING EFFECT OF FIRM COMPLEXITY OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1akqkpIc2gl0Rsqmiio5o00N8GEcL7wJu",
        "fileTitle": "FIRM-SPECIFIC ATTRIBUTES AND AUDIT EFFECTIVENESS. AN EMPIRICAL REVIEW OF AUDIT CHARACTERISTICS AND FINANCIAL PERFORMANCE IN NIGERIA’S NON-FINANCIAL SECTOR"
      },
      {
        "driveId": "1UEcc5TLiwruRadhfhipArynJjFM6DWUr",
        "fileTitle": "FIRM SIZE AND PROFITABILITY AS DETERMINANTS OF ENVIRONMENTAL DISCLOSURE IN NIGERIA’S OIL AND GAS SECTOR"
      },
      {
        "driveId": "1_4kXGKW3TMEhN_6NUk54bu4R_qklfoil",
        "fileTitle": "BOARD SIZE AND GENDER DIVERSITY AS COMPLEMENTARY GOVERNANCE MECHANISMS IN PREVENTING FINANCIAL STATEMENT FRAUD IN NIGERIAN DEPOSIT MONEY BANKS"
      },
      {
        "driveId": "1W15uodGY6bcNtmOVuDTmnz9scJRNZjqO",
        "fileTitle": "GOVERNING BOARD ATTRIBUTES, AUDIT COMPETENCE, AND AUDIT INDEPENDENCE. A CONCEPTUAL REVIEW FOR UNDERSTANDING FINANCIAL REPORTING TIMELINESS IN THE NIGERIAN PUBLIC SECTOR"
      },
      {
        "driveId": "14qK5oHc4hOgyO1xXJ4bbySpT7D8LTJRv",
        "fileTitle": "NAVIGATING THE NEXUS. HOW FINANCING STRATEGIES SHAPE THE IMPACT OF OWNERSHIP STRUCTURE ON FIRM PERFORMANCE- A CONCEPTUAL REVIEW"
      },
      {
        "driveId": "10qyVc006JlJpj5H6-zsws-2wZfOnIw14",
        "fileTitle": "EFFECT OF AUDIT QUALITY ON EARNINGS MANAGEMENT OF LISTED CONGLOMERATE COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1qjNJ4ATCAhTmHsLnxMWzLXX4i7_zLtJ2",
        "fileTitle": "EFFECTS OF DIGITAL BANKING ON FINANCIAL PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1ZhqKfnxTT5tnVI2Mu8IWh2-g6ZOikg1-",
        "fileTitle": "CORPORATE RISK MANAGEMENT INDICATORS AND FINANCIAL PERFORMANCE OF LISTED OIL AND GAS FIRMS IN NIGERIA. INSTITUTIONAL OWNERSHIP AS THE MODERATOR",
        "hold": "Very similar to Garba & Alhaji in V5I1 (risk management, oil and gas, institutional ownership). Confirm it is a different paper."
      },
      {
        "driveId": "1L-QIYq_pCHY6Abx3kNcUkIHQXj5FfPvp",
        "fileTitle": "IMPACT OF FIRM ATTRIBUTES ON THE FINANCIAL PERFORMANCE OF SELECTED MANUFACTURING FIRMS IN NIGERIA"
      },
      {
        "driveId": "10voB3hF4BfrzSTckEt2xsAOCq_pMyvWK",
        "fileTitle": "THE IMPACT OF DIVIDEND PAYOUT RATIO ON RETURN ON EQUITY. EMPIRICAL EVIDENCE FROM DANGOTE CEMENT IN THE MANUFACTURING SECTOR"
      },
      {
        "driveId": "1hvidJHa_HBFhkTACdyXteAZHpMOB0nR-",
        "fileTitle": "ETHICS AND ACCOUNTABILITY IN PUBLIC ORGANIZATIONS. A STUDY OF SOME SELECTED PUBLIC UNIVERSITIES IN NORTH EASTERN NIGERIA"
      },
      {
        "driveId": "1pQaMbVSb0klsqKQxdtgWoOuEx8P3LDJy",
        "fileTitle": "ASSESSMENT OF THE RELATIONSHIP BETWEEN FOOD SECURITY AND POVERTY REDUCTION IN NIGERIA (1990-2024)"
      },
      {
        "driveId": "1xKfQoyJsewSgUpyFNV_QWFGtx_z5jL9d",
        "fileTitle": "BOARD CHARACTERISTICS AND FINANCIAL REPORTING QUALITY OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      }
    ]
  },
  {
    "key": "V4I2",
    "volume": 4,
    "issueNumber": 2,
    "year": 2025,
    "period": "June",
    "publishedAt": "2025-06-30",
    "folderId": "1ME2mrKLBZ_f8EKL8ktwMA0IlmFWKMooZ",
    "files": [
      {
        "driveId": "10gJ5CzQJr_Zjn0W8qac60bVW0m8ufhMm",
        "fileTitle": "IMPACT OF INTERNATIONAL FINANCIAL REPORTING STANDARD (IFRS) ON FINANCIAL REPORTING QUALITY OF LISTED DEPOSIT MONEY BANKS (DMB) IN NIGERIA"
      },
      {
        "driveId": "1oFlQ_-YQhl0Zcc_0a5pLeyrYgmM-1Tqa",
        "fileTitle": "THE EFFECT OF FINANCIAL RATIOS IN PREDICTING SHARE PRICE PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA FROM 2013 TO 2022"
      },
      {
        "driveId": "1suLSFrRD1Q07Xil-yKzuYP_Sok_fjjNE",
        "fileTitle": "MODERATING EFFECT OF OWNERSHIP CONCENTRATION ON ENVIRONMENTAL SUSTAINABILITY REPORTING AND FIRM VALUE OF LISTED SERVICE COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1G4MSIgNP1O133m1XSRffI0EbgLVc5PSq",
        "fileTitle": "MODERATING EFFECT OF MANAGERIAL OWNERSHIP ON THE RELATIONSHIP BETWEEN TAX PLANNING AND FINANCIAL PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1y2W-TGHdHFZm-8RTrHr7JdBG9AWP23Ur",
        "fileTitle": "MODERATING EFFECT OF FIRM SIZE ON THE RELATIONSHIP BETWEEN WORKING CAPITAL MANAGEMENT AND THE PROFITABILITY OF LISTED INDUSTRIAL GOODS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1tX09BulFFoneSFs62EzmPVrsyNUyO1cy",
        "fileTitle": "IMPACT OF UNITED STATES AGENCY FOR INTERNATIONAL DEVELOPMENT (USAID) FINANCIAL GUIDELINES ON FINANCIAL ACCOUNTABILITY AMONG NGOs IN TARABA STATE"
      },
      {
        "driveId": "1uIA8cbSrxPr4a_RivXUOegyvnC2eabxN",
        "fileTitle": "IMPACT OF MANAGEMENT OF ACCOUNT RECEIVABLES AS A DETERMINANT OF EFFICIENCY IN TARABA STATE WATER SUPPLY AGENCY, MAGAMI DISTRICT, JALINGO"
      },
      {
        "driveId": "1-GrrUmNSW80xbA1H-bymj035b5rLi29Y",
        "fileTitle": "IMPACT OF EMERGING TECHNOLOGIES ON AUDIT PRACTICES IN SELECTED AUDIT FIRMS IN TARABA STATE"
      },
      {
        "driveId": "1VEMrtAksFysh6qt680udSyJ3TQcWXPqy",
        "fileTitle": "IMPACT OF DIGITALIZATION OF TAX ADMINISTRATION ON TAX MORALE OF SELF-EMPLOYED TAXPAYERS IN TARABA STATE"
      },
      {
        "driveId": "1UBfHZTHX02U-j6Ey6c3Cb83Z4GDOtM9n",
        "fileTitle": "EFFECT OF INTERNAL CONTROL SYSTEM ON FINANCIAL PERFORMANCE OF SOME SELECTED BANKS IN NIGERIA"
      },
      {
        "driveId": "1nXzPhqaLtEQ5UmkAigWlmUyZCLWMD1aJ",
        "fileTitle": "EFFECT OF INTELLECTUAL CAPITAL DISCLOSURE ON FIRM VALUE OF LISTED FINANCIAL SERVICES COMPANIES IN NIGERIA"
      },
      {
        "driveId": "17u2PhssU-SdIP6Y08QtiuOycgdlpF1BW",
        "fileTitle": "EFFECT OF INFORMATION AND COMMUNICATION TECHNOLOGY ON FRAUD DETECTION AND PREVENTION IN TARABA STATE"
      },
      {
        "driveId": "1yQz7QuR4oG_9i6oUwJ8Z7drWaUuYJPoQ",
        "fileTitle": "EFFECT OF FINANCIAL LEVERAGE ON PERFORMANCE OF LISTED INDUSTRIAL GOODS FIRMS IN NIGERIA"
      },
      {
        "driveId": "1szSOJKdIDxYKDM-kmmKHiWh4xGT_kPT3",
        "fileTitle": "EFFECT OF FINANCIAL INSTRUMENTS ON FINANCIAL REPORTING QUALITY OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "13cARX9sepfO8hmDok5xMmfKikSTnZowW",
        "fileTitle": "EFFECT OF CREDIT RISK MANAGEMENT ON THE PROFITABILITY OF COMMERCIAL BANKS IN NIGERIA"
      },
      {
        "driveId": "1IAfV6Kqu-v1nX_Iy1VWH51qF2-iBKaHX",
        "fileTitle": "EFFECT OF CORPORATE GOVERNANCE ON FIRM VALUE OF LISTED INDUSTRIAL MANUFACTURING COMPANIES IN NIGERIA"
      },
      {
        "driveId": "12UP1nP6TbtaIL9N8dgtGoyNI_R6fSLdi",
        "fileTitle": "EFFECT OF BOARD DIVERSITY ON RISK DISCLOSURE AMONG LISTED INDUSTRIAL GOODS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1NX0YCylfahWt86x6-dpzqaierZaLjr0X",
        "fileTitle": "EFFECT OF BOARD ATTRIBUTES ON ENVIRONMENTAL RISK DISCLOSURE AMONG LISTED OIL AND GAS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "18OQjhqQ8Hsq9BxTev1Rqlv6biW7d30tC",
        "fileTitle": "EFFECT OF AUDIT QUALITY ON EARNINGS MANAGEMENT OF LISTED CONSUMER GOODS COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1E0NsuEK5DIKaSCxTzxnmGdqy15w8Aa8S",
        "fileTitle": "DIVIDEND POLICY ON FINANCIAL PERFORMANCE OF LISTED INDUSTRIAL GOODS FIRMS IN NIGERIA"
      },
      {
        "driveId": "1BrgWBOTJkOoS9-T_f1-K3aspSUBb5jVI",
        "fileTitle": "NEXUS BETWEEN ENVIRONMENTAL, ECONOMIC REPORTING AND FINANCIAL PERFORMANCE OF LISTED OIL AND GAS COMPANIES (DOWNSTREAM SECTOR) IN NIGERIA"
      },
      {
        "driveId": "1znoexAfZxlUKe65jytFfp5GcSl9ax2sG",
        "fileTitle": "IMPACT OF PRIVATIZED SECTORAL INVESTMENT ON ECONOMIC GROWTH IN NIGERIA"
      },
      {
        "driveId": "1J3sXpsFaGnSvKdNn9oqCXf46IjRAel_b",
        "fileTitle": "EFFECT OF BOARD ATTRIBUTES ON AUDIT REPORT OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "13y-i7s2xhxxC7AoB9ESnwJbzRDEdBfKH",
        "fileTitle": "EFFECT OF AUDIT COMMITTEE ATTRIBUTES ON FINANCIAL REPORTING FRAUD IN LISTED MANUFACTURING COMPANIES IN NIGERIA"
      },
      {
        "driveId": "1zFiqF5IZfaPfYcM3A6uqCkuwkbqvKgLz",
        "fileTitle": "AUDIT COMMITTEE CHARACTERISTICS AND FINANCIAL PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "18UvBbctqjUQNNwmgqV5S307eP7tXp6E_",
        "fileTitle": "CHARACTERISTICS OF RISK MANAGEMENT COMMITTEE AND FINANCIAL PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "17pHbUkCBNh1derGHgbURt4pQ85YFvo27",
        "fileTitle": "EFFECT OF DIVIDEND POLICY ON STOCK MARKET PERFORMANCE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA"
      },
      {
        "driveId": "1_vnDz_qaORHjEQBw2-GYMzKinmQjAm6E",
        "fileTitle": "EFFECT OF AUDIT COMMITTEE CHARACTERISTICS ON MARKET VALUE OF LISTED DEPOSIT MONEY BANKS IN NIGERIA. THE MODERATING EFFECT OF BOARD INDEPENDENCE"
      },
      {
        "driveId": "1kYfCpAVoEBYyucrKqklO1MMn_PDRAbLJ",
        "fileTitle": "MODERATING EFFECT OF CAPITAL ADEQUACY ON BOARD STRUCTURE AND FIRM VALUE OF LISTED CONGLOMERATE FIRMS IN NIGERIA"
      }
    ]
  }
];
