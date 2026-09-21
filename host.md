# ERP Hosting & Database Comparison

**Infrastructure Decision Brief**

Choosing the right stack for an ERP web app + database + business mailboxes + custom domain, across several size scenarios (from a single HR module to a multi-client platform). The **baseline** used for most tables is 15 users, 5 years, 10 GB.

`ERP Web App` · `Database` · `6 Sizing Scenarios` · `16 Stack Options` · `Business Mailboxes` · `Custom Domain`

**Contents:** 1. Executive summary and sizing scenarios · 2. Database and host pricing · 3. Fit for an ERP workload · 4. Top 16 full-stack options · 5. VPS vs serverless · 6. Cost breakdown · 7. Cases and scenarios · 8. Recommendation · 9. Implementation checklist and risks · Notes

---

## 1. Executive Summary

| | Option A — Self-Managed VPS | Option B — Managed Serverless (Recommended) |
|---|---|---|
| **Stack** | Hostinger KVM 1 VPS + Spaceship | Vercel + Neon + Spaceship |
| **Model** | Single self-managed virtual server | Separated, fully managed serverless stack |
| **Domain (.com)** | ~$9.98 / yr (~$0.83 / mo) | ~$9.98 / yr (~$0.83 / mo) |
| **Website hosting** | VPS from $6.49 / mo (includes the database) | $0 (Hobby) / $20 (Pro) |
| **Database (10 GB)** | $0 extra (self-hosted Postgres, 50 GB NVMe) | Neon Launch, ~$5.50 – $9.50 / mo |
| **Business mailboxes** | $2.95 – $7.95 / mo | ~$5.00 / mo |
| **Minimum monthly** | **~$10.27 / mo** | **~$9.33 / mo** |
| **Best for** | Internal tools, monolithic apps, teams with a sysadmin | SaaS and modern web apps that want zero server maintenance |

> **Recommendation:** Option B (Vercel + Neon + Spaceship) for a managed, low-maintenance ERP front end and database. Choose Option A only if a sysadmin will own the server, or if the ERP needs long-lived background jobs or WebSockets.

### Baseline sizing assumption

| Item | Value |
|---|---|
| Users | 15 |
| Horizon | 5 years |
| Estimated database size after 5 years (all modules) | ~3 – 8 GB |
| **Planned capacity (safety margin)** | **10 GB** |
| Attachments (PDFs, scans, images) | **Not included.** Keep in object storage (S3 / Cloudflare R2), not in Postgres. |

The 10 GB figure is a ceiling with headroom for backup and history overhead and faster-than-expected growth. It is not a prediction. Review actual size after year 1 and re-plan if the database exceeds ~5 GB.

### Sizing scenarios

The baseline is only one case. These six cover the realistic range. All sizes are rule-of-thumb estimates from typical ERP deployments (the base install is ~0.1 – 0.4 GB, and accounting, inventory and message history grow fastest), not measurements from your systems.

| # | Scenario | Users | Modules | Data after 1 year | Data after 5 years | Plan for |
|---|---|---|---|---|---|---|
| S1 | **Starter** | 5 | HR only | 0.2 – 0.5 GB | 0.3 – 1 GB | **1 GB** |
| S2 | **Core business** | 15 | Accounting, sales / CRM, purchase, HR | 0.5 – 1.5 GB | 2 – 6 GB | **5 GB** |
| S3 | **Baseline: full suite** | 15 | All modules | 0.8 – 2 GB | 3 – 8 GB | **10 GB** |
| S4 | **Growing company** | 50 | All modules incl. inventory and manufacturing | 2 – 6 GB | 10 – 30 GB | **30 GB** |
| S5 | **High volume** | 100+ | POS / retail or heavy stock movement | 10 – 30 GB | 50 – 200+ GB | **50 – 100+ GB** |
| S6 | **Multi-client platform** | 5 client companies of S2 / S3 size | Per client | 3 – 10 GB | 10 – 40 GB | **30 – 50 GB** |

Attachments (PDFs, scans, images) are not included in any scenario. Store them in object storage.

### What each plan size costs (database only)

| Plan size | Neon, storage only | Neon, typical (+$2 – $6 compute) | AWS RDS (sheet figures) | Flat plans that still fit (from your sheet) |
|---|---|---|---|---|
| 1 GB | $0.35 | $2.35 – $6.35 | $12.12 – $14.12 | All of them |
| 5 GB | $1.75 | $3.75 – $7.75 | $12.58 – $14.58 | All of them |
| 10 GB | $3.50 | $5.50 – $9.50 | $13.15 – $15.15 | Turso, D1 (at cap), Rent-A-Host (some plans), Hostinger, Prisma (at cap), Nile (at cap), Apps4Rent |
| 30 GB | $10.50 | $12.50 – $16.50 | $15.45 – $17.45 | Hostinger (50 GB), Apps4Rent (35 GB, tight) |
| 50 GB | $17.50 | $19.50 – $23.50 | $17.75 – $19.75 | Hostinger only, with no headroom |
| 100 GB | $35.00 | $37 – $41 | $23.50 – $25.50 | None in your sheet |

