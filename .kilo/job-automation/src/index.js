const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function jobAutomation() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  console.log('🚀 Starting job automation...');
  
  // ==================== CONFIGURE YOUR JOBS HERE ====================
  const jobs = [
    { url: 'https://www.naukri.com/apply', title: 'Naukri Job 1' },
    { url: 'https://www.linkedin.com/jobs/apply', title: 'LinkedIn Job 1' },
    // Add your company career pages and other job sites here
  ];
  
  for (const job of jobs) {
    try {
      console.log(`\n📌 Applying to: ${job.title}`);
      await page.goto(job.url, { waitUntil: 'networkidle' });
      
      // Example: Click "Easy Apply" or "Apply Now" buttons
      await page.click('button:has-text("Apply")');
      
      // Add your specific apply logic for each site
      // For Naukri: await page.click('#applyButton');
      // For LinkedIn: await page.fill('input[name="email"]', 'your@email.com');
    } catch (error) {
      console.error(`❌ Failed to apply to ${job.title}: ${error.message}`);
    }
  }
  
  console.log('✅ Automation finished');
  await browser.close();
}

jobAutomation().catch(console.error);
