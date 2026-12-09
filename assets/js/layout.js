/* ==========================================================================
   NESADIV — MASTER HEADER, 3-COLUMN MEGA MENU, ZERO-RELOAD ROUTER & PWA
   ========================================================================== */

(function () {
  'use strict';

  const headerHTML = `
    <style id="nd-header-scale-override">
      /* Scoped -1px Institutional Font Scale Reduction Across Header, Ribbon & Mega-Menu */
      .nd-top-ribbon,
      .nd-ribbon-left,
      .nd-ribbon-right,
      .nd-ribbon-stat,
      .nd-ticker-node,
      .nd-competence-pill { font-size: 10px !important; }
      .nd-live-indicator,
      .nd-ticker-badge-up,
      .nd-ticker-badge-alert { font-size: 9px !important; }

      .nd-logo-text { font-size: 16px !important; }
      .nd-lateral-tag { font-size: 10px !important; }
      .nd-nav-item { font-size: 12px !important; }
      .nd-nav-chip { font-size: 8.5px !important; }
      .nd-install-btn,
      .nd-vault-link,
      .nd-pswr-cta,
      .nd-menu-trigger-btn { font-size: 11px !important; }

      .nd-search-input { font-size: 12px !important; }
      .nd-utility-QuickLinks a { font-size: 11px !important; }
      .nd-pillar-heading { font-size: 9px !important; }
      .nd-pillar-index { font-size: 9px !important; }
      .nd-pillar-name { font-size: 13px !important; }
      .nd-pillar-caption { font-size: 10px !important; }

      .nd-competence-eyebrow { font-size: 8.5px !important; }
      .nd-competence-box h5 { font-size: 12px !important; }
      .nd-competence-box p { font-size: 10.5px !important; }
      .nd-competence-cta { font-size: 10.5px !important; }

      .nd-pane-kicker { font-size: 9.5px !important; }
      .nd-pane-title { font-size: 17px !important; }
      .nd-pane-action { font-size: 11px !important; }

      .nd-card-title { font-size: 12.5px !important; }
      .nd-card-pill { font-size: 8.5px !important; }
      .nd-card-desc { font-size: 11px !important; }
      .nd-card-foot { font-size: 9px !important; }

      .nd-roles-bar-head { font-size: 10px !important; }
      .nd-role-tag { font-size: 10.5px !important; }

      .nd-right-heading { font-size: 9.5px !important; }
      .nd-spotlight-badge { font-size: 8.5px !important; }
      .nd-spotlight-card h4 { font-size: 12.5px !important; }
      .nd-spotlight-card p { font-size: 11px !important; }
      .nd-tier-row { font-size: 10.5px !important; }
      .nd-spotlight-link { font-size: 10.5px !important; }
      .nd-social-btn { font-size: 11px !important; }

      .nd-fullmenu-footer-inner,
      .nd-footer-quicklinks a { font-size: 10px !important; }
    </style>

    <div id="nd-route-progress" class="no-print"></div>
    <a href="#nd-main-content" class="nd-skip-nav">Skip to main content</a>

    <!-- 1. TOP MARKET PULSE RIBBON -->
    <div class="nd-top-ribbon no-print" role="region" aria-label="Live Compensation Intelligence Benchmarks">
      <div class="nd-ribbon-left">
        <span class="nd-live-indicator">
          <span class="nd-live-dot"></span>
          COMPENSATION DESK LIVE
        </span>
        <span class="nd-ribbon-stat">External Compensation Arm for <strong>Small Businesses, MSMEs &amp; Startups</strong></span>
      </div>

      <div class="nd-ticker-window" aria-hidden="true">
        <div class="nd-ticker-rail">
          <!-- Set 1 -->
          <div class="nd-ticker-node">
            <strong>Back-End Worthiness Desk:</strong>
            <span class="nd-ticker-median">Managed Interview Salary Negotiation Rounds</span>
            <span class="nd-ticker-badge-up">ACTIVE FOR MSMES &amp; STARTUPS</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Salary Worthiness Score:</strong>
            <span class="nd-ticker-median">Persistent Candidate Score &amp; Credential Ledger</span>
            <span class="nd-ticker-badge-up">LIVE CALIBRATION</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Bengaluru &bull; Backend Engineer (4 Yrs):</strong>
            <span class="nd-ticker-median">₹24.8L Verified Median</span>
            <span class="nd-ticker-badge-up">+8.4% QoQ</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Hyderabad &bull; Data &amp; AI Engineer:</strong>
            <span class="nd-ticker-median">₹21.5L Verified Median</span>
            <span class="nd-ticker-badge-up">+11.2% QoQ</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Offer Letter Audit:</strong>
            <span class="nd-ticker-badge-alert">18.6% Avg. Phantom CTC Hidden in PF &amp; Gratuity</span>
          </div>
          <!-- Set 2 (Seamless Loop) -->
          <div class="nd-ticker-node">
            <strong>Back-End Worthiness Desk:</strong>
            <span class="nd-ticker-median">Managed Interview Salary Negotiation Rounds</span>
            <span class="nd-ticker-badge-up">ACTIVE FOR MSMES &amp; STARTUPS</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Salary Worthiness Score:</strong>
            <span class="nd-ticker-median">Persistent Candidate Score &amp; Credential Ledger</span>
            <span class="nd-ticker-badge-up">LIVE CALIBRATION</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Bengaluru &bull; Backend Engineer (4 Yrs):</strong>
            <span class="nd-ticker-median">₹24.8L Verified Median</span>
            <span class="nd-ticker-badge-up">+8.4% QoQ</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Hyderabad &bull; Data &amp; AI Engineer:</strong>
            <span class="nd-ticker-median">₹21.5L Verified Median</span>
            <span class="nd-ticker-badge-up">+11.2% QoQ</span>
          </div>
          <div class="nd-ticker-node">
            <strong>Offer Letter Audit:</strong>
            <span class="nd-ticker-badge-alert">18.6% Avg. Phantom CTC Hidden in PF &amp; Gratuity</span>
          </div>
        </div>
      </div>

      <div class="nd-ribbon-right">
        <a href="https://www.competence.co.in" target="_blank" rel="noopener" class="nd-competence-pill" title="0 to 6 Months Experience? Visit Competence.co.in">
          <span>Fresher (&lt;6 Mos)?</span>
          <strong>Competence.co.in &nearr;</strong>
        </a>
      </div>
    </div>

    <!-- 2. PRIMARY NAVIGATION BAR -->
    <header class="nd-master-header no-print" id="ndMasterHeader">
      <div class="nd-header-container">

        <!-- Left: Brand Logo & Institutional Tag -->
        <div class="nd-brand-wrap">
          <a href="/" class="nd-logo-anchor" aria-label="NesaDiv Home">
            <img src="/logo.png" alt="NesaDiv Logo" width="26" height="26" onerror="this.style.display='none'">
            <span class="nd-logo-text">NESA<span>DIV</span></span>
          </a>
          <span class="nd-v-divider"></span>
          <span class="nd-lateral-tag" title="Compensation Management & Salary Intelligence Company">Compensation &amp; Salary Intelligence</span>
        </div>

        <!-- Center: Direct Pillar Triggers -->
        <nav class="nd-primary-nav" aria-label="Primary Navigation">
          <button type="button" class="nd-nav-item" data-trigger-pillar="pane-products">
            <span>Products</span>
            <svg class="nd-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button type="button" class="nd-nav-item" data-trigger-pillar="pane-solutions">
            <span>Solutions</span>
            <svg class="nd-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button type="button" class="nd-nav-item" data-trigger-pillar="pane-employers">
            <span>For Businesses</span>
            <span class="nd-nav-chip emerald">MSME &amp; STARTUPS</span>
          </button>
          <button type="button" class="nd-nav-item" data-trigger-pillar="pane-professionals">
            <span>For Candidates</span>
            <span class="nd-nav-chip blue">WORTHINESS SCORE</span>
          </button>
          <button type="button" class="nd-nav-item" data-trigger-pillar="pane-company">
            <span>Company</span>
            <svg class="nd-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </nav>

        <!-- Right: PWA Install, Employer Dashboard, Candidate Dashboard, Full Menu -->
        <div class="nd-header-actions">
          <button type="button" id="ndPwaInstallBtn" class="nd-install-btn" title="Install NesaDiv App">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Install App</span>
          </button>

          <a href="/employer-app/login.html" class="nd-vault-link" data-no-pjax="true">Employer Portal</a>

          <a href="/dashboard/login.html" class="nd-pswr-cta" data-no-pjax="true">
            <span class="nd-cta-full">Candidate Portal</span>
            <span class="nd-cta-short">Sign In</span>
          </a>

          <button type="button" class="nd-menu-trigger-btn" id="ndFullMenuToggle" aria-expanded="false" aria-controls="ndFullMenuOverlay" aria-label="Toggle Full Navigation Menu">
            <span class="nd-hamburger-box" aria-hidden="true">
              <span class="nd-hamburger-bar"></span>
              <span class="nd-hamburger-bar"></span>
              <span class="nd-hamburger-bar"></span>
            </span>
            <span id="ndMenuBtnText">Menu</span>
          </button>
        </div>

      </div>
    </header>

    <!-- 3. FULL-PAGE 3-COLUMN INTERACTIVE MEGA MENU OVERLAY -->
    <div class="nd-fullmenu-overlay no-print" id="ndFullMenuOverlay" role="dialog" aria-modal="true" aria-label="NesaDiv Institutional Directory">

      <!-- Top Search & Quick Links -->
      <div class="nd-fullmenu-utilitybar">
        <div class="nd-utilitybar-inner">
          <div class="nd-search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" id="ndMenuFilterInput" class="nd-search-input" placeholder="Search Salary Worthiness Score, Back-End Negotiation Officer, Offer Audit, Appraisal Reports..." autocomplete="off">
          </div>
          <div class="nd-utility-QuickLinks">
            <a href="/employer-app/login.html" data-no-pjax="true">Employer Dashboard &rarr;</a>
            <a href="/dashboard/login.html" data-no-pjax="true">Candidate Dashboard &rarr;</a>
            <a href="/ctc-decompiler.html">Offer Letter Audit &rarr;</a>
          </div>
        </div>
      </div>

      <!-- 3-Column Master Directory Workspace -->
      <div class="nd-fullmenu-workspace">

        <!-- COLUMN 1: 5 CORE PILLARS -->
        <div class="nd-col-pillars" role="tablist" aria-orientation="vertical">
          <div>
            <div class="nd-pillar-heading">Institutional Directory</div>
            <div class="nd-pillar-stack">
              <button type="button" class="nd-pillar-tab is-active" role="tab" aria-selected="true" data-target="pane-products" data-accent="blue">
                <div class="nd-pillar-tab-inner">
                  <span class="nd-pillar-index">01</span>
                  <div class="nd-pillar-label-group">
                    <span class="nd-pillar-name">Products</span>
                    <span class="nd-pillar-caption">Worthiness Score, Negotiation Desk &amp; Audits</span>
                  </div>
                </div>
                <svg class="nd-pillar-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
              </button>

              <button type="button" class="nd-pillar-tab" role="tab" aria-selected="false" data-target="pane-solutions" data-accent="indigo">
                <div class="nd-pillar-tab-inner">
                  <span class="nd-pillar-index">02</span>
                  <div class="nd-pillar-label-group">
                    <span class="nd-pillar-name">Solutions</span>
                    <span class="nd-pillar-caption">MSME Compensation, Counter-Offers &amp; Appraisals</span>
                  </div>
                </div>
                <svg class="nd-pillar-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
              </button>

              <button type="button" class="nd-pillar-tab" role="tab" aria-selected="false" data-target="pane-employers" data-accent="amber">
                <div class="nd-pillar-tab-inner">
                  <span class="nd-pillar-index">03</span>
                  <div class="nd-pillar-label-group">
                    <span class="nd-pillar-name">For Businesses</span>
                    <span class="nd-pillar-caption">Small Businesses, MSMEs &amp; Startups</span>
                  </div>
                </div>
                <svg class="nd-pillar-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
              </button>

              <button type="button" class="nd-pillar-tab" role="tab" aria-selected="false" data-target="pane-professionals" data-accent="emerald">
                <div class="nd-pillar-tab-inner">
                  <span class="nd-pillar-index">04</span>
                  <div class="nd-pillar-label-group">
                    <span class="nd-pillar-name">For Candidates</span>
                    <span class="nd-pillar-caption">Salary Worthiness Score &amp; Career Reports</span>
                  </div>
                </div>
                <svg class="nd-pillar-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
              </button>

              <button type="button" class="nd-pillar-tab" role="tab" aria-selected="false" data-target="pane-company" data-accent="rose">
                <div class="nd-pillar-tab-inner">
                  <span class="nd-pillar-index">05</span>
                  <div class="nd-pillar-label-group">
                    <span class="nd-pillar-name">Company</span>
                    <span class="nd-pillar-caption">About, Methodology, Governance &amp; Legal</span>
                  </div>
                </div>
                <svg class="nd-pillar-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>

          <div class="nd-competence-box">
            <span class="nd-competence-eyebrow">Sister Division &bull; 0–6 Months Exp</span>
            <h5>Competence.co.in</h5>
            <p>Freshers with under 6 months of work experience benchmark salary worthiness through skill competence on our dedicated sister platform.</p>
            <a href="https://www.competence.co.in" target="_blank" rel="noopener" class="nd-competence-cta">
              <span>Visit Competence.co.in</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
            </a>
          </div>
        </div>

        <!-- COLUMN 2: DYNAMIC CENTER WORKSPACE -->
        <div class="nd-col-center">

          <!-- PANE 01: PRODUCTS -->
          <div class="nd-center-pane is-active" id="pane-products" role="tabpanel">
            <div class="nd-pane-header">
              <div>
                <span class="nd-pane-kicker">01 // Institutional Platform Suite</span>
                <h2 class="nd-pane-title">Compensation Management &amp; Salary Intelligence Products</h2>
              </div>
              <a href="/employers.html" class="nd-pane-action">Explore Business Suite &rarr;</a>
            </div>

            <div class="nd-cards-grid">
              <a href="/employers.html#negotiation-desk" class="nd-nav-card" data-keywords="back end worthiness officer negotiation round employer intelligence">
                <div class="nd-card-icon blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 8h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2v4l-4-4H9a2 2 0 0 1-1.41-.59L11 14h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2v4l.59-.59"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Back-End Worthiness Officer Desk</span>
                    <span class="nd-card-pill blue">NEGOTIATION ROUND</span>
                  </div>
                  <p class="nd-card-desc">Assign a NesaDiv Worthiness Officer to conduct the candidate negotiation round so your business never underpays or overpays.</p>
                  <div class="nd-card-foot">SYNC: <span>ALL DATA LOGGED TO EMPLOYER DASHBOARD</span></div>
                </div>
              </a>

              <a href="/dashboard/login.html" data-no-pjax="true" class="nd-nav-card" data-keywords="salary worthiness score cibil candidate profile score growth">
                <div class="nd-card-icon emerald">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Salary Worthiness Score</span>
                    <span class="nd-card-pill emerald">DYNAMIC SCORE</span>
                  </div>
                  <p class="nd-card-desc">A persistent credit-style worthiness score tied to your candidate profile—build and increase it with NesaDiv to command stronger offers.</p>
                  <div class="nd-card-foot">PORTAL: <span>CANDIDATE DASHBOARD</span></div>
                </div>
              </a>

              <a href="/employers.html#comp-bands" class="nd-nav-card" data-keywords="employer compensation management dashboard bands payroll msme startup">
                <div class="nd-card-icon amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Employer Compensation Suite</span>
                    <span class="nd-card-pill amber">MSME &amp; STARTUPS</span>
                  </div>
                  <p class="nd-card-desc">Complete external compensation department for businesses without an internal comp or payroll team—bands, equity, and offer governance.</p>
                  <div class="nd-card-foot">PORTAL: <span>EMPLOYER DASHBOARD</span></div>
                </div>
              </a>

              <a href="/salary-dossier.html" class="nd-nav-card" data-keywords="worthiness certificates counter offer reports pswr">
                <div class="nd-card-icon indigo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Worthiness Certificates &amp; Reports</span>
                    <span class="nd-card-pill indigo">COUNTER-OFFER</span>
                  </div>
                  <p class="nd-card-desc">Institutional certificates and forensic reports attesting your real market worthiness to use as credible leverage for counter-offers.</p>
                  <div class="nd-card-foot">ISSUANCE: <span>VERIFIED CREDENTIAL ID</span></div>
                </div>
              </a>

              <a href="/ctc-decompiler.html" class="nd-nav-card" data-keywords="offer letter evaluation ctc decompiler worth it or not">
                <div class="nd-card-icon blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Offer Letter Worthiness Audit</span>
                    <span class="nd-card-pill blue">OFFER EVALUATION</span>
                  </div>
                  <p class="nd-card-desc">Evaluate any job offer you receive—strip out Phantom CTC deductions and see whether the compensation actually matches your worth.</p>
                  <div class="nd-card-foot">CLARITY: <span>TRUE NET MONTHLY IN-HAND</span></div>
                </div>
              </a>

              <a href="/dashboard/login.html" data-no-pjax="true" class="nd-nav-card" data-keywords="appraisal worthiness report current job salary increment">
                <div class="nd-card-icon rose">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Appraisal &amp; Increment Reports</span>
                    <span class="nd-card-pill rose">CURRENT JOB RAISE</span>
                  </div>
                  <p class="nd-card-desc">Institutional appraisal support reports quantifying your internal pay gap to justify a salary increment or promotion in your current role.</p>
                  <div class="nd-card-foot">ACCESS: <span>CANDIDATE DASHBOARD</span></div>
                </div>
              </a>
            </div>
          </div>

          <!-- PANE 02: SOLUTIONS -->
          <div class="nd-center-pane" id="pane-solutions" role="tabpanel">
            <div class="nd-pane-header">
              <div>
                <span class="nd-pane-kicker">02 // For Growing Businesses &amp; Career Milestones</span>
                <h2 class="nd-pane-title">End-to-End Compensation &amp; Negotiation Solutions</h2>
              </div>
              <a href="/case-studies.html" class="nd-pane-action">Explore Case Studies &rarr;</a>
            </div>

            <div class="nd-cards-grid">
              <a href="/employers.html" class="nd-nav-card" data-keywords="external compensation department small business msme startup">
                <div class="nd-card-icon amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Outsourced Compensation Governance</span>
                    <span class="nd-card-pill amber">FOR MSMES &amp; STARTUPS</span>
                  </div>
                  <p class="nd-card-desc">Designed for companies without an internal compensation or payroll team—maintain bands, offers, and increments from one dashboard.</p>
                  <div class="nd-card-foot">CONTROL: <span>UNIFIED EMPLOYER WORKSPACE</span></div>
                </div>
              </a>

              <a href="/employers.html#negotiation-desk" class="nd-nav-card" data-keywords="prevent overpaying underpaying worthiness officer">
                <div class="nd-card-icon blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Zero-Guesswork Hiring &amp; Negotiation</span>
                    <span class="nd-card-pill blue">WORTHINESS OFFICER</span>
                  </div>
                  <p class="nd-card-desc">Inspect a candidate's real worthiness before making an offer, or let our Back-End Worthiness Officer lead and close the negotiation round.</p>
                  <div class="nd-card-foot">PROTECTION: <span>NO UNDERPAYING OR OVERPAYING</span></div>
                </div>
              </a>

              <a href="/salary-dossier.html" class="nd-nav-card" data-keywords="counter offer defense job switch worthiness certificate">
                <div class="nd-card-icon emerald">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Counter-Offer &amp; Job Switch Leverage</span>
                    <span class="nd-card-pill emerald">FOR CANDIDATES</span>
                  </div>
                  <p class="nd-card-desc">Present an institutional NesaDiv Worthiness Certificate and Score during offer negotiations to command fair market compensation.</p>
                  <div class="nd-card-foot">CREDENTIAL: <span>ATTESTED WORTHINESS REPORT</span></div>
                </div>
              </a>

              <a href="/dashboard/login.html" data-no-pjax="true" class="nd-nav-card" data-keywords="annual appraisal salary increment support current employer">
                <div class="nd-card-icon indigo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Annual Appraisal &amp; Raise Support</span>
                    <span class="nd-card-pill indigo">INTERNAL INCREMENTS</span>
                  </div>
                  <p class="nd-card-desc">Use NesaDiv's appraisal intelligence reports and score progression to substantiate your salary revision in your current company.</p>
                  <div class="nd-card-foot">OUTCOME: <span>DATA-BACKED INCREMENTS</span></div>
                </div>
              </a>
            </div>
          </div>

          <!-- PANE 03: FOR BUSINESSES -->
          <div class="nd-center-pane" id="pane-employers" role="tabpanel">
            <div class="nd-pane-header">
              <div>
                <span class="nd-pane-kicker">03 // Small Businesses, MSMEs &amp; Startups</span>
                <h2 class="nd-pane-title">Your External Compensation Management &amp; Salary Intelligence Arm</h2>
              </div>
              <a href="/employer-app/login.html" data-no-pjax="true" class="nd-pane-action">Open Employer Dashboard &rarr;</a>
            </div>

            <div class="nd-cards-grid">
              <a href="/employers.html#negotiation-desk" class="nd-nav-card" data-keywords="back end worthiness officer negotiation round">
                <div class="nd-card-icon blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 8h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2v4l-4-4H9a2 2 0 0 1-1.41-.59L11 14h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2v4l.59-.59"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Back-End Worthiness Officer Rounds</span>
                    <span class="nd-card-pill blue">MANAGED NEGOTIATION</span>
                  </div>
                  <p class="nd-card-desc">Hand off final salary negotiations to a NesaDiv Worthiness Officer. All negotiated outcomes sync directly onto your Employer Dashboard.</p>
                  <div class="nd-card-foot">BENEFIT: <span>NO UNDERPAYING OR OVERPAYING</span></div>
                </div>
              </a>

              <a href="/employers.html#salary-intelligence" class="nd-nav-card" data-keywords="candidate worthiness intelligence pre offer check">
                <div class="nd-card-icon emerald">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Candidate Worthiness Intelligence</span>
                    <span class="nd-card-pill emerald">PRE-OFFER INSIGHT</span>
                  </div>
                  <p class="nd-card-desc">Evaluate a candidate's real market worthiness and calibrated band before extending an offer letter.</p>
                  <div class="nd-card-foot">PRECISION: <span>LIVE MARKET BENCHMARKS</span></div>
                </div>
              </a>

              <a href="/employers.html#comp-bands" class="nd-nav-card" data-keywords="compensation maintenance bands honest ctc">
                <div class="nd-card-icon amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Role Bands &amp; Honest CTC Governance</span>
                    <span class="nd-card-pill amber">PAYROLL &amp; BANDS</span>
                  </div>
                  <p class="nd-card-desc">Maintain structured pay grades, transparent statutory CTC annexures, and annual appraisal cycles effortlessly.</p>
                  <div class="nd-card-foot">BUILT FOR: <span>TEAMS WITHOUT INTERNAL COMP STAFF</span></div>
                </div>
              </a>

              <a href="/employer-app/login.html" data-no-pjax="true" class="nd-nav-card" data-keywords="employer dashboard login">
                <div class="nd-card-icon indigo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Employer Dashboard Sign-In</span>
                    <span class="nd-card-pill indigo">CLIENT PORTAL</span>
                  </div>
                  <p class="nd-card-desc">Access your centralized compensation records, candidate worthiness evaluations, and negotiation officer logs.</p>
                  <div class="nd-card-foot">ACCESS: <span>ROLE-BASED PERMISSIONS</span></div>
                </div>
              </a>
            </div>
          </div>

          <!-- PANE 04: FOR CANDIDATES -->
          <div class="nd-center-pane" id="pane-professionals" role="tabpanel">
            <div class="nd-pane-header">
              <div>
                <span class="nd-pane-kicker">04 // Individual Salary Intelligence &amp; Worthiness Score</span>
                <h2 class="nd-pane-title">Build Your Salary Worthiness Score &amp; Defend Your Value</h2>
              </div>
              <a href="/dashboard/login.html" data-no-pjax="true" class="nd-pane-action">Open Candidate Dashboard &rarr;</a>
            </div>

            <div class="nd-cards-grid">
              <a href="/dashboard/login.html" data-no-pjax="true" class="nd-nav-card" data-keywords="salary worthiness score cibil build increase score">
                <div class="nd-card-icon emerald">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Personal Salary Worthiness Score</span>
                    <span class="nd-card-pill emerald">GROW YOUR SCORE</span>
                  </div>
                  <p class="nd-card-desc">A dynamic score tied to your profile—like a CIBIL score for compensation. NesaDiv guides you on increasing it to unlock better offers.</p>
                  <div class="nd-card-foot">LEVERAGE: <span>VERIFIED NEGOTIATION POWER</span></div>
                </div>
              </a>

              <a href="/ctc-decompiler.html" class="nd-nav-card" data-keywords="is my offer worth it offer letter audit">
                <div class="nd-card-icon blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Offer Letter Evaluation</span>
                    <span class="nd-card-pill blue">IS IT WORTH IT?</span>
                  </div>
                  <p class="nd-card-desc">Audit any incoming offer letter to uncover hidden deductions, true monthly take-home, and how it compares to your real worth.</p>
                  <div class="nd-card-foot">INSIGHT: <span>FORENSIC CTC BREAKDOWN</span></div>
                </div>
              </a>

              <a href="/salary-dossier.html" class="nd-nav-card" data-keywords="counter offer certificates reports">
                <div class="nd-card-icon indigo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Counter-Offer Certificates &amp; Reports</span>
                    <span class="nd-card-pill indigo">ATTESTED WORTH</span>
                  </div>
                  <p class="nd-card-desc">Formal NesaDiv certificates and dossiers attesting your market percentile to present during counter-offer negotiations.</p>
                  <div class="nd-card-foot">CREDENTIAL: <span>VERIFIABLE CERTIFICATE ID</span></div>
                </div>
              </a>

              <a href="/dashboard/login.html" data-no-pjax="true" class="nd-nav-card" data-keywords="appraisal support current job salary increase">
                <div class="nd-card-icon rose">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Appraisal &amp; Increment Support</span>
                    <span class="nd-card-pill rose">CURRENT ROLE RAISE</span>
                  </div>
                  <p class="nd-card-desc">Institutional appraisal dossiers documenting your market gap to support a salary increment or promotion in your current job.</p>
                  <div class="nd-card-foot">ZERO-BGV: <span>STRICT CONFIDENTIALITY</span></div>
                </div>
              </a>
            </div>
          </div>

          <!-- PANE 05: COMPANY -->
          <div class="nd-center-pane" id="pane-company" role="tabpanel">
            <div class="nd-pane-header">
              <div>
                <span class="nd-pane-kicker">05 // Institutional Architecture &amp; Governance</span>
                <h2 class="nd-pane-title">About NesaDiv, Methodology &amp; Multi-Tier Governance</h2>
              </div>
              <a href="/about.html" class="nd-pane-action">About NesaDiv &rarr;</a>
            </div>

            <div class="nd-cards-grid">
              <a href="/about.html" class="nd-nav-card" data-keywords="about nesadiv compensation management company">
                <div class="nd-card-icon blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">About NesaDiv</span>
                    <span class="nd-card-pill blue">INSTITUTION</span>
                  </div>
                  <p class="nd-card-desc">India's dedicated Compensation Management and Salary Intelligence firm for Small Businesses, MSMEs, Startups, and professionals.</p>
                  <div class="nd-card-foot">HQ: <span>BENGALURU, KARNATAKA</span></div>
                </div>
              </a>

              <a href="/methodology.html" class="nd-nav-card" data-keywords="methodology worthiness score calculation governance">
                <div class="nd-card-icon indigo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Worthiness &amp; Tax Methodology</span>
                    <span class="nd-card-pill indigo">AUDIT-GRADE</span>
                  </div>
                  <p class="nd-card-desc">How Salary Worthiness Scores, metro percentile bands, and FY 2026–27 statutory models are calibrated and audited.</p>
                  <div class="nd-card-foot">GOVERNANCE: <span>ROLE-BASED ACCESS &amp; OVERSIGHT</span></div>
                </div>
              </a>

              <a href="/case-studies.html" class="nd-nav-card" data-keywords="case studies negotiation outcomes">
                <div class="nd-card-icon emerald">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Verified Case Studies</span>
                    <span class="nd-card-pill emerald">FIELD OUTCOMES</span>
                  </div>
                  <p class="nd-card-desc">How MSMEs, startups, and experienced professionals use NesaDiv's Worthiness Officers and Score System.</p>
                  <div class="nd-card-foot">RESULTS: <span>DOCUMENTED BENCHMARKS</span></div>
                </div>
              </a>

              <a href="/contact.html" class="nd-nav-card" data-keywords="contact worthiness desk">
                <div class="nd-card-icon amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Compensation Desk &amp; Contact</span>
                    <span class="nd-card-pill amber">DIRECT DESK</span>
                  </div>
                  <p class="nd-card-desc">Connect with our Bengaluru desk to onboard your company or inquire about Worthiness Officer services.</p>
                  <div class="nd-card-foot">DESK: <span>BENGALURU OPERATIONS</span></div>
                </div>
              </a>

              <a href="/privacy.html" class="nd-nav-card" data-keywords="privacy terms zero bgv policy">
                <div class="nd-card-icon rose">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div class="nd-card-content">
                  <div class="nd-card-title-row">
                    <span class="nd-card-title">Privacy, Governance &amp; Terms</span>
                    <span class="nd-card-pill rose">ZERO-BGV POLICY</span>
                  </div>
                  <p class="nd-card-desc">Strict isolation between Employer Dashboards, Candidate Dashboards, and Back-End Worthiness Officer consoles.</p>
                  <div class="nd-card-foot">COMPLIANCE: <span>DPDP-ALIGNED ISOLATION</span></div>
                </div>
              </a>
            </div>
          </div>

        </div>

        <!-- COLUMN 3: RIGHT CONTEXTUAL SIDEBAR -->
        <div class="nd-col-right">

          <div class="nd-right-pane is-active" id="ctx-pane-products">
            <div class="nd-right-heading">
              <span>Multi-Tier Ecosystem</span>
              <span>3 Portals</span>
            </div>
            <div class="nd-spotlight-card">
              <span class="nd-spotlight-badge blue">Unified Architecture</span>
              <h4>Candidate, Employer &amp; Worthiness Officer Consoles</h4>
              <p>Built with strict role-based isolation across candidate score tracking, employer compensation governance, and back-end negotiation desks.</p>
              <div class="nd-tier-compare">
                <div class="nd-tier-row">
                  <span>01. Candidate Dashboard</span>
                  <strong>Worthiness Score</strong>
                </div>
                <div class="nd-tier-row">
                  <span>02. Employer Dashboard</span>
                  <strong>Comp &amp; Intel</strong>
                </div>
                <div class="nd-tier-row">
                  <span>03. Back-End Desk</span>
                  <strong>Worthiness Officers</strong>
                </div>
              </div>
            </div>
            <a href="/employers.html#negotiation-desk" class="nd-spotlight-card">
              <span class="nd-spotlight-badge emerald">For Businesses</span>
              <h4>Never Underpay or Overpay a Hire</h4>
              <p>Assign a NesaDiv Back-End Worthiness Officer to conduct the negotiation round and sync all figures onto your dashboard.</p>
              <span class="nd-spotlight-link">Explore Business Suite &rarr;</span>
            </a>
          </div>

          <div class="nd-right-pane" id="ctx-pane-solutions">
            <div class="nd-right-heading">
              <span>Institutional Impact</span>
              <span>Two-Sided Clarity</span>
            </div>
            <a href="/employers.html" class="nd-spotlight-card">
              <span class="nd-spotlight-badge amber">MSME &amp; Startup Solution</span>
              <h4>Your External Compensation &amp; Payroll Intelligence Team</h4>
              <p>Operate with enterprise-grade salary bands, offer audits, and negotiation officers without hiring an internal comp team.</p>
              <span class="nd-spotlight-link">Open Employer Overview &rarr;</span>
            </a>
            <a href="/dashboard/login.html" data-no-pjax="true" class="nd-spotlight-card">
              <span class="nd-spotlight-badge blue">Candidate Solution</span>
              <h4>Grow Your Salary Worthiness Score Over Time</h4>
              <p>Track and improve your personal Salary Worthiness Score with NesaDiv's guidance to unlock stronger offers and appraisals.</p>
              <span class="nd-spotlight-link">Access Candidate Portal &rarr;</span>
            </a>
          </div>

          <div class="nd-right-pane" id="ctx-pane-employers">
            <div class="nd-right-heading">
              <span>Employer Dashboard</span>
              <span>MSMEs &amp; Startups</span>
            </div>
            <a href="/employers.html#negotiation-desk" class="nd-spotlight-card">
              <span class="nd-spotlight-badge blue">Back-End Worthiness Officer</span>
              <h4>Outsource the Final Salary Negotiation Round</h4>
              <p>Our Worthiness Officer conducts the negotiation round objectively and logs every figure straight into your Employer Dashboard.</p>
              <span class="nd-spotlight-link">See How It Works &rarr;</span>
            </a>
            <a href="/employer-app/login.html" data-no-pjax="true" class="nd-spotlight-card">
              <span class="nd-spotlight-badge emerald">Client Workspace</span>
              <h4>Sign In to Employer Dashboard</h4>
              <p>Manage salary bands, evaluate candidate worthiness, and review completed negotiation officer reports.</p>
              <span class="nd-spotlight-link">Employer Portal &rarr;</span>
            </a>
          </div>

          <div class="nd-right-pane" id="ctx-pane-professionals">
            <div class="nd-right-heading">
              <span>Candidate Dashboard</span>
              <span>Worthiness Score</span>
            </div>
            <a href="/dashboard/login.html" data-no-pjax="true" class="nd-spotlight-card">
              <span class="nd-spotlight-badge emerald">Persistent Score</span>
              <h4>Your Personal Salary Worthiness Score</h4>
              <p>Like a credit score for your earning power—build and increase your score with NesaDiv to make negotiating better offers effortless.</p>
              <span class="nd-spotlight-link">Open Candidate Dashboard &rarr;</span>
            </a>
            <a href="/ctc-decompiler.html" class="nd-spotlight-card">
              <span class="nd-spotlight-badge blue">Offer Letter Evaluation</span>
              <h4>Is Your Offer Letter Actually Worth It?</h4>
              <p>Decompile your offer letter to separate true monthly net pay from hidden statutory deductions and benchmark it against your worth.</p>
              <span class="nd-spotlight-link">Audit Offer Letter &rarr;</span>
            </a>
          </div>

          <div class="nd-right-pane" id="ctx-pane-company">
            <div class="nd-right-heading">
              <span>Institutional Governance</span>
              <span>Bengaluru, India</span>
            </div>
            <div class="nd-spotlight-card">
              <span class="nd-spotlight-badge blue">Zero-BGV Policy</span>
              <h4>Strict Isolation &amp; Role-Based Controls</h4>
              <p>Candidate accounts, Employer Dashboards, and Back-End Worthiness Officer consoles operate under strict permission boundaries.</p>
            </div>
            <div class="nd-right-heading" style="margin-top: 14px;">
              <span>Official Channels</span>
            </div>
            <div class="nd-social-grid">
              <a href="https://www.linkedin.com/company/nesadiv" target="_blank" rel="noopener" class="nd-social-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                <span>LinkedIn</span>
              </a>
              <a href="https://twitter.com/nesadiv" target="_blank" rel="noopener" class="nd-social-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
                <span>X (Twitter)</span>
              </a>
              <a href="https://www.instagram.com/nesadiv" target="_blank" rel="noopener" class="nd-social-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                <span>Instagram</span>
              </a>
              <a href="/contact.html" class="nd-social-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <span>Contact Desk</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      <!-- Bottom Status Footer inside Full Menu -->
      <div class="nd-fullmenu-footer">
        <div class="nd-fullmenu-footer-inner">
          <div>&copy; 2026 NesaDiv Compensation Management &amp; Salary Intelligence.</div>
          <div class="nd-footer-quicklinks">
            <a href="/about.html">About NesaDiv</a>
            <a href="/methodology.html">Methodology</a>
            <a href="/case-studies.html">Case Studies</a>
            <a href="/market-pulse.html">Market Pulse</a>
            <a href="/contact.html">Contact</a>
            <a href="/privacy.html">Privacy &amp; Terms</a>
          </div>
        </div>
      </div>
    </div>
  `;

  const footerHTML = `
    <footer class="bg-slate-950 text-slate-400 border-t border-slate-800 mt-16 no-print">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div class="md:col-span-1">
            <div class="flex items-center gap-2.5 mb-3">
              <img src="/logo.png" alt="NesaDiv Logo" width="24" height="24" class="w-6 h-6 object-contain" onerror="this.style.display='none'">
              <span class="text-white font-display font-bold tracking-tight text-[15px]">NESA<span style="color:#59C3DB;">DIV</span></span>
            </div>
            <p class="text-[11px] leading-relaxed text-slate-400 mb-3">
              Compensation Management and Salary Intelligence Company for Small Businesses, MSMEs, Startups, and experienced professionals.
            </p>
            <p class="text-[11px] text-slate-500">Bengaluru, Karnataka, India</p>
          </div>

          <div>
            <h4 class="text-[11px] font-semibold uppercase tracking-wider text-white mb-3">For Businesses (MSME &amp; Startups)</h4>
            <ul class="space-y-2 text-[11px]">
              <li><a href="/employers.html" class="hover:text-white transition">Compensation Management Suite</a></li>
              <li><a href="/employers.html#negotiation-desk" class="hover:text-white transition">Back-End Worthiness Officer Desk</a></li>
              <li><a href="/employers.html#comp-bands" class="hover:text-white transition">Salary Bands &amp; Honest CTC Studio</a></li>
              <li><a href="/employer-app/login.html" data-no-pjax="true" class="hover:text-white transition">Employer Dashboard Login</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-[11px] font-semibold uppercase tracking-wider text-white mb-3">For Candidates</h4>
            <ul class="space-y-2 text-[11px]">
              <li><a href="/dashboard/login.html" data-no-pjax="true" class="hover:text-white transition">Salary Worthiness Score &amp; Dashboard</a></li>
              <li><a href="/ctc-decompiler.html" class="hover:text-white transition">Offer Letter Evaluation &amp; CTC Audit</a></li>
              <li><a href="/salary-dossier.html" class="hover:text-white transition">Counter-Offer Worthiness Certificates</a></li>
              <li><a href="/dashboard/login.html" data-no-pjax="true" class="hover:text-white transition">Appraisal &amp; Increment Support Reports</a></li>
              <li><a href="https://www.competence.co.in" target="_blank" rel="noopener" class="text-cyan-400 hover:text-white transition">Freshers (&lt;6m) &rarr; Competence.co.in</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-[11px] font-semibold uppercase tracking-wider text-white mb-3">Institution &amp; Governance</h4>
            <ul class="space-y-2 text-[11px]">
              <li><a href="/about.html" class="hover:text-white transition">About NesaDiv</a></li>
              <li><a href="/methodology.html" class="hover:text-white transition">Worthiness &amp; Tax Methodology</a></li>
              <li><a href="/case-studies.html" class="hover:text-white transition">Verified Case Studies</a></li>
              <li><a href="/contact.html" class="hover:text-white transition">Compensation Desk &amp; Contact</a></li>
              <li><a href="/privacy.html" class="hover:text-white transition">Privacy Policy &amp; Zero-BGV Guarantee</a></li>
              <li><a href="/terms.html" class="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div class="border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>&copy; 2026 NesaDiv Compensation Management &amp; Salary Intelligence. All rights reserved.</p>
          <p>Zero-BGV Policy: Current and former employers are never contacted.</p>
        </div>
      </div>
    </footer>
  `;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const installBtn = document.getElementById('ndPwaInstallBtn');
    if (installBtn) installBtn.classList.add('is-visible');
  });

  // ========================================================================
  // ZERO-RELOAD PJAX ROUTER
  // ========================================================================
  let isNavigating = false;

  function shouldInterceptLink(anchor) {
    if (!anchor || !anchor.href) return false;
    if (anchor.hasAttribute('data-no-pjax') || anchor.hasAttribute('download')) return false;
    if (anchor.target && anchor.target !== '_self') return false;
    const url = new URL(anchor.href, window.location.origin);
    if (url.origin !== window.location.origin) return false;
    if (url.pathname.startsWith('/dashboard/') || url.pathname.startsWith('/employer-app/')) return false;
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return false;
    return true;
  }

  async function navigateWithoutHeaderReload(targetUrl, pushState = true) {
    if (isNavigating) return;
    const mainSlot = document.getElementById('nd-main-content');
    if (!mainSlot) {
      window.location.href = targetUrl;
      return;
    }

    isNavigating = true;
    const progress = document.getElementById('nd-route-progress');
    if (progress) {
      progress.style.opacity = '1';
      progress.style.width = '65%';
    }
    mainSlot.classList.add('nd-is-loading');

    try {
      const response = await fetch(targetUrl, { headers: { 'X-Requested-With': 'NesaDiv-PJAX' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const htmlText = await response.text();
      const parsedDoc = new DOMParser().parseFromString(htmlText, 'text/html');
      const newMain = parsedDoc.getElementById('nd-main-content');

      if (!newMain) {
        window.location.href = targetUrl;
        return;
      }

      mainSlot.innerHTML = newMain.innerHTML;

      if (parsedDoc.title) document.title = parsedDoc.title;
      const newDesc = parsedDoc.querySelector('meta[name="description"]');
      const curDesc = document.querySelector('meta[name="description"]');
      if (newDesc && curDesc) curDesc.setAttribute('content', newDesc.getAttribute('content') || '');

      const newCanon = parsedDoc.querySelector('link[rel="canonical"]');
      const curCanon = document.querySelector('link[rel="canonical"]');
      if (newCanon && curCanon) curCanon.setAttribute('href', newCanon.getAttribute('href') || '');

      if (pushState) {
        window.history.pushState({ ndUrl: targetUrl }, '', targetUrl);
      }

      const fetchedScripts = parsedDoc.querySelectorAll('body script');
      for (const oldScript of fetchedScripts) {
        const src = oldScript.getAttribute('src') || '';
        if (src.includes('layout.js')) continue;
        const newScript = document.createElement('script');
        if (src) {
          newScript.src = src;
          newScript.async = false;
        } else {
          newScript.textContent = oldScript.textContent;
        }
        mainSlot.appendChild(newScript);
      }

      if (typeof window.ndCloseMegaMenu === 'function') window.ndCloseMegaMenu();

      const parsedUrl = new URL(targetUrl, window.location.origin);
      if (parsedUrl.hash) {
        const hashEl = document.querySelector(parsedUrl.hash);
        if (hashEl) {
          hashEl.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } catch (err) {
      window.location.href = targetUrl;
    } finally {
      mainSlot.classList.remove('nd-is-loading');
      if (progress) {
        progress.style.width = '100%';
        setTimeout(() => {
          progress.style.opacity = '0';
          progress.style.width = '0%';
        }, 200);
      }
      isNavigating = false;
    }
  }

  document.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const anchor = e.target.closest('a');
    if (shouldInterceptLink(anchor)) {
      e.preventDefault();
      navigateWithoutHeaderReload(anchor.href, true);
    }
  });

  window.addEventListener('popstate', () => {
    navigateWithoutHeaderReload(window.location.href, false);
  });

  // ========================================================================
  // INITIALIZE HEADER, FOOTER & MEGA MENU
  // ========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    const headerSlot = document.getElementById('nd-header');
    const footerSlot = document.getElementById('nd-footer');

    if (headerSlot) {
      headerSlot.innerHTML = headerHTML;
      document.body.classList.add('nd-has-header');
    }
    if (footerSlot) {
      footerSlot.innerHTML = footerHTML;
    }

    const installBtn = document.getElementById('ndPwaInstallBtn');
    if (installBtn) {
      if (deferredInstallPrompt) installBtn.classList.add('is-visible');
      installBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
          installBtn.classList.remove('is-visible');
        }
        deferredInstallPrompt = null;
      });
    }

    const masterHeader   = document.getElementById('ndMasterHeader');
    const menuToggleBtn  = document.getElementById('ndFullMenuToggle');
    const menuBtnText    = document.getElementById('ndMenuBtnText');
    const fullOverlay    = document.getElementById('ndFullMenuOverlay');
    const filterInput    = document.getElementById('ndMenuFilterInput');

    if (!masterHeader || !menuToggleBtn || !fullOverlay) return;

    const pillarTabs     = document.querySelectorAll('.nd-pillar-tab');
    const centerPanes    = document.querySelectorAll('.nd-center-pane');
    const rightPanes     = document.querySelectorAll('.nd-right-pane');
    const navBarTriggers = document.querySelectorAll('[data-trigger-pillar]');
    const navCards       = document.querySelectorAll('.nd-nav-card');

    window.addEventListener('scroll', () => {
      masterHeader.classList.toggle('is-elevated', window.scrollY > 10);
    }, { passive: true });

    function filterCards(query) {
      const cleanQuery = query.trim().toLowerCase();
      if (!cleanQuery) {
        navCards.forEach(card => { card.style.display = ''; });
        const activeTab = document.querySelector('.nd-pillar-tab.is-active');
        if (activeTab) switchPillar(activeTab.getAttribute('data-target'));
        return;
      }
      centerPanes.forEach(pane => pane.classList.add('is-active'));
      navCards.forEach(card => {
        const text = (card.textContent + ' ' + (card.getAttribute('data-keywords') || '')).toLowerCase();
        card.style.display = text.includes(cleanQuery) ? '' : 'none';
      });
    }

    function toggleFullMenu(forceState) {
      const isOpen = typeof forceState === 'boolean' ? forceState : !fullOverlay.classList.contains('is-open');
      fullOverlay.classList.toggle('is-open', isOpen);
      menuToggleBtn.classList.toggle('is-open', isOpen);
      menuToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuBtnText.textContent = isOpen ? 'Close' : 'Menu';
      document.body.classList.toggle('nd-menu-locked', isOpen);

      if (!isOpen) {
        navBarTriggers.forEach(btn => btn.classList.remove('is-active'));
        if (filterInput && filterInput.value !== '') {
          filterInput.value = '';
          filterCards('');
        }
      }
    }

    window.ndCloseMegaMenu = () => toggleFullMenu(false);

    function switchPillar(targetPaneId) {
      pillarTabs.forEach(tab => {
        const match = tab.getAttribute('data-target') === targetPaneId;
        tab.classList.toggle('is-active', match);
        tab.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      centerPanes.forEach(pane => pane.classList.toggle('is-active', pane.id === targetPaneId));
      rightPanes.forEach(rPane => rPane.classList.toggle('is-active', rPane.id === 'ctx-' + targetPaneId));
      navBarTriggers.forEach(btn => {
        btn.classList.toggle('is-active', fullOverlay.classList.contains('is-open') && btn.getAttribute('data-trigger-pillar') === targetPaneId);
      });
    }

    menuToggleBtn.addEventListener('click', () => toggleFullMenu());

    pillarTabs.forEach(tab => {
      tab.addEventListener('mouseenter', function () {
        if (window.innerWidth > 820 && (!filterInput || !filterInput.value.trim())) {
          switchPillar(this.getAttribute('data-target'));
        }
      });
      tab.addEventListener('click', function () {
        if (filterInput && filterInput.value.trim()) {
          filterInput.value = '';
          filterCards('');
        }
        switchPillar(this.getAttribute('data-target'));
      });
    });

    navBarTriggers.forEach(trigger => {
      trigger.addEventListener('click', function () {
        const targetId = this.getAttribute('data-trigger-pillar');
        const isSameOpen = fullOverlay.classList.contains('is-open') && this.classList.contains('is-active');
        if (isSameOpen) {
          toggleFullMenu(false);
        } else {
          toggleFullMenu(true);
          switchPillar(targetId);
        }
      });
    });

    if (filterInput) {
      filterInput.addEventListener('input', function () {
        filterCards(this.value);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fullOverlay.classList.contains('is-open')) {
        toggleFullMenu(false);
      }
    });
  });
})();