- **Crossover:** Neon's per-GB price is higher than RDS's, but RDS has a $12 – $14 fixed compute floor. Using your figures, RDS becomes the cheaper database at roughly **40 – 50 GB**. Below that, Neon is cheaper.
- RDS figures are only the sheet's instance and storage prices. Real RDS bills also include backup storage, data transfer and any high-availability option, so treat the RDS column as a lower bound.
- The 20 GB and other sizes not shown follow the same per-GB arithmetic.

---

## 2. Database & Host Pricing (Baseline: 10 GB Storage)

Sorted by minimum monthly cost, lowest first. Storage-based prices were recalculated from the per-GB rates for 10 GB.

| # | Platform / Host | Plan / Tier | Storage Cost (10 GB) | Compute / Base Fees | Minimum Pay (Very Low Usage) | Standard Est. Monthly Cost | Key Notes |
|---|---|---|---|---|---|---|---|
| 1 | **Neon** | Launch | $3.50 ($0.35/GB) | Pay-as-you-go | ~$3.50 / mo | ~$5.50 – $9.50 / mo | Serverless Postgres; compute scales to $0 when idle, so you pay only $3.50 storage for 10 GB. |
| 2 | **Turso** | Scaler | Included (up to 24 GB) | $4.99 base | $4.99 / mo | $4.99 / mo | Fixed base price for serverless SQLite at the edge. 10 GB fits with headroom. |
| 3 | **Cloudflare D1** | Workers Paid | Included (up to 10 GB) | $5.00 base | $5.00 / mo | $5.00 / mo | SQLite built into Cloudflare Workers. **10 GB is the cap, so no headroom.** |
| 4 | **Rent-A-Host** (Shared / cPanel) | Standard | Included (10 – 20 GB) | ~$5.00 base | ~$5.00 / mo | ~$5.00 – $10.00 / mo | Traditional cPanel web host. Best for PHP/WordPress, limited for custom Node.js apps. Lower tier may be exactly 10 GB. |
| 5 | **Hostinger VPS** | KVM 1 | Included (up to 50 GB NVMe) | ~$6.49 – $19.49 | $6.49 / mo | ~$6.49 – $19.49 / mo | Full Linux VPS (1 vCPU, 4 GB RAM). Hosts Next.js + self-hosted Postgres on one server. 2-year commitment. Plenty of disk headroom. |
| 6 | **Prisma Postgres** | Starter | Included (up to 10 GB) | $10.00 base | $10.00 / mo | $10.00 / mo | Flat-price managed Postgres. **10 GB is the cap, so no headroom; growth means a higher tier.** |
| 7 | **AWS RDS** | Pay-as-you-go | $1.15 ($0.115/GB) | ~$12.00 – $14.00 | ~$13.15 / mo | ~$13.15 – $15.15 / mo | Dedicated 24/7 instance (db.t4g.micro) incurs base compute cost even with zero traffic. |
| 8 | **Nile** | Pro | Included (up to 10 GB) | $15.00 base | $15.00 / mo | $15.00 / mo | B2B multi-tenant PostgreSQL. **10 GB is the cap, so no headroom.** |
| 9 | **Apps4Rent** | Virtual Dedicated Server | Included (35 GB SSD) | ~$22.46 – $24.95 base | $22.46 / mo | ~$22.46 – $24.95 / mo | Managed Windows/Linux virtual dedicated server (1 vCPU, 1 GB RAM). |
| 10 | **Supabase** | Pro | Included (up to 8 GB) | $25.00 base | $25.00 / mo + overage | ~$25.00 / mo + overage | $25 base includes 8 GB. **10 GB exceeds the included amount**, so expect a small per-GB overage (confirm current rate). Also bundles auth, file storage and realtime APIs. |
| 11 | **Convex** | Pro | Included (up to 8 GB) | $25.00 base | $25.00 / mo + overage | ~$25.00 / mo + overage | Reactive document state-sync engine. **10 GB exceeds the included amount**, so overage applies (confirm current rate). |

### Cost at a glance (minimum monthly, 10 GB)

```
Neon             $3.50   ███
Turso            $4.99   █████
Cloudflare D1    $5.00   █████
Rent-A-Host      $5.00   █████
Hostinger VPS    $6.49   ██████
Prisma Postgres $10.00   ██████████
AWS RDS         $13.15   █████████████
Nile            $15.00   ███████████████
Apps4Rent       $22.46   ██████████████████████
Supabase       ~$25+     █████████████████████████
Convex         ~$25+     █████████████████████████
```

