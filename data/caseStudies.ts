export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  /** Where the work stands, said plainly. */
  status: string;
  role: string;
  stack: string[];
  year: string;
  accentColor: string;
  problem: string;
  constraints: string[];
  built: { title: string; body: string }[];
  testing?: string;
  decision?: { title: string; body: string };
  differently: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "b2b-marketplace",
    title: "B2B Store Fed by a Distributor Catalog",
    tagline:
      "A hardware and software store for a managed-services company, fed nightly by a distributor's 1.25 million product file, with margins hidden from customers.",
    status:
      "Deployed to Azure and live in a closed partner preview. Ordering to the distributor is not turned on yet.",
    role: "Sole developer, OER Consulting",
    stack: ["TypeScript", "React", "Azure Functions", "Azure SQL", "Prisma", "Bicep", "Key Vault"],
    year: "2026",
    accentColor: "#2EB4EF",
    problem:
      "A managed-services company wanted to sell hardware and software online without holding stock. Its distributor publishes about 1.25 million products as a nightly flat file over SFTP, with prices, stock and vendor codes, but no images, specs or warranty data. The company needed a store its business customers could trust, with its own margins kept private.",
    constraints: [
      "The file is huge and changes every night, and a truncated or corrupted file must never wipe the catalog.",
      "Customers must never see cost or margin. If no price rule exists, no price shows.",
      "The distributor supplies no images or specs, and reuse rights for content were unconfirmed, so the store could not publish them yet.",
      "Credit terms, sandbox keys and legal pages depended on other people, so the build had to run safely without them.",
    ],
    built: [
      {
        title: "Catalog importer",
        body: "Parses the distributor's flat file, diffs it against the database by content hash, and applies only added, changed and discontinued products. Suspicious or truncated full files are blocked, and every run is recorded.",
      },
      {
        title: "Curation layer",
        body: "A whitelist of approved vendors and categories plus quality gates decide what is listed. New vendors arrive disabled and flagged for review. About 1.25 million products are loaded and about 12,000 are listed.",
      },
      {
        title: "Pricing engine",
        body: "Integer-cent math, rule precedence, a minimum-advertised-price floor and per-segment cost columns. Staff-built quotes can negotiate a line, but never at or below cost.",
      },
      {
        title: "Company accounts",
        body: "Owners, approvers and buyers, with per-approver order limits. Orders over a buyer's limit wait for approval before they reach staff.",
      },
      {
        title: "Azure deployment",
        body: "Bicep infrastructure, managed identity to the database, secrets in Key Vault, CI, and a manual deploy workflow.",
      },
    ],
    testing:
      "A scale test with 300,000 synthetic products: the first import took about 8 minutes, the same file again took 3 seconds because of the hash diff, and a full relist took 50 seconds. Storefront and staff queries finished under 0.8 seconds. The API has well over 100 automated tests, plus browser end-to-end checks.",
    decision: {
      title: "A decision worth noting",
      body: "I first built a guarded, one-time order submission to the distributor's API. When credit approval stalled, the owner chose to place orders by hand in the distributor's portal and record them in the staff portal. I changed the design to match (mark as placed, shipments with tracking, invoice, payment) instead of waiting. The API path stays switched off behind a flag.",
    },
    differently: [
      "Start the content and reuse-rights question with the distributor first. It blocked the storefront longer than any code did.",
      "Add a product sitemap and prerendering earlier, since the storefront is client-rendered.",
    ],
  },
  {
    slug: "multi-tenant-platform",
    title: "Multi-Tenant SaaS Sold Through Partners",
    tagline:
      "A messaging-first CRM that grew into a platform: several products on one core, a separate database per customer, and a pricing model built for resellers.",
    status:
      "In production. Three products run on the same core: a texting CRM, a help desk and a behavior tracker.",
    role: "Sole developer and owner, OER Consulting",
    stack: ["TypeScript", "React", "Azure Functions", "Azure SQL", "Prisma", "Twilio", "Entra External ID", "Bicep", "GitHub Actions"],
    year: "2026",
    accentColor: "#8B5CF6",
    problem:
      "An organization running text-message outreach used a basic white-label texting tool with no real inbox, no contact record, and a 9.4% opt-out rate that put its carrier registration at risk. I rebuilt it as a messaging-first CRM, then turned that into a platform I could sell to many customers through reseller partners.",
    constraints: [
      "Each customer's data had to stay separate, and a bug in one customer's request must never reach another's database.",
      "Carrier and legal rules apply to texting: honor opt-outs, send only between 8 a.m. and 8 p.m. in the recipient's time zone, and never rotate numbers to dodge filtering.",
      "Twilio webhooks must be answered fast, even when a serverless database is paused.",
      "Partners sell and support the product, so pricing and permissions had to model that.",
    ],
    built: [
      {
        title: "A database per customer",
        body: "Each organization gets its own database, Twilio subaccount and Teams channel. A request finds its organization through a checked membership, a routing entry in always-on table storage, and a marker row proving the database belongs to that organization. Code that tries to open a database outside an organization context throws instead of guessing.",
      },
      {
        title: "Safe webhooks and sends",
        body: "Twilio requests are signature-checked, queued and answered immediately, and workers write to the database afterward. Status updates only move forward, and sends are idempotent so a retry can never text someone twice.",
      },
      {
        title: "Roles and scoping",
        body: "Owner, partner and customer consoles. Partners see only their own customers, and requests outside your scope return 404.",
      },
      {
        title: "A pricing model for resellers",
        body: "A perpetual license plus a small monthly support fee, add-ons that never raise the monthly fee, and texting passed through at cost plus a rate. Partners keep 25% of license sales and 40% of support.",
      },
      {
        title: "Provisioning through CI",
        body: "Creating and offboarding a customer runs through workflows, with infrastructure as code in Bicep, uptime checks, CodeQL and Dependabot.",
      },
      {
        title: "A product registry and a playbook",
        body: "Adding a new app is now a documented, ordered recipe of about 640 lines, including a list of landmines from earlier builds.",
      },
    ],
    testing:
      "An automated test suite and end-to-end tests cover the API and the consoles, and the platform is deployed to Azure from CI.",
    differently: [
      "Write the new-app playbook after the first extra app, not the third.",
      "Put the customer onboarding guide in place before the first external customer, not after.",
    ],
  },
  {
    slug: "client-site-revamp",
    title: "From Six Change Requests to a Tested Site",
    tagline:
      "A website revamp for a youth basketball training business: client requests triaged into a plan, a conflict caught before it shipped, and a 14-page preview tested on real devices.",
    status:
      "A 14-page preview is built and tested. It is not launched yet and is waiting on the client's logo, schedules and approvals.",
    role: "Lead developer and project owner, OER Consulting",
    stack: ["Static site", "Cloudflare", "Azure Functions", "HighLevel CRM"],
    year: "2026",
    accentColor: "#F59E0B",
    problem:
      "The client's website was out of date. The owner wanted a redesign with parallax scrolling, then sent six more requests: a page for schools, training locations and schedules, an online community, free resources, a CRM integration and a team page. An outside review added more advice, some of it factual claims about the business.",
    constraints: [
      "Several suggested claims could not be published without proof or permission, such as naming a partner school or showing photos of children.",
      "Different pages gave different age ranges for the program.",
      "The legal pages were drafts that still needed a lawyer's review.",
      "Forms had to feed the client's CRM without breaking its existing setup.",
    ],
    built: [
      {
        title: "Triage before building",
        body: "I turned the requests and the outside review into one plan: what to adopt, what to adjust, and what to verify first. The outside review was treated as advice, not fact.",
      },
      {
        title: "A conflict caught early",
        body: "The review suggested a headline about a \"partnership\" with a school, but the client's own waiver says the program is independent of that school. I flagged it before it could ship and listed the written permission that would be needed.",
      },
      {
        title: "A lead-routing spec",
        body: "Each audience (parents, schools, online athletes, store customers) maps to a form, a set of fields and a CRM destination, with names frozen so the website and CRM stay in sync.",
      },
      {
        title: "Built and tested on real devices",
        body: "Fourteen pages, checked in Chrome, WebKit and an iPhone emulator, and confirmed by the owner on a real iPhone.",
      },
      {
        title: "A launch that fails safely",
        body: "The deploy build refuses to run while a blockers report has open items, and the preview stays unindexed. Form code is written and tested against fakes, but switched off until the CRM setup is agreed.",
      },
    ],
    testing:
      "Mobile and desktop testing repeats for each new page. The owner's first reaction to the preview was \"looks good so far.\"",
    differently: [
      "Ask for the real schedules, age ranges and photo permissions in the first week. Content, not design, was the bottleneck.",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
