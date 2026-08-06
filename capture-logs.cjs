const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ 
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    const page = await browser.newPage();
    
    // Capture console logs
    page.on('console', msg => {
      const type = msg.type();
      if (type === 'error' || type === 'warning') {
        console.log(`[BROWSER ${type.toUpperCase()}] ${msg.text()}`);
      }
    });

    // Capture page errors
    page.on('pageerror', err => {
      console.log(`[PAGE ERROR] ${err.message}`);
    });

    console.log("Navigating to http://localhost:5173...");
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle2', timeout: 15000 });
    
    console.log("Waiting a bit to let the scene load...");
    await new Promise(r => setTimeout(r, 5000));
    
    await browser.close();
    console.log("Done.");
  } catch (err) {
    console.error("Puppeteer Script Error:", err);
  }
})();
