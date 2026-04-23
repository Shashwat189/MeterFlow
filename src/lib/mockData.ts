// Mock data for MeterFlow — realistic numbers for a usage-based API metering platform

export const usageOverTime = Array.from({ length: 24 }, (_, i) => {
  const hour = i.toString().padStart(2, "0");
  const base = 2400 + Math.sin(i / 3) * 800 + Math.random() * 600;
  return {
    time: `${hour}:00`,
    requests: Math.round(base + (i > 8 && i < 20 ? 1800 : 0)),
    errors: Math.round((base + (i > 8 && i < 20 ? 1800 : 0)) * (0.008 + Math.random() * 0.014)),
    latency: Math.round(82 + Math.sin(i / 4) * 18 + Math.random() * 10),
  };
});

export const revenueByMonth = [
  { month: "Jul", revenue: 12480, mrr: 9800 },
  { month: "Aug", revenue: 14210, mrr: 10900 },
  { month: "Sep", revenue: 16980, mrr: 12400 },
  { month: "Oct", revenue: 19340, mrr: 14100 },
  { month: "Nov", revenue: 22780, mrr: 16700 },
  { month: "Dec", revenue: 26410, mrr: 19200 },
  { month: "Jan", revenue: 31220, mrr: 22500 },
  { month: "Feb", revenue: 35890, mrr: 25800 },
  { month: "Mar", revenue: 41250, mrr: 29600 },
  { month: "Apr", revenue: 48710, mrr: 34200 },
];

export const topApis = [
  { name: "payments-v2", requests: 1284000, revenue: 8420 },
  { name: "geocoder", requests: 982000, revenue: 6180 },
  { name: "fraud-score", requests: 740000, revenue: 5820 },
  { name: "image-ocr", requests: 612000, revenue: 4910 },
  { name: "translate-api", requests: 488000, revenue: 3640 },
  { name: "weather-pro", requests: 312000, revenue: 2110 },
];

export const statusBreakdown = [
  { name: "2xx Success", value: 96.2, color: "hsl(220 10% 28%)" },
  { name: "4xx Client", value: 2.6, color: "hsl(220 10% 55%)" },
  { name: "5xx Server", value: 0.7, color: "hsl(0 65% 45%)" },
  { name: "Throttled", value: 0.5, color: "hsl(220 13% 78%)" },
];

export const adminUsers = [
  { id: "u_8421", name: "Aarav Mehta", email: "aarav@stripe-clone.io", role: "API Owner", apis: 12, usage: "8.4M", status: "active" },
  { id: "u_8331", name: "Priya Sharma", email: "priya@northwind.dev", role: "API Owner", apis: 4, usage: "2.1M", status: "active" },
  { id: "u_8201", name: "Marcus Lange", email: "marcus@cohere-labs.com", role: "Consumer", apis: 0, usage: "612K", status: "active" },
  { id: "u_7990", name: "Linh Tran", email: "linh@vectorize.ai", role: "API Owner", apis: 7, usage: "4.8M", status: "suspended" },
  { id: "u_7812", name: "Sofia Reyes", email: "sofia@mapforge.co", role: "Consumer", apis: 0, usage: "284K", status: "active" },
  { id: "u_7644", name: "Ethan Park", email: "ethan@latency.gg", role: "Admin", apis: 0, usage: "—", status: "active" },
  { id: "u_7501", name: "Naomi Klein", email: "naomi@fluxhq.io", role: "Consumer", apis: 0, usage: "98K", status: "active" },
];

export const platformApis = [
  { id: "api_payments_v2", name: "payments-v2", owner: "Aarav Mehta", requests: "1.28M", status: "healthy", latency: "42ms" },
  { id: "api_geocoder", name: "geocoder", owner: "Priya Sharma", requests: "982K", status: "healthy", latency: "68ms" },
  { id: "api_fraud_score", name: "fraud-score", owner: "Aarav Mehta", requests: "740K", status: "degraded", latency: "184ms" },
  { id: "api_image_ocr", name: "image-ocr", owner: "Linh Tran", requests: "612K", status: "healthy", latency: "210ms" },
  { id: "api_translate", name: "translate-api", owner: "Linh Tran", requests: "488K", status: "healthy", latency: "94ms" },
  { id: "api_weather", name: "weather-pro", owner: "Priya Sharma", requests: "312K", status: "down", latency: "—" },
];