### Headroom at 10 GB

| Platform | Included storage | Headroom at 10 GB |
|---|---|---|
| Neon, AWS RDS | Pay per GB | Unlimited (cost rises with size) |
| Hostinger VPS | 50 GB | **Large** |
| Apps4Rent | 35 GB | **Large** |
| Turso | 24 GB | **Good** |
| Rent-A-Host | 10 – 20 GB | Tight, depends on plan |
| Cloudflare D1, Prisma Postgres, Nile | 10 GB | **None**, at the cap |
| Supabase, Convex | 8 GB | **Over**, overage charges apply |

### Minimum charge by database size

Minimum charge means the bill with very low usage (storage plus any fixed base fee). For Neon that is storage only, with compute at $0 when idle; real usage adds roughly $2 – $6 / mo (see the standard estimate in the pricing table).

The 1 GB column is the smallest realistic case: a single **HR module** for 15 users over 5 years (~0.1 – 1 GB of data, plus the ERP base install), rounded up to 1 GB. The 10 GB column is the full-suite safety plan used above.

| Platform | **1 GB (HR module only)** | 5 GB | 10 GB (full ERP) | 20 GB | Maximum storage limit | Speed | Other limits | Maintainability | Backups & recovery |
|---|---|---|---|---|---|---|---|---|---|
| **Neon** | **$0.35** | $1.75 | $3.50 | $7.00 | No cap in your price data (pay per GB) | **Fast.** Autoscaling compute with connection pooling; brief cold start on the first query after idle. | Compute autoscales; idle compute scales to zero | **Very low.** Fully managed, nothing to patch. | Automated point-in-time recovery, one-click restore, Git-style DB branches |
| Turso | **$4.99** | $4.99 | $4.99 | $4.99 | 24 GB | **Very fast reads.** SQLite at the edge, close to users; heavy relational reporting is weaker. | SQLite, not Postgres | **Low.** Managed. | Managed; confirm retention |
| Cloudflare D1 | **$5.00** | $5.00 | $5.00 | over the cap | 10 GB | **Fast.** Runs on Cloudflare's network; best with Workers, weaker for heavy reports. | SQLite; tied to Cloudflare Workers | **Low.** Managed. | Point-in-time restore on paid plan; confirm retention |
| Rent-A-Host | **~$5** | ~$5 | ~$5 | ~$5 – $10 | 10 – 20 GB | **Variable.** Shared server, slows when neighbours are busy. | Shared resources; limited for custom Node.js | **Medium.** Host manages the server, you manage cPanel and the app. | cPanel backups, largely manual; confirm |
| Hostinger VPS | **$6.49** | $6.49 | $6.49 | $6.49 | 50 GB NVMe | **Good, but server-bound.** Dedicated 1 vCPU / 4 GB, single region, slows under spikes or heavy DB load. | 1 vCPU / 4 GB RAM hard ceiling; a spike or overload crashes the app until you upgrade | **High.** You own OS updates, Docker, Nginx, SSL renewals and crash restarts. | Manual: cron jobs or paid snapshots; restores need SSH |
| Prisma Postgres | **$10** | $10 | $10 | over the cap | 10 GB | **Fast.** Managed serverless Postgres; confirm regions and cold-start behaviour. | Growth needs a higher tier | **Low.** Managed. | Managed; confirm retention |
| AWS RDS | **~$12.12** | ~$12.58 | ~$13.15 | ~$14.30 | No cap in your price data (pay per GB) | **Fast and steady.** Always-on dedicated instance, no cold starts, single region; micro size limits heavy load. | Fixed instance size (db.t4g.micro) until you resize | **Medium.** Engine is managed; you configure instance, networking and upgrades. | Automated backups with point-in-time recovery; retention is configurable |
| Nile | **$15** | $15 | $15 | over the cap | 10 GB | **Good.** Managed Postgres; confirm regions and limits. | Multi-tenant B2B data model | **Low.** Managed. | Managed; confirm retention |
| Apps4Rent | **$22.46** | $22.46 | $22.46 | $22.46 | 35 GB SSD | **Limited.** Only 1 GB RAM, so it can struggle with the app and database on one box. | 1 vCPU / 1 GB RAM, the smallest compute here | **Medium.** Managed server, but you run the app stack on it. | Confirm whether backups are included or an add-on |
| Supabase | **$25** | $25 | $25 + overage | $25 + larger overage | 8 GB included, then overage | **Good.** Always-on Postgres; speed depends on the compute size you pick. | Bundles auth, storage and realtime | **Low.** Managed. | Scheduled backups on Pro; point-in-time recovery is typically a paid add-on (confirm) |
| Convex | **$25** | $25 | $25 + overage | $25 + larger overage | 8 GB included, then overage | **Fast for realtime sync.** Not a relational engine, so SQL-style reporting does not apply. | Document store, not relational | **Low.** Managed. | Managed; confirm retention |

