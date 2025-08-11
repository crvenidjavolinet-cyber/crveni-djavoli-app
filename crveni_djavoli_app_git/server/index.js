// server/index.js
const express = require('express');
const fetch = require('node-fetch');
const cheerio = require('cheerio');
const app = express();
const PORT = process.env.PORT || 4000;
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});
app.get('/api/news/crvenidjavoli', async (req, res) => {
  try {
    const resp = await fetch('https://crvenidjavoli1989.com');
    const html = await resp.text();
    const $ = cheerio.load(html);
    const items = [];
    $('h2, .entry-title, .news-title').each((i, el) => {
      if (i < 30) {
        const a = $(el).find('a');
        items.push({ title: a.text().trim() || $(el).text().trim(), link: a.attr('href') || null });
      }
    });
    res.json({ ok: true, items });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});
app.get('/api/news/radnicki', async (req, res) => {
  try {
    const resp = await fetch('https://www.fkradnicki.com');
    const html = await resp.text();
    const $ = cheerio.load(html);
    const items = [];
    $('h3, .post, .news-item').each((i, el) => {
      if (i < 30) {
        const a = $(el).find('a');
        items.push({ title: a.text().trim() || $(el).text().trim(), link: a.attr('href') || null });
      }
    });
    res.json({ ok: true, items });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});
app.listen(PORT, () => console.log(`Scraper server listening on ${PORT}`));
