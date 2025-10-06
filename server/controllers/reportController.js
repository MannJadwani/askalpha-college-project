import reportModel from "../models/reportModel.js";
import genAI from "../config/gemini.js";

export const analyzeStock = async (req, res) => {
  try {
    const { userId, stock } = req.body;

    if (!stock) {
      return res.json({ success: false, message: "Stock is required" });
    }

    const model = "gemini-2.5-flash";

    const prompt = `You are an equity research analyst. Produce a comprehensive, grounded research report on: ${stock}.

Requirements
- Use web search to ground claims and include inline numeric citations like [1], [2] that map to a Sources section at the end.
- If a data point cannot be confidently found, write N/A rather than inventing values.
- Prefer the most recent full fiscal year and trailing-twelve-months (TTM) where available. Indicate currency.
- Keep to ~800–1300 words.

Report Structure
1) Company Overview: business model, key segments/products, revenue mix if available
2) Competitive Landscape: primary peers, differentiation
3) Recent Developments (last 12 months): major news, product launches, management changes, M&A, regulatory actions
4) Key Operating KPIs: unit metrics (e.g., users, ARPU, MAUs, GMV) if applicable
5) Historical Financials table (5 years if available):
   - Columns: Metric | FY T-4 | FY T-3 | FY T-2 | FY T-1 | FY T (latest) | TTM
   - Rows: Revenue, YoY Growth %, Gross Margin %, Operating Margin %, Net Income, Diluted EPS, Free Cash Flow, FCF Margin %, Cash, Total Debt
   - Add a line under the table noting currency and fiscal year end
6) Guidance & Consensus: management guidance and Street consensus (range/point), if available
7) Valuation: current share price (if found), market cap, enterprise value, key multiples (P/E, EV/EBITDA, EV/Sales or P/S), compare with 3–5 peers
8) Scenario Analysis: base, bull, bear with 2–3 explicit drivers and simple assumptions for each
9) Risks: 4–6 material risks with brief rationale
10) Investment Thesis & Outlook: 3–5 bullets and a one-paragraph synthesis (no explicit Buy/Sell rating wording)
11) Sources: numbered list mapping citations to titles and URLs

Formatting
- Use clear section headings matching the structure above
- Render the financials as a clean Markdown table
- Keep tone objective and analytical; avoid generic legal disclaimers`;

    const response = await genAI.models.generateContent({
      model,
      contents: [
        {
          role: "user",
          parts: [{ text: `${prompt}\n\nTarget: ${stock}` }],
        },
      ],
      config: {
        tools: [{ googleSearch: {} }],
        maxOutputTokens: 8000,
        temperature: 0.4,
        topP: 0.9,
      },
    });
    const text = response.text;

    const grounding = response.groundingMetadata;
    const sources = Array.isArray(grounding?.groundingChunks)
      ? grounding.groundingChunks
          .map((chunk) => chunk.web)
          .filter(Boolean)
          .map((w) => ({ title: w.title, uri: w.uri }))
      : [];

    const report = await reportModel.create({ userId, stock, analysis: text, sources });

    return res.json({ success: true, report });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getReports = async (req, res) => {
  try {
    const { userId } = req.body;

    const reports = await reportModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .limit(50);

    return res.json({ success: true, reports });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