- At 1 GB, every platform is inside its included storage, so flat-price plans give no saving over Neon and only add cost.
- Neon's floor drops to $0.35 / mo, while flat plans stay at $4.99 or more regardless of how little data you store.
- Sizes other than 10 GB are calculated from the per-GB rates in the table above; overage rates for the capped and 8 GB plans are not included.
- Storage limits, prices, and the Hostinger and Apps4Rent compute figures come from your price sheet and the hosting comparison PDF. Maintainability ratings are a judgement. Backup details marked "confirm" come from general knowledge, so check them with the provider before relying on them.
- "Maintainability" is how much routine work your team owns: **Very low / Low** means the provider runs it, **Medium** means shared responsibility, **High** means you run the server.

---

## 3. Fit for an ERP Workload

ERP data is relational (invoices, ledgers, inventory, users), so the database engine matters as much as the price.

| Platform | Engine | ERP suitability | Comment |
|---|---|---|---|
| Neon | PostgreSQL | **Strong** | Full Postgres, scales to zero when idle, cheapest option, pay per GB so 10 GB is fine. |
| Prisma Postgres | PostgreSQL | **Strong** | Flat pricing, easy to budget, but capped at 10 GB. |
| Supabase | PostgreSQL | **Strong** | Adds auth, file storage and realtime; useful if the ERP needs them. |
| AWS RDS | PostgreSQL | **Strong** | Most control and enterprise-grade, but pays for compute 24/7. |
| Nile | PostgreSQL | **Strong** | Purpose-built for multi-tenant B2B, useful if hosting many client companies. Capped at 10 GB. |
| Hostinger VPS | Self-hosted Postgres | **Good** | Cheapest all-in-one with 50 GB disk, but you own patching, backups and uptime. |
| Apps4Rent | Managed VPS | **Good** | Managed server, but small (1 GB RAM) and the most expensive host tier. |
| Turso | SQLite (libSQL) | **Limited** | Edge SQLite; not a drop-in for Postgres-based ERP code. |
| Cloudflare D1 | SQLite | **Limited** | Tied to Cloudflare Workers; SQLite limits for heavy reporting. |
| Rent-A-Host (cPanel) | MySQL / shared | **Limited** | Fine for PHP apps; poor fit for a custom Node.js/Next.js ERP. |
| Convex | Document store | **Limited** | Not relational; would require a different data model. |

---

## 4. Top 16 Full-Stack Options (Hosting + Database + Domain + Mail)

Section 2 compares databases and hosts one by one. This section combines them into complete stacks for the 10 GB baseline (scenario S3). Options 1 – 10 are the ranked shortlist and options 11 – 16 are additional combinations for specific cases. Ranking is by overall fit for 15 users over 5 years (cost, maintainability, Postgres compatibility and headroom), not by price alone.

**How totals are calculated:** every total adds a fixed ~$5.83 / mo for the domain (~$0.83) and business mailboxes (~$5.00). Mailboxes can cost $2.95 – $7.95 / mo, so adjust by up to a few dollars. "Floor" is the bill with very low usage; "Typical" is normal use. Vercel rows show Hobby first and Pro (+$20 / mo) in brackets.

