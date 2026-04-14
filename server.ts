import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import Parser from "rss-parser";

const app = express();
const PORT = 3000;
const parser = new Parser({
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
  },
});

// Economic Times RSS Feed - Top Stories
const ET_RSS_URL = "https://economictimes.indiatimes.com/rssfeedstopstories.cms";
const NEWS_API_URL = "https://newsapi.org/v2/top-headlines?country=in&category=business";

const MOCK_NEWS = [
  {
    id: "mock-1",
    title: "Nifty 50 hits new record high as global markets rally",
    description: "Indian markets continue their upward trajectory with strong gains in IT and banking sectors.",
    source: "Market Pulse",
    url: "#",
    image: "https://picsum.photos/seed/market/800/400",
    publishedAt: new Date().toISOString()
  },
  {
    id: "mock-2",
    title: "AI Regulation: India proposes new framework for ethical development",
    description: "The government is working on a comprehensive policy to balance innovation and safety in artificial intelligence.",
    source: "Tech Insider",
    url: "#",
    image: "https://picsum.photos/seed/ai/800/400",
    publishedAt: new Date().toISOString()
  },
  {
    id: "mock-3",
    title: "Startup funding in India surges 20% in Q1 2026",
    description: "Venture capital firms are showing renewed interest in Indian fintech and edtech startups.",
    source: "Business Weekly",
    url: "#",
    image: "https://picsum.photos/seed/startup/800/400",
    publishedAt: new Date().toISOString()
  }
];

async function fetchWithRetry(url: string, retries: number = 2): Promise<any> {
  for (let i = 0; i <= retries; i++) {
    try {
      console.log(`Fetching news from ${url}... (Attempt ${i + 1})`);
      
      if (url.includes("newsapi.org")) {
        const apiKey = process.env.NEWS_API_KEY;
        if (!apiKey || apiKey.trim() === "") {
          console.log("NEWS_API_KEY is missing or empty, skipping NewsAPI");
          throw new Error("NEWS_API_KEY not found");
        }
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout
        
        try {
          const response = await fetch(`${url}&apiKey=${apiKey}`, { signal: controller.signal });
          clearTimeout(timeoutId);
          
          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`NewsAPI error! status: ${response.status}, body: ${errorText}`);
          }
          const data = await response.json();
          
          if (!data.articles || data.articles.length === 0) throw new Error("No articles found in NewsAPI");

          return data.articles.map((item: any) => ({
            id: item.url || `newsapi-${Math.random()}`,
            title: item.title,
            description: item.description || "No description available",
            content: item.content,
            source: item.source?.name || "NewsAPI",
            url: item.url,
            image: item.urlToImage || `https://picsum.photos/seed/${Math.random()}/800/400`,
            publishedAt: item.publishedAt || new Date().toISOString(),
          }));
        } catch (fetchErr) {
          clearTimeout(timeoutId);
          throw fetchErr;
        }
      }

      // RSS Parser doesn't easily support AbortController in parseURL
      // but we can try to wrap it if needed. For now, just rely on its internal timeout if any.
      const feed = await parser.parseURL(url);
      console.log("News fetched successfully from RSS");
      
      if (!feed.items || feed.items.length === 0) throw new Error("No items found in RSS feed");

      return feed.items.map((item: any) => ({
        id: item.guid || item.link || `rss-${Math.random()}`,
        title: item.title,
        description: item.contentSnippet || item.content || "No description available",
        content: item.content,
        source: "Economic Times",
        url: item.link,
        image: item.enclosure?.url || `https://picsum.photos/seed/${Math.random()}/800/400`,
        publishedAt: item.pubDate || new Date().toISOString(),
      }));
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      if (i === retries) {
        console.error(`Error fetching news from ${url}: ${msg}`);
        throw error;
      }
      console.log(`Retry ${i + 1} failed for ${url}: ${msg}, retrying...`);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1s before retry
    }
  }
}

async function startServer() {
  // API Route for News
  app.get("/api/news", async (req, res) => {
    try {
      // Try ET RSS first (preferred)
      try {
        const news = await fetchWithRetry(ET_RSS_URL);
        return res.json(news);
      } catch (etError) {
        console.log("ET RSS failed, trying NewsAPI fallback...");
        try {
          const news = await fetchWithRetry(NEWS_API_URL);
          return res.json(news);
        } catch (newsApiError) {
          console.log("NewsAPI failed, using mock data fallback...");
          return res.json(MOCK_NEWS);
        }
      }
    } catch (error) {
      console.error("Critical news fetching error:", error);
      return res.json(MOCK_NEWS); // Always return something
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
