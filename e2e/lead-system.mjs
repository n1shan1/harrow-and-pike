// Stands in for the owner dashboard's /api/enquiries. The visitor's name decides how it answers.
import { createServer } from "node:http";

const saved = new Map();
let broken = 0;
createServer(async (req, res) => {
  const reply = (status, body) => res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
  if (req.method === "GET") return reply(200, [...saved.values()]);
  let text = "";
  for await (const part of req) text += part;
  const lead = JSON.parse(text);
  if (lead.name === "Broken Once" && broken++ === 0) return reply(500, { error: "broken" });
  if (lead.name === "Too Many") return reply(429, { error: "limit" });
  await new Promise((done) => setTimeout(done, 400));
  const count = (saved.get(lead.submission)?.count ?? 0) + 1;
  saved.set(lead.submission, { ...lead, count });
  reply(200, { received: true });
}).listen(3127);