| Rank | Stack | Floor / mo | Typical / mo | Maintainability | Speed | Best case |
|---|---|---|---|---|---|---|
| 1 | **Vercel + Neon + Spaceship** | ~$9.33 (Pro ~$29) | ~$11 – $15 (Pro ~$31 – $35) | **Very low.** Nothing to patch. | **Fast**, global edge frontend, autoscaling DB | Default choice: small team, no sysadmin, Postgres ERP, want previews and PITR backups |
| 2 | **Hostinger VPS (app) + Neon (database)** | ~$15.82 | ~$18 – $22 | **Medium.** You run the app server; the database is managed. | **Good**, app is server-bound | ERP needs long-running jobs, cron or WebSockets, but you want the database backed up and recoverable without SSH |
| 3 | **Hostinger VPS all-in-one + Spaceship** | ~$12.32 | ~$12 – $25 (renewal pricing can be higher) | **High.** You own OS, Docker, Nginx, SSL, backups. | **Good**, limited to 1 vCPU / 4 GB | Lowest predictable bill, a sysadmin on the team, 50 GB disk for growth |
| 4 | **Vercel + Prisma Postgres** | ~$15.83 (Pro ~$36) | ~$15.83 (Pro ~$36) | **Low.** Fully managed. | **Fast** | You want a flat, predictable bill and expect to stay under 10 GB |
| 5 | **Vercel + Supabase Pro** | ~$30.83+ (Pro ~$51+) | ~$31+ (Pro ~$51+) | **Low.** Fully managed. | **Good** | ERP also needs built-in auth, file storage and realtime, so you skip building them |
| 6 | **Vercel + AWS RDS** | ~$18.98 (Pro ~$39) | ~$19 – $21 (Pro ~$39 – $41) | **Medium.** You configure instance, networking and upgrades. | **Fast and steady**, no cold starts | Enterprise or compliance requirements, an AWS-based company, or you already run other AWS services |
| 7 | **Vercel + Nile Pro** | ~$20.83 (Pro ~$41) | ~$20.83 (Pro ~$41) | **Low.** Fully managed. | **Good** | One ERP serving many client companies (multi-tenant B2B) |
| 8 | **Apps4Rent Virtual Dedicated Server** | ~$28.29 | ~$28 – $31 | **Medium.** Managed server, you run the stack. | **Limited**, 1 GB RAM | Client wants a hosting provider with support, or the ERP is Windows-based |
| 9 | **Cloudflare Workers Paid + D1** | ~$10.83 | ~$10.83 | **Low.** Managed. | **Fast** at the edge | Only if the ERP is built for SQLite and Workers; **not** a drop-in for a Postgres ERP, and 10 GB is a hard cap |
| 10 | **Rent-A-Host shared / cPanel** | ~$10.83 | ~$11 – $16 | **Medium.** cPanel and manual backups. | **Variable**, shared server | Only for a PHP-based ERP or a low-traffic internal tool; poor fit for a custom Node.js / Next.js app |

### When to pick which

| Your situation | Pick |
|---|---|
| Small team, no sysadmin, Postgres ERP | **#1 Vercel + Neon** |
| Need background jobs, cron or WebSockets | **#2 VPS + Neon** or **#3 VPS all-in-one** |
| Cheapest predictable bill and someone to manage the server | **#3 Hostinger VPS** |
| Fixed monthly bill, small database | **#4 Vercel + Prisma** |
| Need auth, storage and realtime built in | **#5 Vercel + Supabase** |
| Enterprise, compliance or existing AWS estate | **#6 Vercel + AWS RDS** |
| Many client companies on one ERP | **#7 Vercel + Nile** |
| Client wants managed hosting support or Windows | **#8 Apps4Rent** |
| SQLite-based app, lowest possible cost | **#9 Cloudflare + D1** |
| PHP ERP or a tiny internal tool | **#10 Rent-A-Host** |

### Watch-outs

- **#1:** Neon may bill backup history as storage, and the first query after idle can be slower (cold start). Vercel Hobby is non-commercial, so plan for Pro if the ERP is a business system.
- **#2:** two bills and two dashboards, and network latency between the VPS and the database if they sit in different regions.
- **#3:** a single server is a single point of failure, and a 3 AM crash is yours. Confirm renewal pricing after the 2-year term.
- **#4, #7, #9:** 10 GB is a hard cap, so there is no headroom. Growth means a higher tier or a migration.
- **#5:** 10 GB exceeds the 8 GB included, so overage applies (confirm the rate).
- **#6:** compute is billed 24/7 even with no traffic, and the micro instance limits heavy reporting.
- **#8:** only 1 GB RAM for the app and database together.
- **#9, #10:** the data engine or hosting model may not run your ERP at all. Verify compatibility before choosing them for price.
- **Options 11 – 16 below** are ranked lower for a Postgres ERP, but each fits a specific case.

### Additional options (11 – 16)

| # | Stack | Floor / mo | Typical / mo | Maintainability | Speed | Best case |
|---|---|---|---|---|---|---|
| 11 | **Cloudflare Workers Paid + Neon** | ~$14.33 | ~$16 – $20 | **Low.** Both managed. | **Fast** at the edge | Cost-conscious, commercial-safe managed stack with real Postgres. Verify that your Next.js app runs on Workers (it needs an adapter) before committing. |
| 12 | **Hostinger VPS (app) + AWS RDS (database)** | ~$25.47 | ~$25 – $27 | **Medium.** You run the app server; RDS is managed. | **Good**, app is server-bound | You want full server control for the app but an enterprise-grade database with configurable backups |
| 13 | **Hostinger VPS (app) + Prisma Postgres** | ~$22.32 | ~$22.32 | **Medium.** You run the app server. | **Good** | Flat-priced managed database with an app server for background jobs; capped at 10 GB |
| 14 | **Vercel + Turso** | ~$10.82 (Pro ~$31) | ~$10.82 (Pro ~$31) | **Low.** Managed. | **Very fast reads** | Only if the ERP is built on SQLite; not a drop-in for Postgres code |
| 15 | **Vercel + Convex** | ~$30.83+ (Pro ~$51+) | ~$31+ (Pro ~$51+) | **Low.** Managed. | **Fast** for realtime sync | Realtime collaborative apps built on Convex's document model, not a classic relational ERP |
| 16 | **Neon + a second managed host for the app (for example Apps4Rent VDS)** | ~$31.79 | ~$34 – $38 | **Medium.** Managed server plus managed database. | **Limited**, 1 GB RAM app server | Client requires a named hosting provider with support, but you want the database managed and recoverable |

