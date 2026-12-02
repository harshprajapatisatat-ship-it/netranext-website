// Page markup, carried over verbatim from the original index.html body.
export const siteMarkup = `<div class="progress" aria-hidden="true"></div>

<header class="nav" id="nav">
  <div class="wrap">
    <a href="#top" class="logo" aria-label="NetraNext home">
      <img src="/logo.png" alt="NetraNext" width="158" height="39" style="height:39px;width:auto">
    </a>
    <ul>
      <li class="has-sub"><a href="#features" aria-haspopup="true">Features<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg></a>
        <ul class="sub">
          <li><a href="#features">All features</a></li>
          <li><a href="#group">Group Attendance</a></li>
          <li><a href="#travel">Travel</a></li>
        </ul>
      </li>
      <li><a href="#automation">Automation</a></li>
      <li><a href="#how">How it works</a></li>
      <li><a href="#faq">FAQ</a></li>
    </ul>
    <div class="actions">
      <a class="login" href="https://netranext.com/login">Login</a>
      <a class="btn btn-primary" href="#demo">Book a demo</a>
    </div>
    <button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>

<main id="top">
<!-- HERO -->
<section class="hero">
  <div class="blob b1"></div><div class="blob b2"></div>
  <div class="wrap hero-grid">
    <div>
      <span class="pill reveal"><b>ERPNext HRMS</b> Native sync, zero double entry</span>
      <h1 class="reveal" style="--d:.08s">Every field team,<br>seen <span class="grad rot" id="rot">clearly.</span></h1>
      <p class="lead reveal" style="--d:.16s">NetraNext gives you an AI-powered eye on your workforce outside the office. Employees check in with their face, supervisors capture whole crews in one photo, and GPS trip data becomes ERPNext expense claims automatically.</p>
      <div class="ctas reveal" style="--d:.24s">
        <a class="btn btn-primary" href="#demo">Request a demo <span class="arr">→</span></a>
        <a class="btn btn-ghost" href="https://netranext.com/tenant-onboarding">Register your organization</a>
      </div>
      <div class="chips reveal" style="--d:.32s">
        <span class="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="11" r="3"/></svg>AI Face Detection</span>
        <span class="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>Geofenced GPS</span>
        <span class="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5.5"/></svg>Group Attendance</span>
        <span class="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>Odometer OCR</span>
      </div>
      <div class="stats reveal" style="--d:.4s">
        <div><b>30+</b><small>Features across app &amp; dashboard</small></div>
        <div><b>1 photo</b><small>Checks in the whole crew</small></div>
        <div><b>0</b><small>Manual data entry into ERPNext</small></div>
      </div>
    </div>

    <div class="phone-stage reveal" style="--d:.2s">
      <div class="phone" id="phone">
        <div class="screen">
          <div class="notch"></div>
          <small id="clock">Good morning</small>
          <h4>Face check-in</h4>
          <div class="scan" id="scan">
            <div class="ring"></div><div class="face"></div><div class="line"></div>
            <i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i>
          </div>
          <div class="status">
            <div class="row"><span>Work location</span><span>Site B · Pune</span></div>
            <div class="row"><span>Geofence</span><span id="geo">Checking…</span></div>
            <div class="row"><span>Shift</span><span>09:00 – 18:00</span></div>
          </div>
          <div class="verified" id="verified">Scanning face…</div>
        </div>
      </div>
      <div class="float-card fc1"><div class="ic" style="background:var(--plum-soft);color:var(--plum)">◉</div><div><b>Proxy blocked</b><span>Face mismatch flagged</span></div></div>
      <div class="float-card fc2"><div class="ic" style="background:var(--orange-soft);color:#b86200">⇢</div><div><b>Trip ended</b><span>Claim drafted in ERPNext</span></div></div>
      <div class="float-card fc3"><div class="ic" style="background:#e2f6ee;color:var(--ok)">✓</div><div><b>Synced</b><span>Attendance → ERPNext</span></div></div>
    </div>
  </div>
</section>

<!-- INDUSTRIES MARQUEE -->
<div class="marquee" aria-label="Industries">
  <p>Built for teams that never sit at a desk</p>
  <div class="track">
    <span>Construction</span><span>Field Services</span><span>Logistics</span><span>Manufacturing</span><span>Telecom</span><span>Healthcare</span><span>Facility Management</span>
    <span aria-hidden="true">Construction</span><span aria-hidden="true">Field Services</span><span aria-hidden="true">Logistics</span><span aria-hidden="true">Manufacturing</span><span aria-hidden="true">Telecom</span><span aria-hidden="true">Healthcare</span><span aria-hidden="true">Facility Management</span>
  </div>
</div>

<!-- PROBLEM / SOLUTION -->
<section id="problem">
  <div class="wrap center">
    <span class="eyebrow reveal">The challenge</span>
    <h2 class="h2 reveal">Field work is invisible.<br><span class="grad">Until now.</span></h2>
    <p class="lead reveal">Flip the switch to see what changes when NetraNext is watching out for your team.</p>
    <div class="toggle reveal" role="group" aria-label="Before or after NetraNext">
      <span class="knob"></span>
      <button aria-pressed="true" data-mode="before">Without NetraNext</button>
      <button aria-pressed="false" data-mode="after">With NetraNext</button>
    </div>
    <div id="ba" style="max-width:760px;margin:auto;text-align:left">
      <ul class="ba-list">
        <li class="reveal"><div class="ic"><span class="x">✕</span><span class="v">✓</span></div><div class="txt"><span class="old">Proxy attendance and fake check-ins</span><span class="new">AI face detection verifies every single check-in</span></div></li>
        <li class="reveal" style="--d:.05s"><div class="ic"><span class="x">✕</span><span class="v">✓</span></div><div class="txt"><span class="old">Manual registers and end-of-month data entry</span><span class="new">Attendance syncs to ERPNext HRMS automatically</span></div></li>
        <li class="reveal" style="--d:.1s"><div class="ic"><span class="x">✕</span><span class="v">✓</span></div><div class="txt"><span class="old">No idea where field employees actually are</span><span class="new">Live GPS map with geofenced work locations</span></div></li>
        <li class="reveal" style="--d:.15s"><div class="ic"><span class="x">✕</span><span class="v">✓</span></div><div class="txt"><span class="old">Workers without smartphones left off the system</span><span class="new">One supervisor photo checks in the whole crew</span></div></li>
        <li class="reveal" style="--d:.2s"><div class="ic"><span class="x">✕</span><span class="v">✓</span></div><div class="txt"><span class="old">Delayed payroll and disputed travel claims</span><span class="new">Odometer photos + AI OCR, distance-based claims ready for payroll</span></div></li>
      </ul>
    </div>
  </div>
</section>

<!-- GROUP ATTENDANCE -->
<section id="group" style="padding-top:40px">
  <div class="wrap split">
    <div>
      <span class="eyebrow reveal">Smart group attendance</span>
      <h2 class="h2 reveal">One photo.<br>The whole crew, <span class="grad">checked in.</span></h2>
      <p class="lead reveal">Not every worker carries a smartphone. With NetraNext, a supervisor takes one group photo and every face is detected and matched individually.</p>
      <ul class="ticks reveal">
        <li>Built for construction crews, field labourers and daily-wage teams</li>
        <li>Replaces paper attendance registers and cuts payroll errors</li>
        <li>Verified attendance makes daily wage calculation simple</li>
        <li>Saves supervisors time on site, every single morning</li>
      </ul>
    </div>
    <div class="group-card reveal" id="groupCard">
      <div class="top"><b>Site A · Morning shift</b><span class="counter-badge" id="gcount">0 / 6 detected</span></div>
      <div class="photo">
        <svg viewBox="0 0 400 300" aria-label="Group photo with faces being detected">
          <g fill="#3b2a35">
            <!-- six workers: helmet, head, body -->
            <g id="w"></g>
          </g>
        </svg>
      </div>
      <div class="roster" id="roster"></div>
    </div>
  </div>
</section>

<!-- TRAVEL -->
<section id="travel" class="travel">
  <div class="wrap split">
    <div class="map-card reveal" id="mapCard">
      <svg viewBox="0 0 500 420" aria-label="Map showing a trip route being tracked">
        <rect width="500" height="420" fill="#faf6f8"/>
        <g stroke="#efe5eb" stroke-width="14" fill="none" stroke-linecap="round">
          <path d="M0 90h500M0 250h500M120 0v420M330 0v420M0 360 500 160"/>
        </g>
        <g fill="#ece2e8"><rect x="150" y="110" width="70" height="60" rx="8"/><rect x="360" y="40" width="90" height="70" rx="8"/><rect x="30" y="140" width="60" height="80" rx="8"/><rect x="360" y="280" width="100" height="60" rx="8"/><rect x="160" y="290" width="80" height="50" rx="8"/></g>
        <path class="route-bg" d="M60 330 C 120 330, 120 250, 180 250 S 300 260, 330 200 S 340 100, 420 90"/>
        <path class="route" id="route" d="M60 330 C 120 330, 120 250, 180 250 S 300 260, 330 200 S 340 100, 420 90"/>
        <circle cx="60" cy="330" r="9" fill="#fff" stroke="var(--plum)" stroke-width="4"/>
        <g id="dest" opacity="0"><circle cx="420" cy="90" r="20" fill="rgba(255,149,0,.2)"/><circle cx="420" cy="90" r="9" fill="var(--orange)"/></g>
        <circle id="car" r="11" fill="var(--plum)" stroke="#fff" stroke-width="4" cx="60" cy="330"/>
      </svg>
      <div class="odo" id="odo">
        <b><span style="color:var(--orange)">📷</span> Odometer read by AI</b>
        <div class="r"><span>Start</span><span>24,180 km</span></div>
        <div class="r"><span>End</span><span>24,198 km</span></div>
        <div class="r"><span><b>Distance</b></span><span><b>18.4 km ✓</b></span></div>
      </div>
      <div class="claim" id="claim">
        <b><span style="color:var(--ok)">●</span> Expense claim drafted</b>
        <div class="r"><span>Distance</span><span>18.4 km</span></div>
        <div class="r"><span>Rate</span><span>₹ 9 / km</span></div>
        <div class="r"><span><b>Total</b></span><span><b>₹ 165.60</b></span></div>
      </div>
      <div class="trip-stats">
        <div><small>Distance</small><b><span id="km">0.0</span> km</b></div>
        <div><small>Duration</small><b><span id="min">0</span> min</b></div>
        <div><small>Odometer</small><b>📷 2</b></div>
      </div>
    </div>
    <div>
      <span class="eyebrow reveal">Travel & expense</span>
      <h2 class="h2 reveal">Trips that turn into <span class="grad">claims</span> on their own.</h2>
      <p class="lead reveal">NetraNext records trip time, route and distance, reads odometer values from photos with AI OCR, then creates the ERPNext expense claim using your per-km rates. No spreadsheets, no back-and-forth.</p>
      <ul class="ticks reveal">
        <li>Automatic trip start on check-in and trip end on check-out</li>
        <li>Start and end odometer readings captured with photos, verified by AI OCR</li>
        <li>Managers can schedule trips; employees get reminders before each one</li>
        <li>Route, duration, timeline and odometer photos attached to every claim</li>
      </ul>
      <p class="reveal" style="font-size:13px;color:var(--muted)">Figures in the demo map are for illustration.</p>
    </div>
  </div>
</section>

<!-- FEATURES -->
<section id="features">
  <div class="wrap center">
    <span class="eyebrow reveal">Powerful features</span>
    <h2 class="h2 reveal">Everything your field workforce needs.<br><span class="grad">Built for everyone on it.</span></h2>
    <p class="lead reveal">From a one-tap mobile check-in to a full admin control room — NetraNext covers the whole field operation, end to end.</p>
    <div class="tabs reveal" role="tablist" aria-label="Feature categories">
      <button role="tab" id="tab-all" aria-selected="true" aria-controls="fgrid" data-f="all">All features</button>
      <button role="tab" id="tab-app" aria-selected="false" aria-controls="fgrid" tabindex="-1" data-f="app">📱 Mobile App</button>
      <button role="tab" id="tab-web" aria-selected="false" aria-controls="fgrid" tabindex="-1" data-f="web">🖥️ Web Dashboard &amp; Admin</button>
    </div>
    <div class="grid" id="fgrid" role="tabpanel" aria-label="Feature list" style="text-align:left"></div>
  </div>
</section>

<!-- AUTOMATION -->
<section id="automation" class="auto">
  <div class="wrap center">
    <span class="eyebrow reveal">Tracking &amp; notification automation</span>
    <h2 class="h2 reveal">It works while <span class="grad">you don't have to.</span></h2>
    <p class="lead reveal">NetraNext runs the routine on its own — reminding, tracking and updating — so supervisors can focus on the work, not the paperwork.</p>
    <div class="auto-grid">
      <div class="auto-card reveal"><div class="pulse"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg></div><h3>Real-Time Trip Updates</h3><p>Journey information and live tracking locations update continuously as the trip happens.</p></div>
      <div class="auto-card reveal" style="--d:.07s"><div class="pulse"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/></svg></div><h3>Shift Notification Automation</h3><p>Shift reminders are generated automatically from employee schedules — no one sets an alarm.</p></div>
      <div class="auto-card reveal" style="--d:.14s"><div class="pulse"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 14v3M9.5 15.5h5"/></svg></div><h3>Scheduled Trip Notifications</h3><p>Reminders go out before every assigned trip, at configurable notification intervals.</p></div>
      <div class="auto-card reveal" style="--d:.21s"><div class="pulse"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 10h8M8 14h5"/></svg></div><h3>Odometer Reminders</h3><p>Employees are prompted for pending start/end odometer readings exactly when required.</p></div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section id="how" class="how">
  <div class="wrap center">
    <span class="eyebrow reveal">How it works</span>
    <h2 class="h2 reveal">Simple steps. <span style="color:var(--orange)">Smarter operations.</span></h2>
    <p class="lead reveal">Live in four steps, using the ERPNext HRMS you already run.</p>
    <div class="steps" id="steps">
      <div class="bar"><i id="bar"></i></div>
      <div class="step"><div class="num">1</div><h3>Register employees</h3><p>Employee details and face profiles sync from ERPNext HRMS.</p></div>
      <div class="step"><div class="num">2</div><h3>Verify the face</h3><p>Employees check in through the mobile app with face detection inside the geofence.</p></div>
      <div class="step"><div class="num">3</div><h3>Capture GPS & travel</h3><p>Trips, routes and odometer readings are recorded automatically.</p></div>
      <div class="step"><div class="num">4</div><h3>Sync to ERPNext</h3><p>Attendance and claims land in ERPNext instantly.</p></div>
    </div>
  </div>
</section>

<!-- INDUSTRIES -->
<section>
  <div class="wrap center">
    <span class="eyebrow reveal">Industries</span>
    <h2 class="h2 reveal">Wherever work happens <span class="grad">on the move</span></h2>
    <div class="ind">
      <div class="reveal"><span>🏗️</span>Construction</div>
      <div class="reveal" style="--d:.05s"><span>🛠️</span>Field Services</div>
      <div class="reveal" style="--d:.1s"><span>🚚</span>Logistics</div>
      <div class="reveal" style="--d:.15s"><span>🏭</span>Manufacturing</div>
      <div class="reveal"><span>📡</span>Telecom</div>
      <div class="reveal" style="--d:.05s"><span>🩺</span>Healthcare</div>
      <div class="reveal" style="--d:.1s"><span>🏢</span>Facility Mgmt</div>
      <div class="reveal" style="--d:.15s"><span>➕</span>And many more</div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section id="faq" style="padding-top:20px">
  <div class="wrap center">
    <span class="eyebrow reveal">FAQ</span>
    <h2 class="h2 reveal">Questions, answered</h2>
    <div class="faq" style="text-align:left">
      <details class="reveal" open><summary>Does it work for workers without smartphones?</summary><p>Yes. A supervisor or manager uses group attendance mode to capture attendance for many workers from a single device, using one group photo.</p></details>
      <details class="reveal"><summary>Is ERPNext required?</summary><p>Yes. NetraNext is designed for ERPNext HRMS. Employee data, face profiles, attendance and expense claims all sync with your Frappe HR / ERPNext instance, including employee–user mapping.</p></details>
      <details class="reveal"><summary>Can it track travel distance automatically?</summary><p>Yes. It records trip time, route and distance, and captures start/end odometer readings with photos. AI OCR reads the values automatically, and admins can configure whether readings are editable or read-only.</p></details>
      <details class="reveal"><summary>How does it stop proxy attendance?</summary><p>Every check-in requires AI face verification inside a geofenced work location. Out-of-geofence check-ins go to a manager approval queue, and failed verifications are flagged for review.</p></details>
      <details class="reveal"><summary>Can managers see attendance in real time?</summary><p>Yes. A live tracking map shows real-time locations of all field employees, with dashboards for attendance, active trips and field activity, plus approval queues for check-ins and expenses.</p></details>
      <details class="reveal"><summary>What do employees get in the app?</summary><p>One-tap attendance, shift reminders with snooze and custom alarm sounds, scheduled trips and reminders, automatic trip tracking based on attendance, odometer photo capture, expense claims and a ToDo list of assigned tasks.</p></details>
    </div>
  </div>
</section>

<!-- CTA / DEMO -->
<section id="demo" style="padding-top:20px">
  <div class="wrap">
    <div class="cta reveal">
      <div style="position:relative;z-index:1">
        <h2>Ready to see your field team clearly?</h2>
        <p>Book a 30-minute walkthrough. We'll show face check-in, group attendance and trip-to-claim on your own ERPNext workflow.</p>
        <ul class="ticks">
          <li>Simplify attendance management</li>
          <li>Eliminate manual tracking</li>
          <li>Automate travel calculations</li>
          <li>Gain real-time workforce visibility</li>
        </ul>
      </div>
      <!-- Demo form: submission goes through the endpoint set in config.js
           (NETRANEXT_CONFIG.demoForm.endpoint). Until it is configured, the
           form says so honestly instead of faking success. -->
      <form class="demo" id="demoForm" action="#" method="post" novalidate>
        <h3>Schedule a demo</h3>
        <div class="two">
          <label>Full name *
            <input name="name" required autocomplete="name" aria-describedby="f-name-err">
            <em class="f-err" id="f-name-err" role="alert" hidden></em>
          </label>
          <label>Work email *
            <input name="email" type="email" required autocomplete="email" aria-describedby="f-email-err">
            <em class="f-err" id="f-email-err" role="alert" hidden></em>
          </label>
        </div>
        <div class="two">
          <label>Company *
            <input name="company" required autocomplete="organization" aria-describedby="f-company-err">
            <em class="f-err" id="f-company-err" role="alert" hidden></em>
          </label>
          <label>Phone *
            <input name="phone" type="tel" required autocomplete="tel" inputmode="tel" aria-describedby="f-phone-err">
            <em class="f-err" id="f-phone-err" role="alert" hidden></em>
          </label>
        </div>
        <div class="two">
          <label>Field workforce size *
            <select name="size" required>
              <option value="">Select…</option>
              <option>1 – 50</option><option>51 – 200</option><option>201 – 1,000</option><option>1,000+</option>
            </select>
            <em class="f-err" id="f-size-err" role="alert" hidden></em>
          </label>
          <label>Industry *
            <select name="industry" required aria-describedby="f-industry-err">
              <option value="">Select…</option>
              <option>Construction</option><option>Field Services</option><option>Logistics</option>
              <option>Manufacturing</option><option>Telecom</option><option>Healthcare</option>
              <option>Facility Management</option><option>Other</option>
            </select>
            <em class="f-err" id="f-industry-err" role="alert" hidden></em>
          </label>
        </div>
        <label>Message / requirements
          <textarea name="message" rows="3" maxlength="2000" placeholder="Anything specific you'd like us to cover?" aria-describedby="f-message-err"></textarea>
          <em class="f-err" id="f-message-err" role="alert" hidden></em>
        </label>
        <p style="font-size:12px;color:var(--muted)">Already on ERPNext?
          <select name="erpnext" style="margin-left:6px;padding:6px 10px;font-size:13px">
            <option>Yes, ERPNext HRMS</option><option>Yes, ERPNext without HRMS</option><option>Not yet</option>
          </select>
        </p>
        <!-- honeypot: real users never see or fill this -->
        <label style="position:absolute;left:-9999px" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <button class="btn btn-primary" type="submit" id="demoSubmit">Request my demo <span class="arr">→</span></button>
        <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
        <div class="ok-msg" role="status"><h3 style="font-size:24px;margin-bottom:8px">Thanks! 🎉</h3><p style="color:var(--ink-2)">We'll be in touch shortly to schedule your demo.</p></div>
      </form>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <a href="#top" class="logo" aria-label="NetraNext">
      <img src="/logo.png" alt="NetraNext" width="158" height="39" style="height:34px;width:auto">
    </a>
    <nav>
      <a href="https://netranext.com/tenant-onboarding">Register</a>
      <a href="https://netranext.com/login">Login</a>
      <a href="https://netranext.com/privacy-policy">Privacy Policy</a>
      <a href="https://netranext.com/terms-conditions">Terms &amp; Conditions</a>
      <a href="https://netranext.com/delete-account">Delete Account</a>
    </nav>
    <span>© <span id="yr">2026</span> NetraNext</span>
  </div>
</footer>
`;
