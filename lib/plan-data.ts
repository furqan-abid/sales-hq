export interface PlanDay { tasks: string[] }
export interface PlanWeek {
  week: number
  phase: string
  short: string
  color: string
  title: string
  goal: string
  goals: string[]
  days: string[][]
}

export const PLAN_WEEKS: PlanWeek[] = [
  // ─── Phase 1: Foundation ─────────────────────────────────────────────────
  {
    week: 1, phase: 'Phase 1 — Foundation', short: 'Foundation', color: '#4F46E5',
    title: 'Grand Slam Offer + Case Studies',
    goal: 'Build your irresistible offer and turn projects into proof (Hormozi + Suby)',
    goals: ['Grand Slam Offer drafted [H]', '3 case studies started [S]', 'Dream Buyer Persona written [S]'],
    days: [
      [
        '[H] Write your Dream Outcome statement — the exact transformation you deliver',
        '[H] List every result you can guarantee (time saved, revenue added, errors eliminated)',
        '[H] Draft 3 bonuses that make your offer feel unfair to refuse',
      ],
      [
        '[H] Write your risk-reversal guarantee (\'pay nothing if...\')',
        '[S] Write your Dream Buyer Persona — name, company size, role, daily frustrations',
        '[S] Pull out 3 past client projects — list what was built and what changed for the client',
      ],
      [
        '[S] For each project: write the problem → solution → result in 3 sentences',
        '[J] List every deliverable you provide — separate the \'what\' from the \'how many hours\'',
        '[J] Price your work by outcome value, not time — estimate what the result is worth to client',
      ],
      [
        '[P] Research 3 US high-margin niches that buy software: SaaS, fintech, healthcare ops',
        '[P] Write one-sentence positioning: \'I help [who] achieve [what] without [pain]\'',
        '[H] Review Grand Slam Offer — does every element address a specific client fear?',
      ],
      [
        '[S] Write the Godfather Offer hook — the one line that makes them say \'I\'d be a fool to say no\'',
        '[H] Post the Offer in a doc — this is your sales bible, refer to it before every proposal',
      ],
      [
        '[H] Review Grand Slam Offer — does every element address a specific client fear?',
        '[S] Write the Godfather Offer hook — the one line that makes them say \'I\'d be a fool to say no\'',
      ],
      [
        '[H] Post the Offer in a doc — this is your sales bible, refer to it before every proposal',
      ],
    ],
  },
  {
    week: 2, phase: 'Phase 1 — Foundation', short: 'Foundation', color: '#4F46E5',
    title: 'Upwork Profile Rebuild',
    goal: 'Transform your Upwork profile into a client-pulling machine using your offer',
    goals: ['Upwork profile rewritten [S][J]', '3 one-liners tested [H]', 'JSS protection plan active'],
    days: [
      [
        '[S] Rewrite your Upwork title using the positioning statement from Week 1',
        '[S] Rewrite your overview opening with the biggest result you\'ve delivered (number first)',
        '[S] Add Dream Buyer Persona language — speak their exact words back at them',
      ],
      [
        '[H] Write 3 one-liner case study hooks for your overview (result → for whom)',
        '[J] Remove all hourly-rate thinking from your profile — price by project, by value',
        '[J] Set your hourly rate on Upwork high ($75–125/hr) — it\'s a signal, not a price',
      ],
      [
        '[H] Upload your 3 case study portfolio items (even if brief)',
        '[S] Write a custom \'Diagnose Before Prescribing\' intro for your proposals',
        '[P] Add a niche specialization section — pick one industry to lead with',
      ],
      [
        '[H] Send 5 Upwork proposals today — track every one in the Pipeline tab',
        '[H] Send 5 more proposals — vary the opener, test what hooks get replies',
        '[H] Send 5 more proposals — refine based on what\'s getting opened',
      ],
      [
        '[S] Review: Are your proposals diagnosing the client\'s specific problem first?',
        '[H] Aim: 15 proposals sent this week minimum. Volume is not optional.',
      ],
      [
        '[H] Send 5 Upwork proposals today — track every one in the Pipeline tab',
        '[H] Send 5 more proposals — vary the opener, test what hooks get replies',
      ],
      [
        '[H] Send 5 more proposals — refine based on what\'s getting opened',
        '[S] Review: Are your proposals diagnosing the client\'s specific problem first?',
        '[H] Aim: 15 proposals sent this week minimum. Volume is not optional.',
      ],
    ],
  },
  {
    week: 3, phase: 'Phase 1 — Foundation', short: 'Foundation', color: '#4F46E5',
    title: 'LinkedIn Presence',
    goal: 'Establish LinkedIn as an inbound channel — consistency beats perfection',
    goals: ['LinkedIn profile optimized [P][J]', '3 posts published [S]', '10 connections made [H]'],
    days: [
      [
        '[P] Rewrite LinkedIn headline: \'I help [niche] [outcome] — no retainers, no bloat\'',
        '[J] LinkedIn about section: lead with results, price by value, invite the right clients',
        '[S] Post 1: Share your Dream Buyer Persona problem as a story — \'I talk to founders who...\'',
      ],
      [
        '[H] Comment on 10 posts by US founders or CTOs in your target niche — real engagement',
        '[S] Post 2: Share a project result (no client name needed) — problem → solution → number',
        '[H] Connect with 20 US startup founders or ops leaders — personalized note each',
      ],
      [
        '[P] Post 3: Unpopular opinion about software dev — \'Most agencies are billing you wrong\'',
        '[J] Publish LinkedIn Article Intro from your case study (generated prompt)',
        '[H] Connect with 20 more — keep the volume up',
      ],
      [
        '[S] Respond to every comment on your posts within 24 hours',
        '[H] Send 10 LinkedIn DMs to new connections — soft intro, no pitch',
        '[P] Write a short post about a specific niche problem you solve — call out the industry',
      ],
      [
        '[H] Review: total outreach this week across all channels — did you hit 50+ touches?',
        '[J] Are you starting to get discovery call requests? Log them in Pipeline immediately',
      ],
      [
        '[H] Comment on 10 posts by US founders or CTOs in your target niche — real engagement',
        '[S] Post 2: Share a project result (no client name needed) — problem → solution → number',
      ],
      [
        '[H] Connect with 20 more — keep the volume up',
        '[S] Respond to every comment on your posts within 24 hours',
        '[H] Review: total outreach this week across all channels — did you hit 50+ touches?',
      ],
    ],
  },
  {
    week: 4, phase: 'Phase 1 — Foundation', short: 'Foundation', color: '#4F46E5',
    title: 'Sales Process + Discovery Call System',
    goal: 'Install a repeatable sales process so every call converts or teaches you something',
    goals: ['Discovery call script written [S]', 'Proposal template built [J]', '5 calls booked [H]'],
    days: [
      [
        '[S] Write your Discovery Call script: 5 questions to diagnose before pitching',
        '[S] Questions: What\'s the biggest time/money drain? What have you tried? What\'s it costing?',
        '[J] Build your 3-tier proposal template — Essential / Professional / Enterprise',
      ],
      [
        '[J] Tier 1: Core deliverable only. Tier 2: Core + 2 bonuses. Tier 3: Full-service + guarantee',
        '[H] Follow up on every open proposal from Week 2–3 — \'Just checking in on this\'',
        '[S] Book 2 discovery calls this week — practice diagnosing before pitching',
      ],
      [
        '[H] After each call: write down 1 objection you heard and how to handle it next time',
        '[J] Send your first 3-tier proposal — let the client self-select the tier',
        '[H] Follow up 48 hours after every proposal — \'Did you have any questions?\'',
      ],
      [
        '[S] Refine your discovery questions based on what you learned in calls',
        '[H] Track: proposals sent vs replies vs calls booked — what\'s your conversion rate?',
        '[P] Are you talking to the right person? Decision-maker or just an influencer?',
      ],
      [
        '[H] Close or advance at least 1 prospect this week — even a \'not now\' is data',
        '[J] Review your pricing — did any client push back on price? Why? What did they value?',
      ],
      [
        '[H] After each call: write down 1 objection you heard and how to handle it next time',
        '[J] Send your first 3-tier proposal — let the client self-select the tier',
      ],
      [
        '[H] Follow up 48 hours after every proposal — \'Did you have any questions?\'',
        '[H] Close or advance at least 1 prospect this week — even a \'not now\' is data',
        '[J] Review your pricing — did any client push back on price? Why? What did they value?',
      ],
    ],
  },
  // ─── Phase 2: Outbound Scale ──────────────────────────────────────────────
  {
    week: 5, phase: 'Phase 2 — Outbound Scale', short: 'Outbound Scale', color: '#7C3AED',
    title: 'Cold Email Infrastructure',
    goal: 'Build a cold email system that generates consistent inbound from US targets',
    goals: ['Cold email domain bought [H]', '50 prospects scraped [P]', 'First sequence live [S]'],
    days: [
      [
        '[H] Buy a separate cold email domain — never send cold email from your main domain',
        '[H] Set up SPF, DKIM, DMARC — email deliverability is infrastructure',
        '[P] Identify 3 US industries where software ROI is obvious: logistics ops, SaaS onboarding, fintech compliance',
      ],
      [
        '[P] Build a list of 50 US companies in 1 niche — use Apollo.io free tier or LinkedIn Sales Nav',
        '[S] Write a 3-email cold sequence: Problem → Proof → Soft Ask',
        '[S] Email 1: Open with their specific problem (not \'I build software\')',
      ],
      [
        '[S] Email 2: One case study result — just the number, no fluff',
        '[S] Email 3: Low-friction CTA — \'Worth a 15-min call this week?\'',
        '[H] Send first 20 cold emails — track open rates and replies in Pipeline',
      ],
      [
        '[H] Send next 20 — test subject line variation',
        '[H] Follow up on any opens with a personal reply',
        '[P] Research: what do your target companies actually complain about on Reddit/LinkedIn?',
      ],
      [
        '[H] Review: Is your reply rate above 3%? Below that, rewrite Email 1',
        '[H] This week goal: 1 cold email discovery call booked',
      ],
      [
        '[H] Send next 20 — test subject line variation',
        '[H] Follow up on any opens with a personal reply',
      ],
      [
        '[P] Research: what do your target companies actually complain about on Reddit/LinkedIn?',
        '[H] Review: Is your reply rate above 3%? Below that, rewrite Email 1',
        '[H] This week goal: 1 cold email discovery call booked',
      ],
    ],
  },
  {
    week: 6, phase: 'Phase 2 — Outbound Scale', short: 'Outbound Scale', color: '#7C3AED',
    title: 'Referral System + Reactivation',
    goal: 'Unlock existing relationships — past clients and warm connections are your fastest channel',
    goals: ['5 past clients reactivated [H]', 'Referral system installed [S]', '2 warm intros received'],
    days: [
      [
        '[H] List every past client you have ever worked with — even small ones',
        '[S] Send a personal \'checking in\' message — ask what they are working on now',
        '[H] Ask: \'Do you know anyone who could use what I do?\' — referrals are the easiest closes',
      ],
      [
        '[S] Offer a referral bonus: \'10% of any project they hire me for\'',
        '[H] Follow up with anyone who did not reply in Week 5 outreach',
        '[P] Ask 2 past clients for a LinkedIn recommendation — social proof compounds',
      ],
      [
        '[S] Ask past clients for a written testimonial — email, Upwork review, or LinkedIn',
        '[H] Reactivate the Upwork contracts you have had before — check for re-order opportunities',
        '[H] Send 20 cold emails today — keep the volume going from Week 5',
      ],
      [
        '[S] Diagnose: why did past clients not come back? Was it price? Scope? Communication?',
        '[H] This week target: 2 warm referral conversations started',
        '[P] Write a post about your best project result — tag it to an industry',
      ],
      [
        '[H] Review all open Pipeline leads — advance every stalled one or mark as lost',
        '[H] Volume check: total outreach touches this week across all channels?',
      ],
      [
        '[S] Ask past clients for a written testimonial — email, Upwork review, or LinkedIn',
        '[H] Reactivate the Upwork contracts you have had before — check for re-order opportunities',
      ],
      [
        '[H] Send 20 cold emails today — keep the volume going from Week 5',
        '[H] Review all open Pipeline leads — advance every stalled one or mark as lost',
        '[H] Volume check: total outreach touches this week across all channels?',
      ],
    ],
  },
  {
    week: 7, phase: 'Phase 2 — Outbound Scale', short: 'Outbound Scale', color: '#7C3AED',
    title: 'Content Engine',
    goal: 'Build a content flywheel that attracts inbound leads while you sleep',
    goals: ['Content system designed [P]', '7 posts scheduled [S][H]', '1 long-form piece live'],
    days: [
      [
        '[P] Pick one content angle: Repositioning (dev → AI consultant) is your strongest angle',
        '[P] Write the core message: \'Most developers are underpaid because they sell time, not outcomes\'',
        '[S] Post 1: Share a specific client result — open with the number, not the project',
      ],
      [
        '[H] Post 2: Volume principle applied to content — \'I posted every day for 30 days. Here is what happened\'',
        '[J] Post 3: Hourly billing myth — \'Why quoting by the hour is destroying your income\'',
        '[S] Post 4: Case study in post format — problem → what we built → result',
      ],
      [
        '[P] Post 5: Charge more thread — \'The industries that pay the most for software, and why\'',
        '[H] Post 6: Offer breakdown — \'What is in our AI Automation package and why we price it at $X\'',
        '[J] Post 7: Client win — \'We saved a US logistics company 14 hours/week. Here is how\'',
      ],
      [
        '[S] Write a LinkedIn Article from one of the above — go deeper, 800 words',
        '[H] This week target: 1 inbound DM from content',
        '[P] Repurpose top post into a cold email opening line',
      ],
      [
        '[H] Track: which posts get the most profile views? Double down on that topic',
        '[S] Are you diagnosing in your content? Every post should surface a problem first',
      ],
      [
        '[P] Post 5: Charge more thread — \'The industries that pay the most for software, and why\'',
        '[H] Post 6: Offer breakdown — \'What is in our AI Automation package and why we price it at $X\'',
      ],
      [
        '[J] Post 7: Client win — \'We saved a US logistics company 14 hours/week. Here is how\'',
        '[H] Track: which posts get the most profile views? Double down on that topic',
        '[S] Are you diagnosing in your content? Every post should surface a problem first',
      ],
    ],
  },
  {
    week: 8, phase: 'Phase 2 — Outbound Scale', short: 'Outbound Scale', color: '#7C3AED',
    title: 'Upwork Top-Rated Push',
    goal: 'Hit Top Rated on Upwork — it is the best ROI unlock on the platform',
    goals: ['JSS above 90% [H]', '3 more 5-star reviews [S]', 'Top Rated badge earned'],
    days: [
      [
        '[H] Review your current JSS — what contracts are dragging it down?',
        '[S] Over-deliver on one current or recent client — surprise them with an extra deliverable',
        '[H] Ask 3 past Upwork clients for a review — be specific about what to say',
      ],
      [
        '[S] Close any open contracts cleanly — a clean close beats ghosting every time',
        '[H] Send 10 Upwork proposals — target jobs where you can show a relevant case study',
        '[J] In proposals: lead with value, not time. \'This will save you X hours per week\' not \'I charge $Y/hr\'',
      ],
      [
        '[H] Send 10 more proposals — this is a volume week',
        '[S] Follow up on any proposal older than 3 days — \'Did you have a chance to review?\'',
        '[H] Book at least 1 Upwork discovery call this week',
      ],
      [
        '[P] Are your Upwork case studies specific to US industries? Generic hurts, niche wins',
        '[H] Track: proposal → reply rate, reply → call rate, call → close rate',
        '[H] Send 10 more proposals — target Rising Talent jobs if JSS is under 90%',
      ],
      [
        '[S] Review: does your profile pass the 5-second test? (Will they read past line 1?)',
        '[H] Week 8 goal: 30 proposals total this week. Top Rated requires volume + quality',
      ],
      [
        '[H] Send 10 more proposals — this is a volume week',
        '[S] Follow up on any proposal older than 3 days — \'Did you have a chance to review?\'',
      ],
      [
        '[H] Book at least 1 Upwork discovery call this week',
        '[S] Review: does your profile pass the 5-second test? (Will they read past line 1?)',
        '[H] Week 8 goal: 30 proposals total this week. Top Rated requires volume + quality',
      ],
    ],
  },
  // ─── Phase 3: Conversion & Proof ─────────────────────────────────────────
  {
    week: 9, phase: 'Phase 3 — Conversion & Proof', short: 'Conversion', color: '#059669',
    title: 'Proposal Conversion Optimization',
    goal: 'Fix the conversion leak — most lost deals are a proposal problem, not a product problem',
    goals: ['Proposal template v2 done [J][S]', '3 proposals sent [H]', '1 deal closed or advanced [H]'],
    days: [
      [
        '[S] Read every proposal you have sent in the last 4 weeks — where does it lose the reader?',
        '[J] Rebuild Tier 2 — this is your anchor offer; it must feel like the obvious choice',
        '[S] Open every proposal with their problem in their words — never open with \'Hi, I am Furqan\'',
      ],
      [
        '[H] Include 1 case study number in every proposal — the result, not the story',
        '[J] Add a \'Why this price\' section — connect the fee to the value, not your hours',
        '[S] Add a social proof section — 1 testimonial quote, 1 Upwork review snippet',
      ],
      [
        '[H] Send 3 proposals this week with the new template',
        '[S] Follow up within 24 hours — \'I wanted to make sure this answered your questions\'',
        '[H] For every ghosted proposal: send a break-up email — \'Should I close this out?\'',
      ],
      [
        '[J] If anyone objected to price: send a Tier 1 counter-offer instead of discounting',
        '[H] Track: did conversion rate improve vs. Week 4 baseline?',
        '[S] Book at least 2 discovery calls this week — practice the script',
      ],
      [
        '[H] This week target: 1 deal closed or moved to \'negotiating\' in Pipeline',
        '[P] Checkin: are you still talking about your services or about their outcomes?',
      ],
      [
        '[H] Send 3 proposals this week with the new template',
        '[S] Follow up within 24 hours — \'I wanted to make sure this answered your questions\'',
      ],
      [
        '[H] For every ghosted proposal: send a break-up email — \'Should I close this out?\'',
        '[H] This week target: 1 deal closed or moved to \'negotiating\' in Pipeline',
        '[P] Checkin: are you still talking about your services or about their outcomes?',
      ],
    ],
  },
  {
    week: 10, phase: 'Phase 3 — Conversion & Proof', short: 'Conversion', color: '#059669',
    title: 'Case Study Production Sprint',
    goal: 'Build the proof library that sells while you sleep — 5 case studies done',
    goals: ['5 case studies written [S][H]', 'Portfolio updated', '1 case study as LinkedIn article'],
    days: [
      [
        '[S] Write Case Study 1 using the case study prompt — biggest result you have ever delivered',
        '[H] Every case study headline must have a number: time saved, money saved, errors eliminated',
        '[S] Write Case Study 2 — different industry from CS1 to show range',
      ],
      [
        '[H] Write Case Study 3 — focus on speed of delivery (\'built in 11 days\')',
        '[S] Write Case Study 4 — focus on client transformation, not just technical output',
        '[H] Write Case Study 5 — if data is thin, write a \'mini case study\' (300 words, 1 big number)',
      ],
      [
        '[P] Add each case study to your portfolio website and Upwork',
        '[S] Publish Case Study 1 as a LinkedIn Article',
        '[H] Share Case Study 1 as a LinkedIn post — lead with the result number',
      ],
      [
        '[S] Send Case Study 1 to 5 past clients — \'Thought you would find this interesting\'',
        '[H] Cold email: use Case Study 2 result as the hook in Email 2 of your sequence',
        '[P] Are your case studies in the right industries? (High-margin US niches score best)',
      ],
      [
        '[H] This week: 1 inbound inquiry from portfolio or content',
        '[J] Link to case studies from your 3-tier proposal — proof is a conversion multiplier',
      ],
      [
        '[P] Add each case study to your portfolio website and Upwork',
        '[S] Publish Case Study 1 as a LinkedIn Article',
      ],
      [
        '[H] Share Case Study 1 as a LinkedIn post — lead with the result number',
        '[H] This week: 1 inbound inquiry from portfolio or content',
        '[J] Link to case studies from your 3-tier proposal — proof is a conversion multiplier',
      ],
    ],
  },
  // ─── Phase 4: Scale ───────────────────────────────────────────────────────
  {
    week: 11, phase: 'Phase 4 — Scale', short: 'Scale', color: '#E11D48',
    title: 'Systemize & Delegate',
    goal: 'Build the systems that let you take on more clients without working more hours',
    goals: ['SOP for onboarding written', 'Proposal process systemized [J]', '1 sub-task delegated [H]'],
    days: [
      [
        '[H] Document your client onboarding process — what happens in the first 48 hours of a new project',
        '[J] Build a proposal SOP: intake form → discovery call → 3-tier proposal → follow up sequence',
        '[S] Write your \'Diagnose Before Prescribing\' intake questionnaire for new leads',
      ],
      [
        '[H] Identify 1 repeatable task you do every project — create a reusable template or script',
        '[P] Evaluate: can you sub-contract any component work to free up your time for high-value tasks?',
        '[H] Review Pipeline — which prospects have been stalled longest? Close or cut them',
      ],
      [
        '[H] Send 20 cold emails — do not let outbound volume drop even during systemization week',
        '[S] Publish a LinkedIn post about your process — clients buy certainty, sell your system',
        '[J] Review your 3-tier pricing — after 10 weeks of data, is Tier 2 priced right?',
      ],
      [
        '[H] Aim: 2 active proposals out this week',
        '[P] Write a post: \'How we onboard a client in 48 hours\' — process content builds trust',
        '[H] Follow up all open proposals — nothing dies without a break-up email',
      ],
      [
        '[S] Review case studies — do you have proof for every claim in your offer?',
        '[H] Week 11 goal: be running 2 concurrent projects or have 2 signed contracts',
      ],
      [
        '[H] Send 20 cold emails — do not let outbound volume drop even during systemization week',
        '[S] Publish a LinkedIn post about your process — clients buy certainty, sell your system',
      ],
      [
        '[H] Follow up all open proposals — nothing dies without a break-up email',
        '[S] Review case studies — do you have proof for every claim in your offer?',
        '[H] Week 11 goal: be running 2 concurrent projects or have 2 signed contracts',
      ],
    ],
  },
  {
    week: 12, phase: 'Phase 4 — Scale', short: 'Scale', color: '#E11D48',
    title: 'Review, Adjust, Repeat',
    goal: 'Audit the 12 weeks, double down on what worked, cut what did not, plan Week 13',
    goals: ['Full 12-week review done [H]', 'New 12-week plan drafted', 'MRR or pipeline target set'],
    days: [
      [
        '[H] Pull your outreach stats: total proposals, total replies, total calls, total closes — what was your conversion rate?',
        '[S] Review your case studies — which one got the most engagement? Double down on that niche',
        '[J] Review your pricing — did you lose any deals purely on price? Time to raise, not lower',
      ],
      [
        '[P] Which lead channel performed best? Put 60% of next quarter\'s effort there',
        '[H] Review your Grand Slam Offer — does it feel stronger now that you have proof? Update it',
        '[S] Collect 2 more testimonials this week — ask clients who went live in the last 30 days',
      ],
      [
        '[H] Calculate: total pipeline value in the last 12 weeks vs. target — what is the gap?',
        '[P] Write a retrospective post on LinkedIn — 90-day journey, 1 key lesson',
        '[H] Draft your next 12-week plan — set 1 revenue target and 1 pipeline volume target',
      ],
      [
        '[J] Is your pricing higher than it was 12 weeks ago? It should be.',
        '[S] Godfather Offer refresh — incorporate proof, testimonials, and new results',
        '[H] Set Week 13 outreach volume targets — 10% higher than your Week 12 average',
      ],
      [
        '[P] Celebrate what worked. Cut brutally what did not. This is the compound effect beginning.',
        '[H] Final: are you consistently generating 5–10 pipeline conversations per week? If yes, scale. If no, go back to Phase 2.',
      ],
      [
        '[J] Is your pricing higher than it was 12 weeks ago? It should be.',
        '[S] Godfather Offer refresh — incorporate proof, testimonials, and new results',
      ],
      [
        '[H] Set Week 13 outreach volume targets — 10% higher than your Week 12 average',
        '[P] Celebrate what worked. Cut brutally what did not. This is the compound effect beginning.',
        '[H] Final: are you consistently generating 5–10 pipeline conversations per week? If yes, scale. If no, go back to Phase 2.',
      ],
    ],
  },
]