Notes on 11 – 16: totals add the same ~$5.83 / mo for domain and mailboxes. Option 11 uses your Cloudflare Workers Paid $5 base. Option 16 is Apps4Rent's ~$22.46 plus Neon's $3.50 – $9.50.

---

## 5. VPS vs. Serverless: Operations Comparison

| Category | Metric | Option A: VPS + Spaceship | Option B: Vercel + Neon (Recommended) |
|---|---|---|---|
| **Cost** | Standard est. monthly total | $9.50 – $15.00 / mo. Fixed regardless of traffic. | ~$11 – $16 / mo (Hobby) or ~$31 – $36 / mo (Pro), with a 10 GB database. Usage-based; compute scales to $0 at idle. |
| **Operations** | Server maintenance | **High, manual.** OS security updates, Docker, Nginx, SSL renewals. | **Zero, managed.** Nothing to patch. |
| | Maintainability | **High ongoing overhead.** You own OS updates, SSL failures, Nginx routing, DB backups and crash restarts. | **Zero maintenance.** CI/CD on Git push, preview URL per PR, managed SSL and patches. |
| | Backup & disaster recovery | **Manual / self-managed.** Needs cron jobs or paid snapshots; restores need SSH intervention. | **Automated PITR.** Neon keeps WAL history with continuous point-in-time recovery, one-click restore. |
| | Database branching & staging | **Complex & costly.** Needs a separate staging VPS or manual DB clones. | **Instant Git branching.** Each GitHub PR creates a copy-on-write Neon branch tied to a Vercel preview URL. |
| | Developer on-call risk | **24/7 personal liability (high).** A 3 AM crash from a memory leak or full disk falls on you. | **Zero on-call liability (low).** Infrastructure uptime is handled by Vercel/Neon. |
| **Performance & scaling** | Speed of application | **Variable, server-bound.** 1 vCPU, single region; slows under spikes or heavy DB load. | **Ultra-fast, global edge.** Frontend on Vercel's Edge Network; Neon pools connections and scales instantly. |
| | Scaling & resource ceilings | **Rigid, hard limits.** Capped at 1 vCPU / 4 GB RAM; exceeding it crashes the app until a manual upgrade. | **Elastic autoscale.** Functions and Postgres compute scale CPU/RAM on demand without downtime. |
| **Email** | Deliverability | **High spam risk.** Sending from a raw VPS IP is likely to be flagged as spam. | **High deliverability, reliable.** Dedicated mail hosts (Spacemail / Zoho) keep sender reputation clean. |
| **Business fit** | Suitable for | Internal tools and legacy apps: monoliths, long-lived background jobs, WebSocket servers, PHP/WordPress. | SaaS and modern web apps: Next.js/React, modern e-commerce, zero maintenance, Git previews. |
| | Client offboarding & handoff | **Hard to transfer.** Requires migrating Linux permissions, SSH keys, control-panel accounts and server IPs. | **Instant & clean.** Transfer the Vercel project and Neon database to the client's email in one click. |

---

## 6. Cost Breakdown (10 GB Database)

Both options are now itemised the same way, with the domain included as a monthly share.

### Option A: Hostinger KVM 1 VPS + Spaceship

| Item | Cost |
|---|---|
| Domain (.com) | ~$9.98 / yr (~$0.83 / mo) |
| VPS (web app + self-hosted Postgres, 50 GB NVMe) | $6.49 / mo (2-year commitment) |
| Postgres (10 GB) | $0 extra (on the same VPS) |
| Business mailboxes | $2.95 – $7.95 / mo |
| **Minimum monthly** | **~$10.27 / mo** |

### Option B: Vercel + Neon + Spaceship

| Item | Cost |
|---|---|
| Domain (.com) | ~$9.98 / yr (~$0.83 / mo) |
| Website hosting | $0 (Hobby) / $20 (Pro) |
| Postgres (10 GB), Neon Launch | ~$3.50 (storage only, idle) – ~$9.50 / mo |
| Business mailboxes | ~$5.00 / mo |
| **Minimum monthly** | **~$9.33 / mo** (Hobby, idle database) |
| **Realistic monthly** | ~$11 – $16 / mo (Hobby) or ~$31 – $36 / mo (Pro) |

---

## 7. Cases and Scenarios

### 7.1 Best stack by scenario size

