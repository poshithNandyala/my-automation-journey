const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Put all your scraping scripts in a dedicated folder
  testDir: './scripts',
  
  // If a script fails, how many times should it automatically restart?
  retries: 2,
  
  // How many browser contexts should run simultaneously? 
  // (Scale this up on AWS, keep it low on your local machine)
  workers: 2, 
  
  // The maximum time a single automation run can take before it is killed
  timeout: 60000, 

  use: {
    // Run invisibly (true) or visibly (false)
    headless: true,
    
    // Default viewport size (some bot detectors check if your screen size makes sense)
    viewport: { width: 1920, height: 1080 },
    
    // Ignore invalid SSL certificates on sketchier target sites
    ignoreHTTPSErrors: true,

    // If a script fails, automatically record a video of the failure so you can debug it later
    video: 'retain-on-failure',
  },
});