export const apiKeys = [
  { id: "k_1", label: "Production · web", key: "mf_live_8a4f••••••••••••2c91", created: "2024-09-12", lastUsed: "2 min ago", usage: "1.24M", status: "active" },
  { id: "k_2", label: "Production · mobile", key: "mf_live_b21e••••••••••••a7d3", created: "2024-09-12", lastUsed: "8 min ago", usage: "812K", status: "active" },
  { id: "k_3", label: "Staging", key: "mf_test_9f0c••••••••••••11ab", created: "2024-11-04", lastUsed: "3 hr ago", usage: "42K", status: "active" },
  { id: "k_4", label: "Internal analytics", key: "mf_live_7d22••••••••••••08fe", created: "2025-01-18", lastUsed: "yesterday", usage: "118K", status: "rotated" },
  { id: "k_5", label: "Legacy worker", key: "mf_live_3a91••••••••••••6bc4", created: "2024-04-02", lastUsed: "14 days ago", usage: "0", status: "revoked" },
];

export const requestLogs = [
  { ts: "16:42:08.214", method: "POST", endpoint: "/v2/payments/charge", key: "mf_live_8a4f…2c91", status: 200, latency: "38ms" },
  { ts: "16:42:08.197", method: "GET", endpoint: "/v1/geocode", key: "mf_live_b21e…a7d3", status: 200, latency: "72ms" },
  { ts: "16:42:08.144", method: "POST", endpoint: "/v2/fraud/score", key: "mf_live_8a4f…2c91", status: 429, latency: "12ms" },
  { ts: "16:42:08.091", method: "GET", endpoint: "/v1/translate", key: "mf_live_7d22…08fe", status: 200, latency: "104ms" },
  { ts: "16:42:08.022", method: "POST", endpoint: "/v2/payments/refund", key: "mf_live_8a4f…2c91", status: 200, latency: "61ms" },
  { ts: "16:42:07.988", method: "GET", endpoint: "/v1/ocr/extract", key: "mf_test_9f0c…11ab", status: 502, latency: "1.4s" },
  { ts: "16:42:07.944", method: "GET", endpoint: "/v1/geocode/reverse", key: "mf_live_b21e…a7d3", status: 200, latency: "58ms" },
  { ts: "16:42:07.901", method: "POST", endpoint: "/v2/payments/charge", key: "mf_live_8a4f…2c91", status: 200, latency: "44ms" },
  { ts: "16:42:07.832", method: "GET", endpoint: "/v1/weather/current", key: "mf_live_3a91…6bc4", status: 401, latency: "8ms" },
  { ts: "16:42:07.799", method: "POST", endpoint: "/v2/fraud/score", key: "mf_live_8a4f…2c91", status: 200, latency: "92ms" },
];

export const ownerApis = [
  { id: "api_1", name: "payments-v2", baseUrl: "https://api.meterflow.io/v2/payments", requests: "1.28M", revenue: "$8,420", status: "live", plan: "Pro" },
  { id: "api_2", name: "fraud-score", baseUrl: "https://api.meterflow.io/v2/fraud", requests: "740K", revenue: "$5,820", status: "live", plan: "Pro" },
  { id: "api_3", name: "image-ocr", baseUrl: "https://api.meterflow.io/v1/ocr", requests: "612K", revenue: "$4,910", status: "live", plan: "Free" },
  { id: "api_4", name: "internal-tax-calc", baseUrl: "https://api.meterflow.io/v1/tax", requests: "12K", revenue: "$0", status: "draft", plan: "Free" },
];

export const invoices = [
  { id: "INV-2025-0421", date: "Apr 01, 2025", amount: "$1,284.50", plan: "Pro · Usage", status: "paid" },
  { id: "INV-2025-0398", date: "Mar 01, 2025", amount: "$982.10", plan: "Pro · Usage", status: "paid" },
  { id: "INV-2025-0341", date: "Feb 01, 2025", amount: "$876.20", plan: "Pro · Usage", status: "paid" },
  { id: "INV-2025-0289", date: "Jan 01, 2025", amount: "$742.80", plan: "Pro · Usage", status: "paid" },
  { id: "INV-2024-0241", date: "Dec 01, 2024", amount: "$612.40", plan: "Pro · Usage", status: "refunded" },
];

export const systemServices = [
  { name: "API Gateway", status: "operational", uptime: "99.998%", region: "us-east-1" },
  { name: "Metering Pipeline", status: "operational", uptime: "99.992%", region: "global" },
  { name: "PostgreSQL Primary", status: "operational", uptime: "99.999%", region: "us-east-1" },
  { name: "Redis (Rate-limit)", status: "operational", uptime: "99.997%", region: "us-east-1" },
  { name: "BullMQ Workers", status: "degraded", uptime: "99.81%", region: "eu-west-1" },
  { name: "Stripe Connector", status: "operational", uptime: "99.995%", region: "global" },
  { name: "ClickHouse Analytics", status: "operational", uptime: "99.991%", region: "us-east-1" },
  { name: "Webhook Dispatcher", status: "operational", uptime: "99.984%", region: "global" },
];
