# SpendlyGo website

The English product site is plain HTML, CSS and JavaScript. The homepage, FAQ disclosures, download links and permanent support and legal pages render without JavaScript. The shared script handles mobile navigation, screenshot previews, old bookmarks and preparing a support email.

## Files and publishing

| File or directory | Purpose |
| --- | --- |
| `index.html` | Homepage, plans, FAQ and matching SoftwareApplication and FAQPage structured data |
| `support/`, `privacy/`, `terms/` | Standalone, directly linkable pages |
| `assets/` | Shared styles and behavior, optimized App Store screenshots, social image, Apple badge and local QR |
| `sitemap.xml`, `robots.txt` | Canonical page inventory and sitemap location |

Apply these files to the existing GitHub Pages publishing source, alongside the existing repository files. This downloaded folder has no Git history. Merge the listed files into the publishing repository so existing media and its `erp_automation/` directory remain available. The site requires no package installation, compilation, backend or workflow change. The support form opens the visitor’s email client for review and sending. A visible email address also supports manual contact.

For a project-path preview, serve the site from a directory named `spendlygo-support` under a local static server’s document root. Visit `/spendlygo-support/` and check both the direct legal pages and the original `#/privacy`, `#/terms`, `#/faq`, `#/contact` and `#/pricing` links. JavaScript resolves these legacy bookmarks.

English uses the project root. Future translated pages can live in sibling directories such as `de/`, `fr/` and `it/` and reuse the shared assets. Each published translation should have its own language, canonical URL, metadata, structured text and reciprocal language links. Add translations to the sitemap as they go live. Crawlers use the **host-root** robots.txt. The project-level file documents the intended configuration. Submit this project’s sitemap to the verified search property, or reference it from the host-root file if that site is under your control.

## Product evidence reviewed on 14 December 2026

The local archive identifies SpendlyGo 2.1, build 2, with a minimum iOS version of 26.0. The Swiss storefront lists version 2.1. The version-bump source revision is `3cfdd67` in the separate app repository. The website uses the public listing, release-specific source and archive disclosures. The app repository was inspected read-only. [Swiss App Store listing](https://apps.apple.com/ch/app/spendlygo/id6754088390?l=en-GB)

| Subject | Evidence and editorial decision |
| --- | --- |
| Free allowance | ScanGate checks the calendar month and counts successful scans. Free includes 10 per calendar month. |
| Reports | The listing and App Store release copy include CSV and PDF on Free. AccountantPackageView allows preview and gates ZIP creation behind Pro. The builder supplies expense data, VAT summaries, the PDF and available receipt documents. |
| Subscription | Premium and Pro refer to the same paid tier. The Swiss purchase rows show CHF 5.00 and CHF 39.95 with identical display names. The site uses the owner-supplied monthly and annual billing periods. CHF 39.95 saves 33.4% against twelve CHF 5.00 payments. The listing description and local StoreKit test file use 4.99 and 39.99. Production App Store Connect verification of billing periods and introductory offers remains pending. |
| Sync and extraction | The release enables CloudKit, which can sync receipt data automatically through a private iCloud account. Receipt images are stored locally. The release archive’s privacy text and OwnModelInferenceService describe opt-in text delivery to the user's model endpoint, masking card-like numbers. The archived disclosure supersedes the older website wording about sending receipt images to a SpendlyGo recognition service. |
| ERP | The release enables Direct Mode. The native ERP OAuth screen and ERP time tracking are disabled in release builds. The example templates include QuickBooks Online and Xero. Deployment-specific permissions, endpoint compatibility and third-party acceptance require testing with the receiving system. |
| Marketing claims | The older live page asserted weekly volume, accuracy and speed, presented unattributed quotes, and advertised a trial. No supporting evidence was available for publishing those claims. |
| Support and legal | Replaced two placeholder Formspree actions with one email draft. Updated the website Terms to reflect the monthly allowance and the website Privacy Policy to match the archived app’s model-provider and iCloud disclosures. The listing description labels the Apple EULA as its privacy policy in one place. Its dedicated privacy link and the app’s privacy link use the supported legacy website URL. Review the listing text separately. |

The app visuals come from the developer’s November 2026 App Store screenshot set, including receipts, insights, scan, detail, reports and month close screens. The social card uses the supplied App Store banner. The hero pairs the receipt library with the Insights screen. The current icon comes from the iOS app’s AppIcon set. Apple’s official badge links to the Swiss App Store. No replacement screenshot is pending.

## Conversion experiments

- Test the receipt-library hero against the real month close preview with freelancers. Ask each participant what they can export for free and what requires Premium after viewing the page briefly.
- Test the QR code beside the first desktop download action against its current placement near the footer. Compare successful phone handoffs in a moderated session. App Store campaign links could support a later acquisition test if measurement is approved.

## Verification

Served the deployable files under the full project path. Chromium checks covered all four pages at 320, 390, 768, 1024 and 1440 CSS pixels. Verified keyboard operation and focus return for all four screenshot previews, internal files and fragment targets, store destinations, decoded QR content, keyboard navigation, Escape, mobile navigation with scripting disabled, FAQ toggles, form validation and the generated email draft. The visible FAQ and its structured data matched. Sitemap parsing, JavaScript syntax and formatting checks passed.

Automated accessibility checks reported zero violations in the tested light and dark views. The final isolated mobile Lighthouse run on localhost scored 100 for performance, accessibility, best practices and SEO, with 1.7 seconds largest contentful paint and zero cumulative layout shift. These are local lab measurements. Production hosting and real-device App Store checkout require separate verification.
