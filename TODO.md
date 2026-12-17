# Publication checklist

- [TODO: OG image] Replace the typographic placeholder at public/og-image.png with approved artwork. Use a 1200 x 630 PNG with the name and roles inside the margins. Update both preview alt tags if the content changes.
- Verify https://yaswanthv.vercel.app in Google Search Console and submit /sitemap.xml after deployment. Check the social preview and canonical URL.

## Content evidence

- [TODO: metric] Supply a measured outcome for each of SecureIQ, April, TCE-Connect, AQRO and FeelTrack. Replace each impact field in src/data/projects.js.
- [TODO: image] Supply approved WebP screenshots for those five projects. Add descriptive alt text and intrinsic dimensions when enabling screenshots. Cards currently use text only.
- [TODO: URL] Supply public source links for SecureIQ and April, and live demos for SecureIQ, April, AQRO and FeelTrack if available. AQRO's listed deployment returned 404. Use only verified destinations.
- [TODO: URL] Add individual verification links in src/data/background.js for Developing AI Applications with Python and Flask, Machine Learning Introduction for Everyone, Generative AI for Everyone and Python for Data Science.
- [TODO: URL] Obtain the Tarcin Robotic LLP verification URL for INT/SD/211398 to enable its certificate link.
- Confirm specific technologies used in each hackathon before adding them. C, Java, Matplotlib and Jupyter lack clear examples in the selected work and were omitted. Prepare examples for NumPy, Pandas, Scikit-learn and MySQL from the older projects.

## Contact and deployment

- Create an EmailJS service and a template with {{name}}, {{email}} and {{message}}. Set a fixed recipient and reply-to using {{email}}. Restrict allowed origins to the site and local development.
- Copy .env.example to .env.local and set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY. These values are public in the bundle. Keep private keys out of Vite.
- Set the same variables for the intended Vercel environments, redeploy and test delivery and reply-to with a real submission.