| Scenario | Plan size | Best fit | Why |
|---|---|---|---|
| S1 Starter (HR only, 5 users) | 1 GB | **#1 Vercel + Neon** (or #3 VPS if a server is already available) | Neon costs ~$0.35 for storage; every flat plan is overkill at this size. |
| S2 Core business (15 users) | 5 GB | **#1 Vercel + Neon** | Still well inside every plan's storage; Neon storage is under $2 / mo. |
| S3 Baseline (15 users, full suite) | 10 GB | **#1 Vercel + Neon**, alternative **#2 VPS + Neon** | Managed Postgres with headroom; capped plans (Prisma, Nile, D1) sit exactly at their limit. |
| S4 Growing company (50 users) | 30 GB | **Neon or AWS RDS**; **#3 VPS** if you have a sysadmin | Capped plans no longer fit; 1 vCPU may also be too small, so plan for more compute. |
| S5 High volume (POS, 100+ users) | 50 – 100+ GB | **AWS RDS** (or a larger managed Postgres) | RDS is cheaper per GB at this scale and can be resized; a single 1 vCPU VPS is not enough. |
| S6 Multi-client platform | 30 – 50 GB | **Neon or RDS**; **Nile** only if each tenant stays small | Nile's 10 GB cap applies (confirm whether it is per plan or per database). |

### 7.2 Best stack by budget (commercial use)

Vercel Hobby is meant for non-commercial use, so for a business ERP the realistic Vercel price is the **Pro** price (+$20 / mo). Totals below include ~$5.83 / mo for domain and mailboxes.

| Monthly budget | Stacks that fit (commercial-safe) | Trade-off |
|---|---|---|
| Up to ~$12 (testing or internal, non-commercial) | #1 on Vercel Hobby (~$9 – $15), #14 Vercel Hobby + Turso (~$11) | Not for a production business system; #14 is SQLite |
| ~$12 – $22 | #3 Hostinger VPS (~$12 – $25), #11 Cloudflare Workers + Neon (~$14 – $20), #13 VPS + Prisma (~$22), #2 VPS + Neon (~$18 – $22) | You manage a server (#3, #2, #13), or you need Workers compatibility (#11) |
| ~$22 – $40 | #1 on Vercel Pro (~$31 – $35), #4 Vercel Pro + Prisma (~$36), #12 VPS + RDS (~$25 – $27), #8 Apps4Rent (~$28 – $31) | Fully managed, or dedicated support |
| $40 and above | #5 Vercel Pro + Supabase (~$51+), #6 Vercel Pro + RDS (~$39 – $41), #7 Vercel Pro + Nile (~$41) | Extra features (auth, enterprise controls, multi-tenancy) rather than extra capacity |

### 7.3 Environments: dev, staging and production

| Stack | How staging works | Extra cost |
|---|---|---|
| Vercel + Neon | A preview URL per pull request, each with a copy-on-write Neon branch | Small: a branch stores only what changes |
| Hostinger VPS | A second VPS, or a second Docker stack on the same server | +$6.49 / mo for a second VPS, or shared resources on the same 1 vCPU |
| AWS RDS | A second instance, or a restored snapshot | Roughly another instance fee (~$12+ / mo) |
| Prisma, Nile, Supabase | A second project or plan | Another base fee (confirm current pricing) |

### 7.4 Special cases

| Case | What to do |
|---|---|
| **Users far from the database region** | Vercel puts the frontend at the edge, but the database sits in one region and every dynamic ERP request hits it. Choose the database region closest to your users, and check the provider has one there. |
| **Data residency or compliance** | Confirm the provider can pin data to a required country or region, and what certifications it holds. RDS and Supabase offer the most region choice; confirm each. |
| **Reporting / BI heavy** | Reports are the first thing to outgrow a 1 vCPU VPS or a small serverless compute. Plan for a read replica or a larger instance (RDS), and run heavy reports off-hours. |
| **Background jobs, cron, WebSockets** | Favour a VPS (#2, #3, #12, #13). Serverless functions suit request-response work. |
| **Client hand-over / agency delivery** | Vercel + Neon transfers to the client's account in one click. A VPS means migrating SSH keys, permissions and IPs. |
| **Uptime and on-call** | Managed stacks (#1, #4 – #7) put infrastructure uptime on the provider. On a VPS a crash at 3 AM is your responsibility. |
| **Mailboxes and deliverability** | Use a dedicated mail host (Spacemail or Zoho) rather than sending from the server, to avoid spam-folder problems. |
| **Files and attachments** | Add object storage (S3 or Cloudflare R2). It is not in the price sheet, so budget separately. |
| **Windows-based or PHP-based ERP** | Use #8 Apps4Rent (Windows/Linux) or #10 Rent-A-Host (PHP). Neither suits a custom Node.js app. |

### 7.5 When to move to a different stack

| If this happens | Move to |
|---|---|
| Database passes ~40 – 50 GB | AWS RDS, which becomes cheaper per month at that size |
| App outgrows 1 vCPU / 4 GB on the VPS | Split the database off (Neon or RDS) first, then upgrade the VPS tier |
| Capped plan (Prisma, Nile, D1) hits 10 GB | A per-GB plan such as Neon, or a higher tier of the same provider |
| You need built-in auth, storage and realtime | Supabase Pro |
| Reports slow down the ERP for everyone | A read replica or a larger database instance, and offload reports |
| Client demands a specific hosting provider | Apps4Rent or the provider they name, keeping the database on a managed service |

---

## 8. Recommendation

**Primary: Vercel + Neon + Spaceship (Option B)**

- Lowest realistic floor: Neon costs about $3.50 / mo at idle for 10 GB.
- Full PostgreSQL, the best match for relational ERP data.
- Pay-per-GB storage means the database can grow past 10 GB without a plan change.
- No servers to patch, no 3 AM on-call, automated backups with point-in-time recovery.
- Git-based preview environments with a matching database branch per PR.
- Clean hand-over to a client account when the project is delivered.

**Alternatives**

| If you need... | Choose |
|---|---|
| One cheap box with full control, and someone to manage it | **Hostinger KVM 1 VPS** ($6.49+, 50 GB disk) |
| Predictable flat monthly bill | **Prisma Postgres** ($10), but at its 10 GB cap |
| Auth, file storage and realtime bundled with the DB | **Supabase Pro** (~$25 + overage at 10 GB) |
| Multi-tenant B2B (one ERP, many client companies) | **Nile Pro** ($15), but at its 10 GB cap |
| Enterprise-grade control and compliance | **AWS RDS** (~$13.15+) |

**Avoid for this workload:** Turso, Cloudflare D1, Convex (non-Postgres data models) and Rent-A-Host shared cPanel (poor fit for Node.js).

---

## 9. Implementation Checklist and Risks

### Setup checklist (recommended stack: Vercel + Neon + Spaceship)

1. Register the domain at Spaceship and set up business mailboxes (Spacemail or Zoho).
2. Create the Neon project in the region closest to your users. Note the connection string (use the pooled one for the app).
3. Create the Vercel project from the Git repository. Choose the Pro plan if the ERP is a business system.
4. Add the database connection string and other secrets as Vercel environment variables. Never commit them.
5. Run the schema migrations against Neon, then load any starting data.
6. Point the domain's DNS at Vercel and confirm SSL is issued.
7. Turn on Git-based previews so every pull request gets its own URL and Neon branch.
8. Set up object storage for attachments and configure the app to use it.
9. Test a restore: use Neon point-in-time recovery to recover to an earlier moment on a branch, and confirm the data.
10. Add uptime monitoring and billing alerts, and set a calendar reminder to re-check database size after year 1.

### Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Database grows faster than estimated | Higher bill, or a capped plan fills | Choose a per-GB plan (Neon or RDS); review size at 6 and 12 months |
| Backup history counted as storage | Bill above the live data size | Confirm how the provider bills history; set a sensible retention window |
| Cold start after idle (scale-to-zero) | First request is slower | Accept for daytime use, or keep compute warm during working hours |
| Single VPS fails | ERP down until you fix it | Off-server backups, a tested restore, and a monitoring alert |
| Vercel Hobby used for a business ERP | Terms violation | Use Pro for commercial use |
| Overage on plans with included storage | Surprise bill | Check overage rates for Supabase and Convex before choosing them |
| Provider lock-in | Costly migration later | Keep the schema in standard Postgres and export regularly |
| Attachments stored in the database | Database size balloons | Store files in object storage, keep only references in Postgres |

---

## Notes

- Prices are estimates as of Sep 2026 and vary by promotion, region and usage tier.
- Scenario sizes (S1 – S6) are rule-of-thumb estimates, not measurements. Replace them with real numbers once the ERP has run for a few months.
- Options 11 – 16 and the scenario-based prices are my own combinations calculated from your price sheet; they are not provider quotes.
- The baseline database is planned at 10 GB for 15 users over 5 years. The expected size is ~3 – 8 GB, so 10 GB leaves a safety margin. Re-check actual size after year 1.
- File attachments are not counted in the 10 GB. Store them in object storage.
- Neon and other managed Postgres providers may count backup / point-in-time history toward storage. Confirm how this is billed before relying on the $3.50 floor.
- Prisma Postgres, Nile and Cloudflare D1 include exactly 10 GB, and Supabase and Convex include 8 GB, so overage rates for those should be confirmed with the provider.
- Hostinger VPS pricing assumes a 2-year commitment.
- Vercel Hobby is intended for non-commercial use; a commercial ERP deployment should plan for Pro ($20 / mo) or higher.
- Prepared for internal decision-making.
