/* ============================================================
   DISTRICT DECISIONS — app.js
   Complete game engine: data, state, KPI engine, scoring,
   debrief, and all UI rendering.
============================================================ */

// ============================================================
// 1. BEHAVIOR CONFIG
// ============================================================
const BEHAVIORS = {
  'Revenue Driver':        { color: '#F97316', short: 'Rev' },
  'People Developer':      { color: '#0EA5E9', short: 'PPL' },
  'Customer-Centric':      { color: '#8B5CF6', short: 'CX'  },
  'Cost-Focused':          { color: '#65A30D', short: 'Cost' },
  'Accountability Driver': { color: '#EC4899', short: 'Acc'  }
};

const SCORE_BANDS = [
  { min: 2500, label: 'District Exec',    color: '#D4AF37' },
  { min: 1800, label: 'Senior DM',        color: '#4f7ef7' },
  { min: 1200, label: 'District Manager', color: '#16A34A' },
  { min: 700,  label: 'Store Leader',     color: '#6B7280' },
  { min: 0,    label: 'In Development',   color: '#C8102E' }
];

// ============================================================
// 2. STORE DATA
// ============================================================
const STORES = [
  {
    id: 'A', name: 'Store A', color: '#ef4444', performance: 'poor',
    image: '🏪', smName: 'Andrew', smEmoji: '👨‍💼',
    smBio: 'Since 2018, Andrew has managed Store A. Always has more to do than time allows. His genuine care for the business shows — but execution is inconsistent.',
    kpis: {
      managerCapability: 7.0, teamCapability: 5.0, teamEngagement: 50,
      csat: 3.1, contribution: 35, revenue: 331,
      promotion: 6.7, stockAvail: 70, storeCondition: 65, storeExp: 6.8
    }
  },
  {
    id: 'B', name: 'Store B', color: '#f59e0b', performance: 'medium',
    image: '🏬', smName: 'Sarah', smEmoji: '👩‍💼',
    smBio: 'Sarah has run Store B for 3 years. Strong people leader with solid financial understanding. Occasionally misses operational details but her team loves her.',
    kpis: {
      managerCapability: 8.2, teamCapability: 7.0, teamEngagement: 72,
      csat: 3.6, contribution: 51, revenue: 420,
      promotion: 7.4, stockAvail: 85, storeCondition: 78, storeExp: 7.0
    }
  },
  {
    id: 'C', name: 'Store C', color: '#ef4444', performance: 'poor',
    image: '🏪', smName: 'Marcus', smEmoji: '👨‍💼',
    smBio: 'Marcus joined 8 months ago. High potential, still building confidence. Store C has strong foot traffic but conversion rates are below district average.',
    kpis: {
      managerCapability: 5.5, teamCapability: 4.8, teamEngagement: 45,
      csat: 3.2, contribution: 10, revenue: 198,
      promotion: 5.2, stockAvail: 60, storeCondition: 55, storeExp: 7.3
    }
  },
  {
    id: 'D', name: 'Store D', color: '#f59e0b', performance: 'medium',
    image: '🏬', smName: 'Priya', smEmoji: '👩‍💼',
    smBio: 'Priya is one of your most reliable SMs. Store D is well-run and consistent. Her challenge: she plays it safe and avoids stretch goals.',
    kpis: {
      managerCapability: 8.8, teamCapability: 7.5, teamEngagement: 68,
      csat: 3.0, contribution: 26, revenue: 285,
      promotion: 6.1, stockAvail: 90, storeCondition: 82, storeExp: 6.5
    }
  }
];

// ============================================================
// 3. RDO CHAT DATA (per round)
// ============================================================
const RDO_CHATS = [
  {
    roundId: 1,
    rdoName: 'Jordan (RDO)',
    intro: "Hey! Jordan here, your Regional Director. Before you start making moves, let's make sure you're reading the data correctly. I've got a few questions to sharpen your thinking.",
    questions: [
      {
        q: "Looking at Store A's Q1 results, what's the primary driver of their revenue decline?",
        options: ["Insufficient promotional activity", "High associate turnover reducing service quality", "Inconsistent floor execution and manager gaps", "Competitor pricing pressure in the trade area"],
        correct: 2,
        explanation: "Correct. The data points to execution inconsistency — floor standards vary and the manager is stretched thin. That's the root cause."
      },
      {
        q: "Your district missed revenue by 15%. Which lever typically has the fastest impact on comp sales in the near term?",
        options: ["Hiring additional headcount", "Running a targeted promotional event", "Reducing labor costs to improve margin", "Launching an engagement survey"],
        correct: 1,
        explanation: "Right — promotional events drive the fastest near-term comp lift, though they come with a margin tradeoff."
      },
      {
        q: "Two SMs flagged morale issues. What does the research say is the highest-impact driver of team engagement?",
        options: ["Competitive compensation", "Recognition and feeling valued", "Clear communication from leadership", "Flexible scheduling options"],
        correct: 2,
        explanation: "Strong answer. Clear communication from leaders consistently ranks as the top engagement driver — even above pay."
      },
      {
        q: "You have an open SM role. In terms of ramp time and performance, what does the data say about internal vs external hires?",
        options: ["External hires outperform within 6 months", "Internal promotions ramp faster and retain longer on average", "Both have equal outcomes statistically", "It depends entirely on the individual"],
        correct: 1,
        explanation: "Exactly. Internal promotions typically ramp 40% faster and have better 2-year retention. The data favors internal first when ready-enough candidates exist."
      },
      {
        q: "Floor execution is inconsistent. What's the most effective accountability mechanism for a District Manager?",
        options: ["Daily photo compliance checks sent to the DM", "Third-party mystery shoppers for objective data", "Peer-to-peer SM accountability structures", "Weekly comp-sales reviews tied to standards"],
        correct: 2,
        explanation: "Good thinking. Peer accountability structures create sustained behavior change — they shift ownership to the SM level rather than centralizing it with you."
      }
    ]
  },
  {
    roundId: 2,
    rdoName: 'Jordan (RDO)',
    intro: "Tough quarter — two SMs walked, turnover spiked. Let's stress-test your talent thinking before you make your next moves.",
    questions: [
      {
        q: "Associate turnover is at 42% annualized vs 31% company average. What's the first thing you should diagnose?",
        options: ["Whether wages are below market rate", "Why specific stores are higher than others", "Whether the hiring process is flawed", "Whether corporate programs are working"],
        correct: 1,
        explanation: "Right approach. District-level averages hide store-level patterns. Diagnosis requires store-specific root cause before system-wide solutions."
      },
      {
        q: "You lost two SMs to a competitor. What does this most likely signal about your district?",
        options: ["Your SMs are high performers worth poaching", "Your compensation is uncompetitive", "Your SMs don't feel a career path exists here", "The competitor is disrupting the local market"],
        correct: 2,
        explanation: "Exactly. SM departures to competitors almost always signal a perceived ceiling. Retention conversations need to include development and growth, not just pay."
      },
      {
        q: "An underfunded corporate incentive program is about to launch. What's the risk of communicating it as-is?",
        options: ["Associates may misunderstand the mechanics", "Excitement followed by disappointment erodes trust faster than no program", "SMs will resist implementing it", "Corporate will lose confidence in the district"],
        correct: 1,
        explanation: "Precisely. The expectation-reality gap is the trust killer. It's better to actively manage expectations or supplement locally."
      },
      {
        q: "You're debating whether to personally attend the hiring event. What's the true cost of attending?",
        options: ["The cost of travel and prep time", "Two days away from field coaching and store visits", "The signal it sends that hiring is your job, not SMs'", "The opportunity cost of other administrative work"],
        correct: 1,
        explanation: "Good answer. The real cost is two field days. Quantify that against the candidate volume lift you'd get — then decide if it's worth the trade."
      },
      {
        q: "Which communication approach during uncertainty builds the most trust with your store teams?",
        options: ["Filtering everything through SMs to avoid information overload", "Communicating directly with all associates via video", "Waiting until you have a complete plan before communicating", "Holding a single all-hands in one location"],
        correct: 1,
        explanation: "Right. Direct, authentic communication from the DM during uncertainty consistently outperforms filtered messages — associates want to hear from you, not just their SM."
      }
    ]
  },
  {
    roundId: 3,
    rdoName: 'Jordan (RDO)',
    intro: "A competitor just moved in. This is where we find out who leads and who reacts. Let's test your competitive thinking.",
    questions: [
      {
        q: "A competitor opened directly across from your top store and CSAT dropped. What should you diagnose first?",
        options: ["Whether the competitor is pricing lower than you", "Whether your associates are aware of the competitive threat", "Whether the CSAT drop is traffic-driven or service-driven", "Whether you need to adjust your promotional calendar"],
        correct: 2,
        explanation: "Strong thinking. If CSAT dropped due to service — that's fixable internally. If it dropped because customers are choosing the competitor, that's a different problem requiring a different solution."
      },
      {
        q: "Corporate is watching. You have a review in 6 weeks. What's the highest-value thing you can do to shape the narrative?",
        options: ["Build a polished presentation deck", "Call your VP proactively before the review", "Focus the review on your wins, not the threat", "Have data showing your 90-day response plan"],
        correct: 1,
        explanation: "Right. The review narrative is almost always set before the room convenes. Proactively calling your VP lets you frame the situation and demonstrate control."
      },
      {
        q: "You want to protect market share without sacrificing margin. Which is most likely to do both?",
        options: ["Match the competitor's promotional pricing", "Invest in service differentiation and loyalty enrollment", "Run a flash sale to defend volume", "Do nothing and trust brand loyalty"],
        correct: 1,
        explanation: "Exactly. Service differentiation and loyalty are the only plays that can simultaneously defend market share and protect margin over the medium term."
      },
      {
        q: "Monitoring 12 stores during a competitive threat is hard. What does delegating this to 'District Captains' actually require?",
        options: ["SMs who want additional responsibility", "A clear delegation brief and regular check-ins so you stay informed", "A full restructuring of your operating model", "Sign-off from your regional VP"],
        correct: 1,
        explanation: "Right. Delegation without structure creates information gaps. District Captains need a defined scope, reporting cadence, and your active check-in to work well."
      },
      {
        q: "Your highest-volume store is under competitive pressure. How should resource allocation differ for that store vs the rest of the district?",
        options: ["Equal resources — fairness is important for culture", "Disproportionate resources — defend where the revenue math is largest", "Redirect resources from that store to stabilize others", "Let market forces decide without intervention"],
        correct: 1,
        explanation: "Correct. Disproportionate investment in your highest-volume store during a competitive threat is sound resource logic — the revenue math justifies it."
      }
    ]
  },
  {
    roundId: 4,
    rdoName: 'Jordan (RDO)',
    intro: "Q4. Holiday. This is the big one — 35% of annual revenue in 6 weeks. Let's make sure you're thinking like an operator, not just a manager.",
    questions: [
      {
        q: "Two new SMs are running critical stores heading into peak. What's your single biggest risk?",
        options: ["They make the wrong staffing decisions during peak", "They become overwhelmed and disengage their teams", "They don't know the promotional calendar in time", "They spend too much time asking for your input"],
        correct: 1,
        explanation: "Exactly. New SMs in their first peak are susceptible to overwhelm — and an overwhelmed SM creates a disengaged team at exactly the wrong time. Your job is to reduce cognitive load while maintaining standards."
      },
      {
        q: "Holiday staffing is always a tradeoff. What's the hidden cost of over-staffing that most DMs underestimate?",
        options: ["The direct labor cost impact on margin", "Associate idle time creates disengagement and scheduling conflicts", "Corporate will flag the labor variance in the review", "Store managers spend too much time on scheduling"],
        correct: 1,
        explanation: "Right. Over-staffing creates idle time, which drives disengagement — especially with new seasonal hires. The real cost isn't just labor dollars, it's team energy."
      },
      {
        q: "Inventory is 8% above plan. A flash sale will move it but crush margin. What's the smarter play?",
        options: ["Flash sale — clear inventory at any cost before peak", "Concentrate inventory at high-velocity stores where it will sell at full price", "Mark everything down 15% across all stores", "Hold inventory and let peak traffic absorb it"],
        correct: 1,
        explanation: "Strong thinking. Concentrating inventory at high-velocity stores maximizes the chance of full-price sell-through during peak — protecting margin without a promotional event."
      },
      {
        q: "Corporate set a +6% comp target. You're setting store-level goals. What does the research say about stretch goals?",
        options: ["Stretch goals consistently outperform standard goals", "Stretch goals work when teams believe they're achievable", "Stretch goals create unhealthy competition between stores", "The comp target itself is already a stretch goal"],
        correct: 1,
        explanation: "Exactly right. The research is nuanced: stretch goals work when they're seen as reachable. Unachievable targets reduce motivation and cause teams to disengage — the opposite of what you want in peak."
      },
      {
        q: "It's week 3 of holiday peak. Your team is exhausted. What's the most effective thing you can do as a DM?",
        options: ["Increase your visit frequency to show you care", "Send a recognition message to the full district", "Check in personally with each SM — listen, don't just direct", "Authorize additional spot bonuses for top performers"],
        correct: 2,
        explanation: "Right. During peak, your SMs need to be heard more than directed. Personal check-ins that prioritize listening over instruction demonstrate trust and rebuild energy."
      }
    ]
  }
];

// ============================================================
// 4. GAME DATA — All 4 Rounds
// ============================================================
const GAME_DATA = {
  rounds: [
    {
      id: 1, name: 'The Slow Start', quarter: 'Q1',
      narrative: 'Q1 results are in. Three of your 12 stores missed revenue targets by 15%+. Corporate is watching. Your operations team flagged inconsistent floor execution, and two store managers have flagged morale issues.',
      constraints: { budget: '$40K', siteVisits: '2 site visits available', openRoles: '1 open SM role' },
      decisions: [
        {
          id: 'r1d1',
          prompt: 'Three stores missed their Q1 revenue targets by 15%+. How do you address the underperforming stores?',
          options: [
            { id: 'A', label: 'Tiger Team Blitz', text: 'Deploy your best SM as a roving coach — 2 weeks intensive at each underperformer. High hands-on effort, real operational lift.', behavior: 'Revenue Driver', kpis: { revenue: 9000, margin: -1.5, labor: 1.2, csat: 4, engagement: -2 } },
            { id: 'B', label: 'District Standards Reset', text: 'Pull all 12 SMs together for a full-day alignment session. Shared accountability, moderate cost, slower to land.', behavior: 'People Developer', kpis: { revenue: 4000, margin: 0.5, labor: 0, csat: 2, engagement: 6 } },
            { id: 'C', label: 'Formal PIPs', text: 'Issue Performance Improvement Plans to the three underperforming SMs immediately. Sends a clear signal but risks chilling morale district-wide.', behavior: 'Accountability Driver', kpis: { revenue: 3000, margin: 1.0, labor: -0.5, csat: -1, engagement: -8 } },
            { id: 'D', label: 'Data Deep Dive First', text: 'Pull 90 days of transaction data before acting. Delays intervention but ensures you\'re solving the right problem.', behavior: 'Analytical', kpis: { revenue: 1000, margin: 0.5, labor: 0, csat: 0, engagement: 1 } }
          ]
        },
        {
          id: 'r1d2',
          prompt: 'You have an open Store Manager role. How do you fill it?',
          options: [
            { id: 'A', label: 'Promote Internally', text: 'Elevate your strongest AM now — stretch assignment, some risk, strong engagement signal.', behavior: 'People Developer', kpis: { revenue: 2000, margin: 0, labor: -1.0, csat: 1, engagement: 9 } },
            { id: 'B', label: 'External Experienced Hire', text: 'Post externally for a proven SM. 6–8 week gap but you get a ready-now operator.', behavior: 'Analytical', kpis: { revenue: 5000, margin: 0.5, labor: 0.5, csat: 3, engagement: 2 } },
            { id: 'C', label: 'Split Responsibilities', text: 'Divide duties across two neighboring SMs temporarily. Lowest cost, highest burnout risk.', behavior: 'Cost-Focused', kpis: { revenue: -2000, margin: 1.5, labor: -1.5, csat: -2, engagement: -5 } },
            { id: 'D', label: 'Reassign a High-Performer', text: 'Move your best SM from a strong store to the struggling one. Fixes one problem, creates another.', behavior: 'Revenue Driver', kpis: { revenue: 6000, margin: 0, labor: 0, csat: 2, engagement: -3 } }
          ]
        },
        {
          id: 'r1d3',
          prompt: 'Two SMs have flagged morale issues across their stores. How do you respond?',
          options: [
            { id: 'A', label: 'Listening Tours', text: 'Schedule 1:1s at every store this month. Time-intensive but builds authentic trust.', behavior: 'People Developer', kpis: { revenue: 1000, margin: 0, labor: 0, csat: 3, engagement: 10 } },
            { id: 'B', label: 'Recognition Program', text: 'Launch a district-wide recognition initiative with $5K budget. Visible, immediate lift.', behavior: 'People Developer', kpis: { revenue: 3000, margin: -0.5, labor: 0, csat: 2, engagement: 7 } },
            { id: 'C', label: 'Engagement Survey', text: 'Deploy an anonymous survey first. Data-driven but associates may see it as avoidance.', behavior: 'Analytical', kpis: { revenue: 0, margin: 0, labor: 0, csat: 1, engagement: 3 } },
            { id: 'D', label: 'Group SM Conversation', text: 'Address morale as a group topic in your next SM meeting. Low cost, low personalization.', behavior: 'Cost-Focused', kpis: { revenue: 0, margin: 0, labor: 0, csat: 0, engagement: 2 } }
          ]
        },
        {
          id: 'r1d4',
          prompt: 'Floor execution is inconsistent across stores. How do you create standards?',
          options: [
            { id: 'A', label: 'Daily Compliance Checklist', text: 'Mandate a photo-documented opening checklist sent to you daily. Creates visibility, may feel micromanaging.', behavior: 'Accountability Driver', kpis: { revenue: 4000, margin: 0.5, labor: 0.5, csat: 5, engagement: -4 } },
            { id: 'B', label: 'Peer Accountability Pairs', text: 'Pair SMs to conduct monthly audits of each other\'s stores. Builds culture, slower to impact standards.', behavior: 'People Developer', kpis: { revenue: 2000, margin: 0.5, labor: 0, csat: 3, engagement: 5 } },
            { id: 'C', label: 'Mystery Shopper Program', text: 'Invest $8K in third-party mystery shoppers for all 12 stores. Objective data, no SM buy-in required.', behavior: 'Analytical', kpis: { revenue: 3000, margin: -1.0, labor: 0, csat: 6, engagement: 0 } },
            { id: 'D', label: 'Best Store Shadow Days', text: 'Top 2 executing stores host shadow visits for peers. Peer learning, high engagement lift.', behavior: 'People Developer', kpis: { revenue: 2500, margin: 0, labor: 0.5, csat: 4, engagement: 8 } }
          ]
        },
        {
          id: 'r1d5',
          prompt: 'You need to recover the Q1 budget shortfall. What\'s your revenue move?',
          options: [
            { id: 'A', label: 'Friends & Family Event', text: 'District-wide promotional weekend. Strong revenue upside, margin hit, high energy.', behavior: 'Revenue Driver', kpis: { revenue: 14000, margin: -2.5, labor: 1.5, csat: 5, engagement: 4 } },
            { id: 'B', label: 'Labor Hour Cuts', text: 'Cut district-wide hours by 3% for the quarter remainder. Improves margin, risks service quality.', behavior: 'Cost-Focused', kpis: { revenue: -3000, margin: 2.0, labor: -2.0, csat: -5, engagement: -6 } },
            { id: 'C', label: 'Focus on High-Volume Stores', text: 'Redirect your visits and energy to top stores to lift comp sales where the math is biggest.', behavior: 'Revenue Driver', kpis: { revenue: 8000, margin: 0.5, labor: 0, csat: 3, engagement: 1 } },
            { id: 'D', label: 'Add-On Selling Contest', text: 'Competitive sales contest with $2K in prizes. Engages associates, drives units per transaction.', behavior: 'Revenue Driver', kpis: { revenue: 6000, margin: -0.5, labor: 0, csat: 2, engagement: 7 } }
          ]
        }
      ]
    },
    {
      id: 2, name: 'The Talent Crisis', quarter: 'Q2',
      narrative: 'Mid-Q2: you\'ve lost two strong SMs to a competitor. Associate turnover hit 42% annualized — above the company average of 31%. Corporate just launched an underfunded incentive program. A district hiring event is 3 weeks away.',
      constraints: { budget: '$25K', hiringEvent: 'Hiring event in 3 weeks', peerSupport: 'Peer DM available for 1 weekend' },
      decisions: [
        {
          id: 'r2d1',
          prompt: 'Two SMs just left for a competitor. How do you respond?',
          options: [
            { id: 'A', label: 'Retention Calls to At-Risk SMs', text: 'Immediately call your top 5 at-risk SMs for honest retention conversations. Proactive, relationship-building.', behavior: 'People Developer', kpis: { revenue: 1000, margin: 0, labor: 0, csat: 1, engagement: 10 } },
            { id: 'B', label: 'Counter-Offer Departed SMs', text: 'Try to win them back with counter-offers. Expensive, low success rate, signals vulnerability.', behavior: 'Cost-Focused', kpis: { revenue: 4000, margin: -1.5, labor: 1.0, csat: 0, engagement: -3 } },
            { id: 'C', label: 'Accelerate Internal Pipeline', text: 'Fast-track 3 AM candidates for SM readiness. Medium-term play with strong talent development signal.', behavior: 'People Developer', kpis: { revenue: 0, margin: 0, labor: 0.5, csat: 0, engagement: 8 } },
            { id: 'D', label: 'Trust the Remaining Team', text: 'Do nothing operationally — trust your SMs to hold. Conserves budget, risks compounding attrition.', behavior: 'Analytical', kpis: { revenue: -2000, margin: 0.5, labor: -0.5, csat: -2, engagement: -5 } }
          ]
        },
        {
          id: 'r2d2',
          prompt: 'Associate turnover is at 42% annualized. How do you address it?',
          options: [
            { id: 'A', label: 'Raise Starting Wages', text: 'Increase starting pay by $1.50/hr at three highest-turnover stores. Meaningful but costs ~$12K/quarter.', behavior: 'People Developer', kpis: { revenue: 3000, margin: -2.0, labor: 2.5, csat: 3, engagement: 9 } },
            { id: 'B', label: 'Flexible Scheduling Pilot', text: 'Build self-scheduling at two stores. Associates love it; managers find it complex initially.', behavior: 'People Developer', kpis: { revenue: 1000, margin: 0, labor: 0.5, csat: 2, engagement: 8 } },
            { id: 'C', label: 'Employee Referral Program', text: '$200 per successful hire through referrals. Fast pipeline, culturally aligned hires.', behavior: 'Cost-Focused', kpis: { revenue: 2000, margin: -0.5, labor: -0.5, csat: 1, engagement: 5 } },
            { id: 'D', label: 'Community College Pipeline', text: 'Build partnerships with two local colleges. Long-term win — no near-term impact on current turnover.', behavior: 'Analytical', kpis: { revenue: 0, margin: 0, labor: 0, csat: 0, engagement: 3 } }
          ]
        },
        {
          id: 'r2d3',
          prompt: 'Corporate\'s new incentive program is underfunded and unlikely to move the needle. What do you do?',
          options: [
            { id: 'A', label: 'Supplement with Local Budget', text: 'Add $8K of your own discretionary funds to make the program meaningful. Shows commitment, depletes reserves.', behavior: 'Revenue Driver', kpis: { revenue: 7000, margin: -1.0, labor: 0, csat: 2, engagement: 8 } },
            { id: 'B', label: 'Communicate As-Is', text: 'Roll out the program without managing expectations. Associates get excited, then disappointed.', behavior: 'Cost-Focused', kpis: { revenue: 2000, margin: 0, labor: 0, csat: 0, engagement: -4 } },
            { id: 'C', label: 'Run a Shadow Program', text: 'Create a parallel, locally-funded district incentive alongside corporate\'s. More complexity, higher impact.', behavior: 'Revenue Driver', kpis: { revenue: 6000, margin: -1.5, labor: 0, csat: 1, engagement: 7 } },
            { id: 'D', label: 'Skip It Entirely', text: 'Redirect energy away from the incentive program to pure operations. Realistic but disengaging.', behavior: 'Analytical', kpis: { revenue: 0, margin: 0.5, labor: 0, csat: -1, engagement: -3 } }
          ]
        },
        {
          id: 'r2d4',
          prompt: 'The district hiring event is in 3 weeks. How do you prepare and show up?',
          options: [
            { id: 'A', label: 'Attend Personally', text: 'You speak at the event — maximum DM visibility. Pulls you from 2 days of field work.', behavior: 'People Developer', kpis: { revenue: 1000, margin: 0, labor: -1.0, csat: 0, engagement: 9 } },
            { id: 'B', label: 'SM-Led Store Events', text: 'Have SMs run simultaneous store-level events. More distributed, lower wow factor.', behavior: 'Accountability Driver', kpis: { revenue: 2000, margin: 0, labor: -0.8, csat: 1, engagement: 5 } },
            { id: 'C', label: 'Social Media Ad Spend', text: 'Invest $6K in targeted job ads to drive candidate volume ahead of the event.', behavior: 'Revenue Driver', kpis: { revenue: 0, margin: -0.5, labor: -1.5, csat: 0, engagement: 3 } },
            { id: 'D', label: 'Peer DM Partnership', text: 'Divide event coverage with your peer DM. Covers more ground, shared credit.', behavior: 'Analytical', kpis: { revenue: 1500, margin: 0, labor: -1.2, csat: 0, engagement: 6 } }
          ]
        },
        {
          id: 'r2d5',
          prompt: 'Your team is anxious after losing two SMs. How do you communicate through the uncertainty?',
          options: [
            { id: 'A', label: 'District Video Message', text: 'Record and send a video directly to all stores — authentic, personal, scalable.', behavior: 'People Developer', kpis: { revenue: 1000, margin: 0, labor: 0, csat: 1, engagement: 8 } },
            { id: 'B', label: 'Emergency SM Call', text: 'Hold an urgent all-SM call to address concerns and share your plan. Transparent, manager-focused.', behavior: 'Accountability Driver', kpis: { revenue: 0, margin: 0, labor: 0, csat: 0, engagement: 7 } },
            { id: 'C', label: 'Cascade Through SMs Only', text: 'Give SMs the message and trust them to communicate to their teams. Efficient, variable in execution.', behavior: 'Analytical', kpis: { revenue: 0, margin: 0, labor: 0, csat: -1, engagement: 2 } },
            { id: 'D', label: 'All-Associate District Meeting', text: 'Host a central all-hands meeting for associates. Maximum transparency, high logistical cost.', behavior: 'People Developer', kpis: { revenue: 0, margin: -0.5, labor: 0.5, csat: 2, engagement: 10 } }
          ]
        }
      ]
    },
    {
      id: 3, name: 'The Competitive Threat', quarter: 'Q3',
      narrative: 'A major competitor opened two stores in your district — one directly across from your highest-volume location. Same-store comps dropped 4% in three weeks. Customer satisfaction dipped for the first time in 18 months. Corporate review is 6 weeks out.',
      constraints: { budget: '$50K', headcount: 'No additional headcount', review: 'Corporate review in 6 weeks' },
      decisions: [
        {
          id: 'r3d1',
          prompt: 'A competitor just opened across from your highest-volume store. How do you respond?',
          options: [
            { id: 'A', label: 'Hyper-Local Marketing Blitz', text: 'Geo-targeted ads, local partnerships, and events at the two impacted stores. $15K, high energy.', behavior: 'Revenue Driver', kpis: { revenue: 12000, margin: -2.0, labor: 0.5, csat: 6, engagement: 4 } },
            { id: 'B', label: 'Competitive Differentiation Training', text: 'Retrain all staff at affected stores on what makes you different. Low cost, sustainable.', behavior: 'People Developer', kpis: { revenue: 5000, margin: 0.5, labor: 0.5, csat: 5, engagement: 7 } },
            { id: 'C', label: 'Match Competitor\'s Offer', text: 'Mirror their current promotional pricing immediately. Defensive but margin-destructive.', behavior: 'Cost-Focused', kpis: { revenue: 8000, margin: -3.0, labor: 0, csat: 3, engagement: -1 } },
            { id: 'D', label: 'Stay the Course', text: 'Do nothing differently — trust brand loyalty. No cost, high risk of share erosion.', behavior: 'Analytical', kpis: { revenue: -5000, margin: 1.0, labor: 0, csat: -3, engagement: 0 } }
          ]
        },
        {
          id: 'r3d2',
          prompt: 'Customer satisfaction scores dropped for the first time in 18 months. How do you recover them?',
          options: [
            { id: 'A', label: 'CX Leads on the Floor', text: 'Hire 2 part-time customer experience leads per affected store — dedicated floor presence. $10K.', behavior: 'Customer-Centric', kpis: { revenue: 6000, margin: -1.5, labor: 2.0, csat: 10, engagement: 3 } },
            { id: 'B', label: 'Daily Team Huddles', text: 'Implement a 5-minute daily open huddle at every store. Free, high-frequency, culture-building.', behavior: 'People Developer', kpis: { revenue: 3000, margin: 0, labor: 0.5, csat: 7, engagement: 6 } },
            { id: 'C', label: 'Top Customer Gift Campaign', text: 'Handwritten notes and $10 gift cards to your top 200 customers by spend. Loyalty signal.', behavior: 'Customer-Centric', kpis: { revenue: 4000, margin: -0.5, labor: 0, csat: 8, engagement: 3 } },
            { id: 'D', label: 'Service Recovery Protocol', text: 'Empower associates to resolve complaints on-spot — defined policy, real authority.', behavior: 'Customer-Centric', kpis: { revenue: 2000, margin: -0.5, labor: 0, csat: 9, engagement: 5 } }
          ]
        },
        {
          id: 'r3d3',
          prompt: 'How do you prepare for the corporate review in 6 weeks?',
          options: [
            { id: 'A', label: 'Build the Deck Yourself', text: 'Spend 2 days creating a detailed competitive response plan. Polished, time-expensive.', behavior: 'Analytical', kpis: { revenue: 0, margin: 0, labor: 0, csat: 0, engagement: -2 } },
            { id: 'B', label: 'Co-Present with a Top SM', text: 'Have your best SM co-present. Develops them, diversifies the narrative, shows bench strength.', behavior: 'People Developer', kpis: { revenue: 0, margin: 0, labor: 0, csat: 1, engagement: 7 } },
            { id: 'C', label: 'Lead with Your Wins', text: 'Frame the review around your trajectory and strengths — minimize competitor framing.', behavior: 'Revenue Driver', kpis: { revenue: 2000, margin: 0, labor: 0, csat: 0, engagement: 2 } },
            { id: 'D', label: 'Call Your VP Proactively', text: 'Get ahead of the review with a proactive VP conversation. Shapes narrative, builds relationship.', behavior: 'Accountability Driver', kpis: { revenue: 3000, margin: 0, labor: 0, csat: 0, engagement: 4 } }
          ]
        },
        {
          id: 'r3d4',
          prompt: 'How do you monitor all 12 stores while focusing energy on the competitive threat?',
          options: [
            { id: 'A', label: 'Weekly Comp-Sales Check-Ins', text: 'Check in with all 12 SMs weekly on comp numbers. Full visibility, heavy time cost.', behavior: 'Accountability Driver', kpis: { revenue: 4000, margin: 0, labor: 0, csat: 1, engagement: 2 } },
            { id: 'B', label: 'District Captain Structure', text: 'Delegate monitoring to your top 3 SMs. Develops leaders, some information loss.', behavior: 'People Developer', kpis: { revenue: 2000, margin: 0, labor: 0, csat: 2, engagement: 8 } },
            { id: 'C', label: 'Shared Daily Dashboard', text: 'Build a simple shared tracker SMs update daily. Lightweight infrastructure, self-accountability.', behavior: 'Analytical', kpis: { revenue: 3000, margin: 0, labor: 0, csat: 1, engagement: 3 } },
            { id: 'D', label: 'Trust Existing Cadence', text: 'Don\'t change your operating rhythm under pressure. Risks missing problems elsewhere.', behavior: 'Analytical', kpis: { revenue: 0, margin: 0.5, labor: 0, csat: -1, engagement: 0 } }
          ]
        },
        {
          id: 'r3d5',
          prompt: 'You need a revenue recovery strategy across the full district. What\'s your move?',
          options: [
            { id: 'A', label: 'Loyalty Enrollment Push', text: 'All associates ask every customer to enroll in loyalty. Low cost, high volume play.', behavior: 'Customer-Centric', kpis: { revenue: 5000, margin: 0.5, labor: 0.5, csat: 4, engagement: 3 } },
            { id: 'B', label: 'Lapsed Customer Win-Back', text: '$12K campaign targeting lapsed customers in the trade area. Known audience, high conversion.', behavior: 'Revenue Driver', kpis: { revenue: 11000, margin: -1.5, labor: 0, csat: 5, engagement: 2 } },
            { id: 'C', label: 'Premium Service Tier', text: 'Introduce a premium upsell offering at top 3 stores. Higher ATV, requires training investment.', behavior: 'Revenue Driver', kpis: { revenue: 8000, margin: 1.5, labor: 1.0, csat: 6, engagement: 4 } },
            { id: 'D', label: 'Flash Sale Event', text: 'District-wide flash sale on top 10 SKUs. Volume spike, margin sacrifice, burnout risk.', behavior: 'Revenue Driver', kpis: { revenue: 13000, margin: -3.0, labor: 1.5, csat: 3, engagement: -3 } }
          ]
        }
      ]
    },
    {
      id: 4, name: 'The Big Quarter', quarter: 'Q4',
      narrative: 'Holiday season is 6 weeks out — 35% of annual revenue. You have two new SMs in critical stores. Inventory is 8% above plan. Corporate set an aggressive +6% comp target. This is the one that counts.',
      constraints: { budget: '$60K', scheduleFreeze: 'Schedule freeze after week 3', newSMs: '2 new SMs in critical stores' },
      decisions: [
        {
          id: 'r4d1',
          prompt: 'Two new SMs are running critical stores heading into peak. How do you get them ready?',
          options: [
            { id: 'A', label: 'Personal Shadow Visits', text: 'Spend 48 hours with each new SM before peak. Highest-touch, highest cost to your calendar.', behavior: 'People Developer', kpis: { revenue: 5000, margin: 0, labor: 0, csat: 4, engagement: 10 } },
            { id: 'B', label: 'Veteran SM Buddy System', text: 'Pair each new SM with a veteran peer for holiday coaching. Peer learning, high engagement for both.', behavior: 'People Developer', kpis: { revenue: 4000, margin: 0, labor: 0.5, csat: 3, engagement: 9 } },
            { id: 'C', label: 'Pre-Holiday SM Bootcamp', text: '3-day intensive SM readiness bootcamp. $8K, structured, repeatable for future years.', behavior: 'Accountability Driver', kpis: { revenue: 6000, margin: -1.0, labor: 0.5, csat: 4, engagement: 7 } },
            { id: 'D', label: 'Simplified Operating Plans', text: 'Reduce decision complexity for new SMs — scripted playbooks for peak. Lower ceiling, lower floor.', behavior: 'Analytical', kpis: { revenue: 3000, margin: 0.5, labor: -0.5, csat: 2, engagement: 3 } }
          ]
        },
        {
          id: 'r4d2',
          prompt: 'Holiday peak requires additional staffing. How do you build your labor model?',
          options: [
            { id: 'A', label: 'Over-Staff by 10%', text: 'Maximum coverage across all stores. Highest labor cost, lowest service risk.', behavior: 'Customer-Centric', kpis: { revenue: 10000, margin: -2.5, labor: 3.0, csat: 8, engagement: 2 } },
            { id: 'B', label: 'Float Pool Model', text: '8 cross-trained associates move between stores as needed. Flexibility premium, coordination overhead.', behavior: 'Analytical', kpis: { revenue: 8000, margin: -1.0, labor: 1.5, csat: 6, engagement: 5 } },
            { id: 'C', label: 'Seasonal Help for Top 4 Only', text: 'Hire seasonal associates only for your four highest-volume stores. Conservative, uneven coverage.', behavior: 'Cost-Focused', kpis: { revenue: 6000, margin: 0, labor: 1.0, csat: 3, engagement: 1 } },
            { id: 'D', label: 'Rehire Former Associates', text: 'Call back known quantities — former associates. Faster, cheaper, culturally familiar.', behavior: 'Cost-Focused', kpis: { revenue: 7000, margin: -0.5, labor: 0.8, csat: 5, engagement: 6 } }
          ]
        },
        {
          id: 'r4d3',
          prompt: 'Inventory is 8% above plan heading into holiday. How do you manage it?',
          options: [
            { id: 'A', label: 'Early Holiday Promo Event', text: 'Run a promotional event 3 weeks before peak to move inventory. $10K marketing, margin impact.', behavior: 'Revenue Driver', kpis: { revenue: 15000, margin: -2.0, labor: 1.0, csat: 5, engagement: 3 } },
            { id: 'B', label: 'Concentrate at High-Velocity Stores', text: 'Shift inventory to your highest-traffic locations. Smart allocation, logistics coordination needed.', behavior: 'Analytical', kpis: { revenue: 10000, margin: 0.5, labor: 0.5, csat: 3, engagement: 2 } },
            { id: 'C', label: 'Clearance Sections at Every Store', text: 'Liquidate slow movers before peak to make room and generate cash. Margin hit, clean floor.', behavior: 'Cost-Focused', kpis: { revenue: 8000, margin: -1.5, labor: 0.5, csat: 2, engagement: 0 } },
            { id: 'D', label: 'Hold Inventory', text: 'Trust peak traffic to absorb excess. No promotional cost, risk of end-of-season overstock.', behavior: 'Analytical', kpis: { revenue: 5000, margin: 1.5, labor: 0, csat: 0, engagement: 0 } }
          ]
        },
        {
          id: 'r4d4',
          prompt: 'Corporate set a +6% comp target. How do you structure your push?',
          options: [
            { id: 'A', label: 'Stretch Store Targets', text: 'Set individual store targets above +6% — some stores get +8–10% goals. High urgency, risks burnout.', behavior: 'Accountability Driver', kpis: { revenue: 12000, margin: 0.5, labor: 0.5, csat: 2, engagement: -5 } },
            { id: 'B', label: 'District Sales Contest', text: '$10K prize pool with a daily leaderboard. Associates love it — high engagement, competitive energy.', behavior: 'Revenue Driver', kpis: { revenue: 14000, margin: -1.5, labor: 0.5, csat: 4, engagement: 10 } },
            { id: 'C', label: 'Disproportionate Top-Store Investment', text: 'Focus energy, visits, and resources on top 3 revenue stores. Math-driven, feels unfair to others.', behavior: 'Revenue Driver', kpis: { revenue: 11000, margin: 1.0, labor: 0, csat: 3, engagement: 1 } },
            { id: 'D', label: 'Customer Count Initiative', text: 'Focus on traffic conversion rather than ATV — volume play over premium play.', behavior: 'Customer-Centric', kpis: { revenue: 9000, margin: 0, labor: 1.0, csat: 6, engagement: 4 } }
          ]
        },
        {
          id: 'r4d5',
          prompt: 'Peak is going to be relentless. How do you protect your team through it?',
          options: [
            { id: 'A', label: 'Weekly SM Check-Ins', text: 'Schedule weekly morale check-ins with all SMs through peak. Protects culture, costs DM time.', behavior: 'People Developer', kpis: { revenue: 2000, margin: 0, labor: 0, csat: 2, engagement: 9 } },
            { id: 'B', label: 'Mid-Peak Reset Day', text: 'Close early one Sunday for a district team celebration. Bold culture move, one-day revenue loss.', behavior: 'People Developer', kpis: { revenue: -3000, margin: 0.5, labor: -0.5, csat: 1, engagement: 12 } },
            { id: 'C', label: 'District Care Package', text: 'Send branded gear + snacks + personal note to every store team. $6K, visible, memorable.', behavior: 'People Developer', kpis: { revenue: 1000, margin: -0.5, labor: 0, csat: 1, engagement: 8 } },
            { id: 'D', label: 'Communicate Confidence & Step Back', text: 'Tell the team you believe in them and let them operate. Zero cost, high trust signal.', behavior: 'People Developer', kpis: { revenue: 3000, margin: 0, labor: 0, csat: 1, engagement: 5 } }
          ]
        }
      ]
    }
  ]
};

// ============================================================
// 5. DEBRIEF PROFILES
// ============================================================
const PROFILES = {
  'Revenue Driver': {
    headline: 'Revenue Driver',
    summary: 'You consistently made bold commercial bets. You moved the revenue needle — and sometimes the margin needle in the wrong direction. Your district felt the energy of your ambition.',
    reflection: 'When does revenue focus become short-termism? How did your team experience the pace of your commercial decisions — as energizing or exhausting?',
    convos: [
      'Think of a time in real life when you made a revenue call that created an unintended consequence elsewhere. What did you learn?',
      'What\'s your process for deciding when to push hard on revenue vs. protect the team or the margin?'
    ]
  },
  'People Developer': {
    headline: 'People Developer',
    summary: 'You invested heavily in people — coaching, culture, and communication. Your engagement scores likely led the district. You built something durable.',
    reflection: 'Did people investment always translate to business results? What would you do differently to connect people decisions to commercial outcomes faster?',
    convos: [
      'How do you measure the ROI of investing in your people — beyond engagement scores?',
      'Describe a time when a people investment paid off commercially. What made it work?'
    ]
  },
  'Customer-Centric': {
    headline: 'Customer-Centric Leader',
    summary: 'Service experience drove your decisions. Your CSAT is likely your strongest KPI. You built loyalty through action, not words.',
    reflection: 'How did you balance customer investment with cost discipline? Where did customer focus serve the business — and where did it cost you?',
    convos: [
      'What\'s your mental model for prioritizing customer experience when it conflicts with cost targets?',
      'How do you build a customer-first culture when you\'re not in the stores every day?'
    ]
  },
  'Cost-Focused': {
    headline: 'Cost-Focused Operator',
    summary: 'You protected the margin. Your labor line is likely clean. You made every dollar count — and sometimes that came at a cost to your team.',
    reflection: 'What did constraint-first leadership cost you in team energy and customer experience? When is frugality a strength vs. a liability?',
    convos: [
      'When you\'ve had to cut costs in real life, how did you communicate it to maintain team trust?',
      'What\'s the difference between being cost-disciplined and being under-invested in your people?'
    ]
  },
  'Accountability Driver': {
    headline: 'Accountability Driver',
    summary: 'You set standards and held them. Structure and compliance drove your choices. You created clarity — and sometimes pressure.',
    reflection: 'How did your team experience that accountability — as clarity or as pressure? What does high-standard leadership look like when trust is also high?',
    convos: [
      'How do you differentiate accountability from micromanagement when leading a large district?',
      'Describe how you set performance standards in a way that brings people with you rather than creating fear.'
    ]
  },
  'Analytical': {
    headline: 'Analytical Leader',
    summary: 'You gathered data before acting. You resisted impulse decisions. Your choices were measured — sometimes at the cost of speed.',
    reflection: 'In a fast-moving district, how do you know when "gather more data" is wisdom vs. avoidance? What\'s your trigger for acting decisively?',
    convos: [
      'Describe a situation where slowing down to analyze first made the right difference. Now describe one where it cost you.',
      'How do you balance analytical rigor with the need to move quickly in retail operations?'
    ]
  }
};

// ============================================================
// 6. STATE
// ============================================================
const ROUND_DURATION_SECONDS = 10 * 60; // 10 minutes per round

const STATE = {
  playerName: '',
  currentRound: 0,
  currentDecision: 0,
  currentPanel: null,
  phase: 'deciding',
  chatQuestionIndex: 0,
  chatSelectedOption: null,
  chatCorrectCount: 0,
  kpis: { revenue: 100000, margin: 22, labor: 28, csat: 72, engagement: 68 },
  kpiHistory: [],
  decisions: [],
  chatResults: [],
  score: 0,
  roundScores: [],
  bonuses: [],
  panelCompletion: {},
  participants: [],
  timerSeconds: ROUND_DURATION_SECONDS,
  timerInterval: null
};

// Nav structure per round
const NAV_STEPS = ['rdo-chat', 'store-review', 'financial', 'decisions'];
const NAV_LABELS = {
  'rdo-chat':     { title: 'RDO Chat',            sub: 'Coaching from your RDO' },
  'store-review': { title: 'Store Review',         sub: 'Review your portfolio' },
  'financial':    { title: 'Financial Analysis',   sub: 'Review the P&L' },
  'decisions':    { title: 'District Decisions',   sub: 'Make your moves' }
};

// ============================================================
// 7. KPI ENGINE
// ============================================================
function applyVariance(delta) {
  const factor = 0.92 + Math.random() * 0.16;
  return typeof delta === 'number' ? delta * factor : delta;
}

function applyDecisionKPIs(option) {
  const raw = option.kpis;
  const varied = {
    revenue:    Math.round(applyVariance(raw.revenue)),
    margin:     parseFloat(applyVariance(raw.margin).toFixed(1)),
    labor:      parseFloat(applyVariance(raw.labor).toFixed(1)),
    csat:       Math.round(applyVariance(raw.csat)),
    engagement: Math.round(applyVariance(raw.engagement))
  };
  STATE.kpis.revenue    += varied.revenue;
  STATE.kpis.margin      = clamp(STATE.kpis.margin + varied.margin, 0, 60);
  STATE.kpis.labor       = clamp(STATE.kpis.labor + varied.labor, 0, 60);
  STATE.kpis.csat        = clamp(STATE.kpis.csat + varied.csat, 0, 100);
  STATE.kpis.engagement  = clamp(STATE.kpis.engagement + varied.engagement, 0, 100);
  return varied;
}

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

function getVarianceFlavor(varied, raw) {
  const r = raw.revenue !== 0 ? varied.revenue / raw.revenue : 1;
  if (r > 1.05) return 'Market conditions worked in your favor this period.';
  if (r < 0.95) return 'A competitor counter-move softened the impact.';
  return 'Results landed close to expectations.';
}

function formatKPI(key, val) {
  if (key === 'revenue') return '$' + (val / 1000).toFixed(0) + 'K';
  if (key === 'margin' || key === 'labor') return val.toFixed(1) + '%';
  return Math.round(val);
}

function formatDelta(key, val) {
  if (val === 0) return '—';
  const sign = val > 0 ? '+' : '';
  if (key === 'revenue') return sign + '$' + Math.abs(Math.round(val / 1000)) + 'K';
  if (key === 'margin' || key === 'labor') return sign + Math.abs(val).toFixed(1) + '%';
  return sign + Math.round(val);
}

// ============================================================
// 8. SCORING ENGINE
// ============================================================
function calculateDecisionScore(varied) {
  let base = 0;
  base += (varied.revenue / 1000) * 10;
  base += varied.margin * 15;
  base -= varied.labor * 10;
  base += varied.csat * 5;
  base += varied.engagement * 3;
  if (STATE.kpis.csat < 60)       base *= 0.85;
  if (STATE.kpis.engagement < 55) base *= 0.90;
  if (STATE.kpis.margin < 18)     base *= 0.80;
  return Math.round(base);
}

function calculateBonuses() {
  const bonuses = [];
  const uniqueB = new Set(STATE.decisions.map(d => d.behavior));
  if (uniqueB.size >= 3) bonuses.push({ label: 'Balanced Leader', points: 300 });
  const counts = {};
  STATE.decisions.forEach(d => { counts[d.behavior] = (counts[d.behavior] || 0) + 1; });
  if (Math.max(...Object.values(counts)) >= 4) bonuses.push({ label: 'Consistency', points: 200 });
  return bonuses;
}

function getScoreBand(score) {
  return SCORE_BANDS.find(b => score >= b.min) || SCORE_BANDS[SCORE_BANDS.length - 1];
}

function updateScoreDisplay() {
  const band = getScoreBand(STATE.score);
  document.getElementById('sidebar-score').textContent = STATE.score;
  document.getElementById('sidebar-band').textContent = band.label;
  document.getElementById('sidebar-band').style.color = band.color;
}

// ============================================================
// 9. DEBRIEF ENGINE
// ============================================================
function buildDebriefProfile() {
  const tally = {};
  STATE.decisions.forEach(d => { tally[d.behavior] = (tally[d.behavior] || 0) + 1; });
  const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  const primary = sorted[0] ? sorted[0][0] : 'People Developer';
  const profile = PROFILES[primary] || PROFILES['People Developer'];

  const insights = [];
  if ((tally['People Developer'] || 0) >= 4 && STATE.kpis.engagement > 75)
    insights.push('Your heavy people investment paid off — engagement finished above 75.');
  if ((tally['Revenue Driver'] || 0) >= 4 && STATE.kpis.margin < 20)
    insights.push('Your revenue-first bets came with a margin cost — final margin finished below 20%.');
  if ((tally['Cost-Focused'] || 0) >= 3 && STATE.kpis.engagement < 65)
    insights.push('Consistent cost discipline correlated with below-average engagement. Watch that connection.');
  if ((tally['Customer-Centric'] || 0) >= 4 && STATE.kpis.csat > 80)
    insights.push('Customer-first decisions lifted CSAT above 80 — one of your strongest finishing KPIs.');
  if (insights.length === 0)
    insights.push('Your decisions spanned multiple priorities — a versatile approach that avoids overindexing on any single lever.');

  return { tally, sorted, primary, profile, insights };
}

// ============================================================
// 10. MOCK PARTICIPANTS (Facilitator)
// ============================================================
function generateMockParticipants() {
  const names = ['Alex R.','Jordan M.','Casey T.','Sam L.','Morgan K.','Riley N.','Drew P.','Quinn B.','Avery S.','Blake H.'];
  const behaviorKeys = Object.keys(BEHAVIORS);
  STATE.participants = names.map((name, i) => ({
    name, id: i,
    score: Math.floor(Math.random() * 1800) + 400,
    behavior: behaviorKeys[Math.floor(Math.random() * behaviorKeys.length)],
    status: Math.random() > 0.4 ? 'decided' : 'waiting',
    lastChoice: ['A','B','C','D'][Math.floor(Math.random() * 4)]
  }));
}

// ============================================================
// 11. NAVIGATION & SCREEN CONTROL
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => { s.classList.remove('active'); s.style.display = 'none'; });
  const el = document.getElementById('screen-' + id);
  if (el) { el.style.display = 'flex'; el.classList.add('active'); }
}

function showPanel(panelId) {
  document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
  const el = document.getElementById('panel-' + panelId);
  if (el) el.classList.remove('hidden');
  STATE.currentPanel = panelId;

  // Mark toolbar active
  document.querySelectorAll('.toolbar-btn').forEach(b => b.classList.remove('active'));
  const tbBtn = document.querySelector(`.toolbar-btn[data-panel="${panelId}"]`);
  if (tbBtn) tbBtn.classList.add('active');

  // Update sidebar nav active state
  renderSidebarNav();
}

function renderSidebarNav() {
  const round = GAME_DATA.rounds[STATE.currentRound];
  const nav = document.getElementById('sidebar-nav');
  if (!nav || !round) return;

  nav.innerHTML = '';
  const key = `r${round.id}`;

  NAV_STEPS.forEach((step, idx) => {
    const meta = NAV_LABELS[step];
    const completed = STATE.panelCompletion[`${key}-${step}`];
    const isActive = STATE.currentPanel === step;
    const isDecisions = step === 'decisions';

    const item = document.createElement('div');
    item.className = 'nav-item' + (isActive ? ' active' : '') + (completed ? ' completed' : '');

    let actionHtml = '';
    if (isActive && !completed) {
      actionHtml = `<div class="nav-item-action"><button class="btn-go" data-goto="${step}">Go →</button></div>`;
    }

    let subText = meta.sub;
    if (isDecisions && !completed) {
      const done = STATE.decisions.filter(d => d.roundId === round.id).length;
      subText = `${done} of ${round.decisions.length} decisions made`;
    }

    item.innerHTML = `
      <div class="nav-item-check"></div>
      <div class="nav-item-body">
        <div class="nav-item-title">${meta.title}</div>
        <div class="nav-item-sub">${subText}</div>
        ${actionHtml}
      </div>`;

    item.addEventListener('click', () => {
      if (step === 'decisions') {
        showPanel('decisions');
        renderDecisions();
      } else if (step === 'store-review') {
        showPanel('store-review');
        renderStoreReview();
      } else if (step === 'financial') {
        showPanel('financial');
        renderFinancial();
      } else if (step === 'rdo-chat') {
        showPanel('rdo-chat');
        renderRDOChat();
      }
    });

    nav.appendChild(item);
  });

  // Progress bar
  const completed = NAV_STEPS.filter(s => STATE.panelCompletion[`${key}-${s}`]).length;
  const pct = (completed / NAV_STEPS.length) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-steps').textContent = completed + ' / ' + NAV_STEPS.length;
}

function markPanelComplete(panelId) {
  const round = GAME_DATA.rounds[STATE.currentRound];
  const key = `r${round.id}-${panelId}`;
  STATE.panelCompletion[key] = true;
  renderSidebarNav();
}

function updateRoundHeader() {
  const round = GAME_DATA.rounds[STATE.currentRound];
  if (!round) return;
  document.getElementById('round-badge').textContent = 'Round ' + round.id;
  document.getElementById('progress-label').textContent = round.quarter;
  document.getElementById('sidebar-quarter').textContent = round.quarter;
  document.getElementById('sidebar-round-name').textContent = round.name;
}

// ============================================================
// 12. STORE REVIEW
// ============================================================
function renderStoreReview() {
  const list = document.getElementById('store-list');
  const detail = document.getElementById('store-detail');
  list.innerHTML = '';

  STORES.forEach((store, i) => {
    const card = document.createElement('div');
    card.className = 'store-card' + (i === 0 ? ' selected' : '');
    card.innerHTML = `
      <div class="store-card-shape">${storeShapeSVG(store.color)}</div>
      <div class="store-card-info">
        <div class="store-card-name">${store.name}</div>
        <div class="store-card-metrics">
          <div class="store-metric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> Store Contribution <strong>$${store.kpis.contribution}</strong></div>
          <div class="store-metric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg> CSAT <strong>${store.kpis.csat}/5</strong></div>
          <div class="store-metric"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Store Exp <strong>${store.kpis.storeExp}/10</strong></div>
        </div>
      </div>`;
    card.addEventListener('click', () => {
      document.querySelectorAll('.store-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      renderStoreDetail(store);
    });
    list.appendChild(card);
  });

  renderStoreDetail(STORES[0]);
}

function storeShapeSVG(color) {
  return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 4 C18 4 8 16 10 28 C12 40 8 54 22 58 C32 60 42 60 52 56 C60 52 60 40 56 30 C52 18 46 4 32 4Z" fill="${color}" opacity="0.85"/>
  </svg>`;
}

function renderStoreDetail(store) {
  const detail = document.getElementById('store-detail');
  const stars = '★'.repeat(Math.round(store.kpis.csat)) + '☆'.repeat(5 - Math.round(store.kpis.csat));
  detail.innerHTML = `
    <div class="sd-header">
      <div style="font-size:40px">${store.image}</div>
      <div class="sd-header-text">
        <h3>${store.name}</h3>
        <p>${store.performance === 'poor' ? 'Below district average · Needs attention' : 'Above district average · Performing well'}</p>
      </div>
      <div class="sd-view-tabs">
        <button class="sd-view-tab active">Profile</button>
        <button class="sd-view-tab">P&amp;L</button>
      </div>
    </div>
    <div class="sd-body">
      <div class="sd-sm-row">
        <div class="sd-sm-avatar">${store.smEmoji}</div>
        <div class="sd-sm-info">
          <h4>${store.smName}</h4>
          <div class="sd-sm-role">Store Manager</div>
          <p>${store.smBio}</p>
        </div>
      </div>

      <div class="sd-section">
        <div class="sd-section-header"><h4>People</h4><span class="sd-section-toggle">+</span></div>
        <div class="sd-section-body">
          ${sdRow('Manager Capability', store.kpis.managerCapability + '/10')}
          ${sdRow('Team Capability', store.kpis.teamCapability + '/10')}
          ${sdRow('Team Engagement', store.kpis.teamEngagement + '%')}
        </div>
        <div class="sd-total-row"><span>People Performance</span><span>${((store.kpis.managerCapability + store.kpis.teamCapability) / 2).toFixed(1)}/10</span></div>
      </div>

      <div class="sd-section">
        <div class="sd-section-header"><h4>CSAT</h4><span class="sd-section-toggle">+</span></div>
        <div class="sd-section-body">
          ${sdRow('Customer Satisfaction', `<span class="star-rating">${stars}</span>`)}
        </div>
      </div>

      <div class="sd-section">
        <div class="sd-section-header"><h4>Financial</h4><span class="sd-section-toggle">+</span></div>
        <div class="sd-section-body">
          ${sdRow('Revenue', '$' + store.kpis.revenue)}
          ${sdRow('Promotion Score', store.kpis.promotion + '/10')}
          ${sdRow('Stock Availability', store.kpis.stockAvail + '%')}
          ${sdRow('Store Condition', store.kpis.storeCondition + '%')}
        </div>
        <div class="sd-total-row"><span>Store Experience</span><span>${store.kpis.storeExp}/10</span></div>
      </div>
    </div>`;
}

function sdRow(label, val) {
  return `<div class="sd-metric-row"><span class="sd-metric-label">${label}</span><span class="sd-metric-value">${val}</span></div>`;
}

// ============================================================
// 13. FINANCIAL P&L
// ============================================================
const PL_ROWS = [
  { label: 'Fuel Revenue',    key: 'fuelRev',   group: 'revenue' },
  { label: 'Merch Revenue',   key: 'merchRev',  group: 'revenue' },
  { label: 'Food Revenue',    key: 'foodRev',   group: 'revenue' },
  { label: 'Total Revenue',   key: 'totalRev',  group: 'total' },
  { label: 'Fuel COGS',       key: 'fuelCOGS',  group: 'cogs' },
  { label: 'Merch COGS',      key: 'merchCOGS', group: 'cogs' },
  { label: 'Food COGS',       key: 'foodCOGS',  group: 'cogs' },
  { label: 'Total COGS',      key: 'totalCOGS', group: 'total' },
  { label: 'Total Margin',    key: 'margin',    group: 'highlight' },
  { label: 'Labor',           key: 'labor',     group: 'expense' },
  { label: 'Utilities',       key: 'utilities', group: 'expense' },
  { label: 'Rent',            key: 'rent',      group: 'expense' },
  { label: 'Repairs & Maint.',key: 'repairs',   group: 'expense' },
  { label: 'Net Profit',      key: 'netProfit', group: 'highlight' }
];

function genPLData(seed, multiplier) {
  const base = {
    fuelRev: Math.round(800 * multiplier + seed * 12),
    merchRev: Math.round(250 * multiplier + seed * 8),
    foodRev:  Math.round(40 * multiplier + seed * 3),
    fuelCOGS: Math.round(700 * multiplier + seed * 10),
    merchCOGS:Math.round(190 * multiplier + seed * 6),
    foodCOGS: Math.round(30 * multiplier + seed * 2),
    labor:    Math.round(55 * multiplier + seed * 4),
    utilities:Math.round(14 * multiplier + seed),
    rent:     Math.round(3 * multiplier),
    repairs:  Math.round(24 * multiplier + seed)
  };
  base.totalRev  = base.fuelRev + base.merchRev + base.foodRev;
  base.totalCOGS = base.fuelCOGS + base.merchCOGS + base.foodCOGS;
  base.margin    = base.totalRev - base.totalCOGS;
  base.netProfit = base.margin - base.labor - base.utilities - base.rent - base.repairs;
  return base;
}

function renderFinancial() {
  const round = GAME_DATA.rounds[STATE.currentRound];
  document.getElementById('fin-period-label').textContent = 'Period ' + round.id;

  // Highlights
  const highlights = [
    { num: 1, text: 'Review Total Revenue trend across all stores' },
    { num: 2, text: 'Compare Labor % vs Margin for each location' },
    { num: 3, text: 'Identify the biggest gap between periods' }
  ];
  document.getElementById('fin-highlights').innerHTML = highlights.map(h =>
    `<div class="fin-highlight-item"><span class="fin-highlight-num">${h.num}</span>${h.text}</div>`
  ).join('');

  // Tabs
  document.querySelectorAll('.pl-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.pl-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderPLTable(tab.dataset.store);
    });
  });
  renderPLTable('district');
}

function renderPLTable(storeId) {
  const prevData = genPLData(storeId === 'district' ? 10 : storeId.charCodeAt(0), storeId === 'district' ? 4 : 1);
  const curData  = genPLData(storeId === 'district' ? 10 : storeId.charCodeAt(0), storeId === 'district' ? 3.8 : 0.92);
  const months = ['Jul', 'Aug', 'Sep'];

  const rows = PL_ROWS.map(row => {
    const prev = prevData[row.key];
    const cur  = curData[row.key];
    const delta = cur - prev;
    const deltaClass = delta > 0 ? 'pos' : delta < 0 ? 'neg' : 'neutral';
    const arrow = delta > 0 ? '↑' : delta < 0 ? '↓' : '=';

    let trClass = '';
    if (row.group === 'total') trClass = 'pl-row-total';
    if (row.group === 'highlight') trClass = 'pl-row-highlight';

    return `<tr class="${trClass}">
      <td>${row.label}</td>
      <td>$${prev}</td>
      <td><span class="pl-delta ${deltaClass}">${arrow} ${Math.abs(delta) > 0 ? '-$' + Math.abs(delta) : '—'}</span></td>
      <td>$${cur}</td>
      <td><input class="pl-cur-input" type="text" placeholder="$${Math.round(cur * 1.03)}" /></td>
    </tr>`;
  }).join('');

  document.getElementById('pl-table-wrap').innerHTML = `
    <table class="pl-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>${months[0]}</th>
          <th>${months[1]}</th>
          <th>${months[1]}</th>
          <th class="col-cur">${months[2]}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

// ============================================================
// 14. RDO CHAT
// ============================================================
function renderRDOChat() {
  const round = GAME_DATA.rounds[STATE.currentRound];
  const chatData = RDO_CHATS[STATE.currentRound];
  if (!chatData) { markPanelComplete('rdo-chat'); showPanel('store-review'); renderStoreReview(); return; }

  STATE.chatQuestionIndex = 0;
  STATE.chatSelectedOption = null;
  STATE.chatResults = [];

  const msgs = document.getElementById('chat-messages');
  const choices = document.getElementById('chat-choices');
  msgs.innerHTML = '';
  choices.innerHTML = '';
  document.getElementById('btn-send').classList.add('hidden');
  document.getElementById('btn-chat-continue').classList.add('hidden');

  // Update MI tracker
  renderMITracker(chatData);

  // Intro message
  appendChatBubble('rdo', chatData.rdoName, chatData.intro);

  setTimeout(() => askChatQuestion(chatData, 0), 600);
}

function appendChatBubble(type, name, text) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  const initial = name ? name.charAt(0).toUpperCase() : 'P';
  div.innerHTML = `
    <div class="chat-avatar ${type}">${initial}</div>
    <div>
      <div class="chat-msg-header">${name}</div>
      <div class="chat-bubble">${text}</div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function askChatQuestion(chatData, qIdx) {
  if (qIdx >= chatData.questions.length) {
    endRDOChat(chatData);
    return;
  }
  const q = chatData.questions[qIdx];
  STATE.chatQuestionIndex = qIdx;
  STATE.chatSelectedOption = null;

  document.getElementById('mi-question-label').textContent = `Question ${qIdx + 1}/${chatData.questions.length}`;
  document.getElementById('mi-bar').style.width = ((qIdx / chatData.questions.length) * 100) + '%';

  appendChatBubble('rdo', chatData.rdoName, q.q);

  const choices = document.getElementById('chat-choices');
  choices.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectChatOption(chatData, qIdx, i, btn));
    choices.appendChild(btn);
  });

  const sendBtn = document.getElementById('btn-send');
  sendBtn.classList.remove('hidden');
  sendBtn.onclick = () => sendChatAnswer(chatData, qIdx);
}

function selectChatOption(chatData, qIdx, optIdx, btn) {
  document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  STATE.chatSelectedOption = optIdx;
}

function sendChatAnswer(chatData, qIdx) {
  if (STATE.chatSelectedOption === null) return;
  const q = chatData.questions[qIdx];
  const selected = STATE.chatSelectedOption;
  const isCorrect = selected === q.correct;

  document.querySelectorAll('.choice-btn').forEach((b, i) => {
    if (i === q.correct) b.classList.add('correct');
    else if (i === selected && !isCorrect) b.classList.add('wrong');
  });

  appendChatBubble('player', STATE.playerName || 'You', q.options[selected]);
  setTimeout(() => {
    appendChatBubble('rdo', chatData.rdoName, q.explanation);
    STATE.chatResults.push({ correct: isCorrect });
    updateMITracker(qIdx, isCorrect);

    if (isCorrect) STATE.chatCorrectCount++;

    setTimeout(() => {
      document.getElementById('btn-send').classList.add('hidden');
      askChatQuestion(chatData, qIdx + 1);
    }, 1000);
  }, 400);
}

function endRDOChat(chatData) {
  const choices = document.getElementById('chat-choices');
  choices.innerHTML = '';
  document.getElementById('btn-send').classList.add('hidden');
  document.getElementById('mi-bar').style.width = '100%';

  const correct = STATE.chatResults.filter(r => r.correct).length;
  const capScore = (7.0 + correct * 0.5).toFixed(1);
  document.getElementById('mi-score').textContent = capScore + '/10';

  appendChatBubble('rdo', chatData.rdoName, `Great conversation. You answered ${correct} of ${chatData.questions.length} correctly. Manager Capability: ${capScore}/10. Now go make your moves — I'll check in next quarter.`);
  document.getElementById('btn-chat-continue').classList.remove('hidden');
}

function renderMITracker(chatData) {
  const container = document.getElementById('mi-questions');
  container.innerHTML = '';
  chatData.questions.forEach((q, i) => {
    const row = document.createElement('div');
    row.className = 'mi-q-row';
    row.id = `mi-q-${i}`;
    row.innerHTML = `<span>Question ${i + 1}</span><span class="mi-q-score pending" id="mi-score-${i}"></span>`;
    container.appendChild(row);
  });
}

function updateMITracker(qIdx, isCorrect) {
  const el = document.getElementById(`mi-score-${qIdx}`);
  if (el) {
    el.textContent = isCorrect ? '+0.5' : '—';
    el.className = 'mi-q-score ' + (isCorrect ? 'correct' : 'pending');
  }
}

// ============================================================
// 15. DISTRICT DECISIONS
// ============================================================
function renderDecisions() {
  const round = GAME_DATA.rounds[STATE.currentRound];
  const dIdx  = STATE.decisions.filter(d => d.roundId === round.id).length;

  if (dIdx >= round.decisions.length) {
    endRound();
    return;
  }

  STATE.currentDecision = dIdx;
  const decision = round.decisions[dIdx];

  // Scenario (only show once per round)
  document.getElementById('decision-scenario').textContent = round.narrative;

  // Constraints
  const con = round.constraints;
  const conItems = Object.values(con).map(v =>
    `<span class="constraint-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${v}</span>`
  ).join('');
  document.getElementById('decision-constraints').innerHTML = conItems;

  document.getElementById('decision-prompt').textContent = `Decision ${dIdx + 1} of ${round.decisions.length}: ${decision.prompt}`;

  // Cards
  const cardsEl = document.getElementById('decision-cards');
  cardsEl.innerHTML = '';
  decision.options.forEach((opt, i) => {
    const card = document.createElement('div');
    card.className = 'decision-card';
    card.style.animationDelay = (i * 0.08) + 's';
    card.innerHTML = `
      <div class="dc-option">${opt.id}</div>
      <div class="dc-title">${opt.label}</div>
      <div class="dc-text">${opt.text}</div>`;
    card.addEventListener('click', () => selectDecision(round, decision, opt));
    cardsEl.appendChild(card);
  });

  // Hide overlays
  document.getElementById('feedback-overlay').classList.add('hidden');
  document.getElementById('round-summary').classList.add('hidden');

  updateProgressBar(round, dIdx);
}

function updateProgressBar(round, dIdx) {
  const pct = (dIdx / round.decisions.length) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-steps').textContent = dIdx + ' / ' + round.decisions.length;
}

function selectDecision(round, decision, option) {
  // Highlight selected card
  document.querySelectorAll('.decision-card').forEach(c => c.classList.remove('selected'));
  event.currentTarget && event.currentTarget.classList.add('selected');

  const varied = applyDecisionKPIs(option);
  const score  = calculateDecisionScore(varied);
  STATE.score += score;
  STATE.roundScores.push(score);

  STATE.decisions.push({
    roundId: round.id,
    decisionId: decision.id,
    optionId: option.id,
    behavior: option.behavior,
    kpiDeltas: varied,
    score
  });

  if (STATE.kpis.revenue > 130000 && !STATE.bonuses.find(b => b.label === 'Breakout Revenue')) {
    STATE.bonuses.push({ label: 'Breakout Revenue', points: 200 });
    STATE.score += 200;
  }

  updateScoreDisplay();
  showFeedback(option, varied);
}

function showFeedback(option, varied) {
  const beh = BEHAVIORS[option.behavior] || { color: '#6B7280' };
  const flavor = getVarianceFlavor(varied, option.kpis);
  const kpiKeys = ['revenue','margin','labor','csat','engagement'];
  const kpiNames = ['Revenue','Margin','Labor','CSAT','Engage'];

  document.getElementById('fb-option-label').textContent = option.label;
  document.getElementById('fb-behavior-badge').textContent = option.behavior;
  document.getElementById('fb-behavior-badge').style.background = beh.color;
  document.getElementById('fb-flavor').textContent = option.text;
  document.getElementById('fb-variance').textContent = '📊 ' + flavor;

  const kpisEl = document.getElementById('fb-kpis');
  kpisEl.innerHTML = kpiKeys.map((k, i) => {
    const v = varied[k];
    const cls = k === 'labor' ? (v < 0 ? 'pos' : v > 0 ? 'neg' : 'neutral') : (v > 0 ? 'pos' : v < 0 ? 'neg' : 'neutral');
    const formatted = formatDelta(k, v);
    return `<div class="fb-kpi-item">
      <div class="fb-kpi-label">${kpiNames[i]}</div>
      <div class="fb-kpi-delta ${cls}">${formatted}</div>
    </div>`;
  }).join('');

  const round = GAME_DATA.rounds[STATE.currentRound];
  const dIdx = STATE.decisions.filter(d => d.roundId === round.id).length;
  const decisionScore = STATE.roundScores[STATE.roundScores.length - 1];
  document.getElementById('fb-score').textContent = (decisionScore > 0 ? '+' : '') + decisionScore + ' pts';

  document.getElementById('feedback-overlay').classList.remove('hidden');

  document.getElementById('btn-next-decision').onclick = () => {
    document.getElementById('feedback-overlay').classList.add('hidden');
    const curRound = GAME_DATA.rounds[STATE.currentRound];
    const done = STATE.decisions.filter(d => d.roundId === curRound.id).length;
    if (done >= curRound.decisions.length) {
      endRound();
    } else {
      renderDecisions();
    }
  };
}

function endRound() {
  stopRoundTimer();
  markPanelComplete('decisions');
  const round = GAME_DATA.rounds[STATE.currentRound];
  STATE.kpiHistory.push({ ...STATE.kpis });

  // Check District Hero bonus
  const roundDecisions = STATE.decisions.filter(d => d.roundId === round.id);
  const allPositive = roundDecisions.every(d =>
    d.kpiDeltas.revenue >= 0 && d.kpiDeltas.csat >= 0 && d.kpiDeltas.engagement >= 0
  );
  if (allPositive && !STATE.bonuses.find(b => b.label === 'District Hero')) {
    STATE.bonuses.push({ label: 'District Hero', points: 500 });
    STATE.score += 500;
    updateScoreDisplay();
  }

  showRoundSummary(round);
}

function showRoundSummary(round) {
  document.getElementById('feedback-overlay').classList.add('hidden');
  const rs = document.getElementById('round-summary');
  rs.classList.remove('hidden');

  document.getElementById('rs-quarter').textContent = round.quarter + ' — ' + round.name;

  const kpiKeys = ['revenue','margin','labor','csat','engagement'];
  const kpiNames = ['Revenue','Margin %','Labor %','CSAT','Engage'];
  document.getElementById('rs-kpis').innerHTML = kpiKeys.map((k, i) => `
    <div class="rs-kpi">
      <div class="rs-kpi-label">${kpiNames[i]}</div>
      <div class="rs-kpi-val">${formatKPI(k, STATE.kpis[k])}</div>
    </div>`).join('');

  const roundBonuses = STATE.bonuses.filter(b => {
    const idx = STATE.bonuses.indexOf(b);
    return idx >= (STATE.currentRound * 2);
  });
  document.getElementById('rs-bonuses').innerHTML = roundBonuses.map(b =>
    `<span class="rs-bonus-pill">⭐ ${b.label} +${b.points}</span>`
  ).join('') || '';

  const roundScore = STATE.roundScores.slice(-round.decisions.length).reduce((a, b) => a + b, 0);
  document.getElementById('rs-score').textContent = roundScore + ' pts';

  document.getElementById('btn-next-round').onclick = advanceRound;
}

function advanceRound() {
  document.getElementById('round-summary').classList.add('hidden');
  STATE.currentRound++;

  if (STATE.currentRound >= GAME_DATA.rounds.length) {
    showDebrief();
    return;
  }

  updateRoundHeader();
  renderSidebarNav();
  STATE.currentDecision = 0;
  showPanel('rdo-chat');
  renderRDOChat();
  updateScoreDisplay();
  startRoundTimer();
}

// ============================================================
// 16. KPI MAP
// ============================================================
function renderKPIMap() {
  const canvas = document.getElementById('kpi-map-canvas');
  const W = canvas.clientWidth || 700;
  const H = canvas.clientHeight || 400;

  const nodes = [
    { id: 'staffing',    label: 'Staffing',        sub: 'Decisions',       x: 0.08, y: 0.25, color: '#4B5563' },
    { id: 'training',    label: 'Training &',       sub: 'Coaching',        x: 0.08, y: 0.65, color: '#4B5563' },
    { id: 'teamCap',     label: 'Team',             sub: 'Capability',      x: 0.28, y: 0.25, color: '#0EA5E9' },
    { id: 'engagement',  label: 'Team',             sub: 'Engagement',      x: 0.28, y: 0.65, color: '#0EA5E9' },
    { id: 'promotion',   label: 'Promotions',       sub: '& Marketing',     x: 0.08, y: 0.45, color: '#F97316' },
    { id: 'csat',        label: 'Customer',         sub: 'Satisfaction',    x: 0.52, y: 0.35, color: '#8B5CF6' },
    { id: 'revenue',     label: 'Revenue',          sub: '& Comp Sales',    x: 0.75, y: 0.25, color: '#C8102E' },
    { id: 'labor',       label: 'Labor Cost',       sub: '% of Sales',      x: 0.52, y: 0.65, color: '#F59E0B' },
    { id: 'margin',      label: 'Profit',           sub: 'Margin',          x: 0.75, y: 0.65, color: '#16A34A' },
    { id: 'score',       label: 'District',         sub: 'Score',           x: 0.92, y: 0.45, color: '#C8102E' }
  ];

  const edges = [
    { from: 'staffing',   to: 'teamCap',    pos: true },
    { from: 'staffing',   to: 'labor',      pos: false },
    { from: 'training',   to: 'teamCap',    pos: true },
    { from: 'training',   to: 'engagement', pos: true },
    { from: 'promotion',  to: 'revenue',    pos: true },
    { from: 'teamCap',    to: 'csat',       pos: true },
    { from: 'engagement', to: 'csat',       pos: true },
    { from: 'engagement', to: 'labor',      pos: false },
    { from: 'csat',       to: 'revenue',    pos: true },
    { from: 'revenue',    to: 'score',      pos: true },
    { from: 'labor',      to: 'margin',     pos: false },
    { from: 'margin',     to: 'score',      pos: true }
  ];

  const nodeMap = {};
  nodes.forEach(n => { nodeMap[n.id] = n; });

  const svgLines = edges.map(e => {
    const a = nodeMap[e.from], b = nodeMap[e.to];
    const x1 = a.x * W, y1 = a.y * H, x2 = b.x * W, y2 = b.y * H;
    const color = e.pos ? '#16A34A' : '#C8102E';
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.sqrt(dx*dx + dy*dy);
    const r = 28;
    const ex = x2 - (dx / len) * r, ey = y2 - (dy / len) * r;
    return `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${color}" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrow-${e.pos ? 'pos' : 'neg'})"/>`;
  }).join('');

  const svgNodes = nodes.map(n => {
    const cx = n.x * W, cy = n.y * H;
    return `<g class="kpi-node-group" data-id="${n.id}">
      <circle class="kpi-node-circle" cx="${cx}" cy="${cy}" r="28" fill="${n.color}" stroke="${n.color}" stroke-width="2" fill-opacity="0.12"/>
      <circle cx="${cx}" cy="${cy}" r="8" fill="${n.color}"/>
      <text class="kpi-node-label" x="${cx}" y="${cy + 40}">${n.label}</text>
      <text class="kpi-node-sublabel" x="${cx}" y="${cy + 52}">${n.sub}</text>
    </g>`;
  }).join('');

  canvas.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <marker id="arrow-pos" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#16A34A"/>
      </marker>
      <marker id="arrow-neg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#C8102E"/>
      </marker>
    </defs>
    ${svgLines}
    ${svgNodes}
  </svg>
  <div style="position:absolute;bottom:12px;left:16px;font-size:11px;color:#6B7280;display:flex;gap:16px;">
    <span style="color:#16A34A;font-weight:700;">─── Positive impact</span>
    <span style="color:#C8102E;font-weight:700;">─── Negative impact</span>
  </div>`;
}

// ============================================================
// 17. DEBRIEF
// ============================================================
function showDebrief() {
  stopRoundTimer();
  const finalBonuses = calculateBonuses();
  finalBonuses.forEach(b => { STATE.bonuses.push(b); STATE.score += b.points; });
  updateScoreDisplay();

  showPanel('debrief');
  renderDebriefPanel();
}

function renderDebriefPanel() {
  const { tally, sorted, primary, profile, insights } = buildDebriefProfile();
  const totalDecisions = STATE.decisions.length;
  const band = getScoreBand(STATE.score);

  const behaviorColors = {
    'Revenue Driver': '#F97316', 'People Developer': '#0EA5E9',
    'Customer-Centric': '#8B5CF6', 'Cost-Focused': '#65A30D',
    'Accountability Driver': '#EC4899', 'Analytical': '#6B7280'
  };

  // Behavior wheel (SVG donut)
  const r = 70, cx = 90, cy = 90, circumference = 2 * Math.PI * r;
  let offset = 0;
  const wheelSlices = sorted.map(([beh, count]) => {
    const pct = count / totalDecisions;
    const arc = pct * circumference;
    const color = behaviorColors[beh] || '#6B7280';
    const slice = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="26"
      stroke-dasharray="${arc} ${circumference - arc}"
      stroke-dashoffset="${-offset}" />`;
    offset += arc;
    return slice;
  }).join('');

  const legendItems = sorted.map(([beh, count]) => `
    <div class="legend-item">
      <span class="legend-dot" style="background:${behaviorColors[beh] || '#6B7280'}"></span>
      <span>${beh}</span>
      <span class="legend-count">${count}</span>
    </div>`).join('');

  // KPI journey (simple bar chart)
  const kpiKeys = ['revenue','margin','labor','csat','engagement'];
  const kpiNames = ['Revenue','Margin','Labor','CSAT','Engage'];
  const journeyBars = kpiKeys.map((k, ki) => {
    const max = k === 'revenue' ? 160000 : 100;
    const bars = STATE.kpiHistory.map((snap, ri) => {
      const pct = Math.min(100, (snap[k] / max) * 100);
      return `<div title="Q${ri+1}: ${formatKPI(k, snap[k])}" style="width:28px;height:${pct}%;background:${ri===0?'#D1D5DB':'#C8102E'};border-radius:3px 3px 0 0;align-self:flex-end;cursor:default;"></div>`;
    }).join('');
    return `<div style="flex:1;text-align:center;">
      <div style="display:flex;gap:4px;align-items:flex-end;height:80px;justify-content:center;">${bars}</div>
      <div style="font-size:11px;font-weight:700;color:#6B7280;margin-top:4px;">${kpiNames[ki]}</div>
    </div>`;
  }).join('');

  const insightHTML = insights.map(ins => `
    <div class="insight-item"><div class="insight-dot"></div><span>${ins}</span></div>`).join('');

  const convoHTML = profile.convos.map((q, i) => `
    <div class="convo-q"><span class="convo-q-num">${i+1}.</span><span>${q}</span></div>`).join('');

  const bonusHTML = STATE.bonuses.length
    ? STATE.bonuses.map(b => `<span class="rs-bonus-pill">⭐ ${b.label} +${b.points}</span>`).join('')
    : '<span style="color:rgba(255,255,255,0.6);font-size:13px;">No bonuses earned this session.</span>';

  document.getElementById('debrief-content').innerHTML = `
    <div class="final-score-banner">
      <div>
        <div class="fsb-label">Final Score</div>
        <div class="fsb-score">${STATE.score.toLocaleString()}</div>
      </div>
      <div style="text-align:right;">
        <div class="fsb-band">${band.label}</div>
        <div style="font-size:12px;opacity:0.7;margin-top:4px;">Across ${totalDecisions} decisions</div>
        <div style="margin-top:8px;">${bonusHTML}</div>
      </div>
    </div>

    <div class="debrief-wheel-card">
      <div class="debrief-wheel-title">Your Leadership Profile</div>
      <div class="behavior-wheel">
        <svg viewBox="0 0 180 180">${wheelSlices}</svg>
        <div class="wheel-center-text">
          <div class="wheel-center-label">Primary</div>
          <div class="wheel-center-value">${sorted[0] ? sorted[0][0].split(' ')[0] : '—'}</div>
        </div>
      </div>
      <div class="behavior-legend">${legendItems}</div>
    </div>

    <div class="debrief-profile-card">
      <div class="profile-label">Your Leadership Style</div>
      <div class="profile-headline">${profile.headline}</div>
      <div class="profile-summary">${profile.summary}</div>
      <div class="profile-reflection">${profile.reflection}</div>
    </div>

    <div class="debrief-kpi-card">
      <div class="debrief-kpi-title">KPI Journey — All 4 Quarters</div>
      <div class="kpi-journey-chart">${journeyBars}</div>
      <div style="font-size:11px;color:#6B7280;margin-top:10px;">Gray = Q1 baseline · Red = subsequent quarters</div>
    </div>

    <div class="debrief-insights-card">
      <div class="debrief-insights-title">Key Insights</div>
      ${insightHTML}
    </div>

    <div class="debrief-convo-card">
      <div class="debrief-convo-title">Conversation Starters — Facilitated Debrief</div>
      ${convoHTML}
    </div>`;
}

// ============================================================
// 18. FACILITATOR VIEW
// ============================================================
function renderFacilitatorView() {
  // Leaderboard
  const sorted = [...STATE.participants].sort((a, b) => b.score - a.score);
  const medals = ['gold', 'silver', 'bronze'];
  document.getElementById('fac-leaderboard').innerHTML = sorted.map((p, i) => {
    const band = getScoreBand(p.score);
    return `<div class="lb-row">
      <span class="lb-rank ${medals[i] || ''}">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</span>
      <span class="lb-name">${p.name}</span>
      <span class="lb-score">${p.score}</span>
      <span class="lb-band" style="background:${band.color}22;color:${band.color}">${band.label}</span>
    </div>`;
  }).join('');

  // Add self to leaderboard display (combined)
  if (STATE.playerName) {
    const selfEntry = `<div class="lb-row" style="border:2px solid #C8102E;border-radius:8px;">
      <span class="lb-rank">★</span>
      <span class="lb-name">${STATE.playerName} (You)</span>
      <span class="lb-score">${STATE.score}</span>
      <span class="lb-band" style="background:#C8102E22;color:#C8102E">${getScoreBand(STATE.score).label}</span>
    </div>`;
    document.getElementById('fac-leaderboard').insertAdjacentHTML('afterbegin', selfEntry);
  }

  // Participants grid
  document.getElementById('fac-participants').innerHTML = STATE.participants.map(p => `
    <div class="participant-tile">
      <div class="pt-name">${p.name}</div>
      <span class="pt-status ${p.status}">${p.status === 'decided' ? '✓ Decided' : '⏳ Deciding'}</span>
      <div class="pt-score">Score: ${p.score}</div>
    </div>`).join('');

  // Decision distribution
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  STATE.participants.forEach(p => { counts[p.lastChoice] = (counts[p.lastChoice] || 0) + 1; });
  const total = STATE.participants.length || 1;
  document.getElementById('fac-distribution').innerHTML = ['A','B','C','D'].map(opt => {
    const pct = Math.round((counts[opt] / total) * 100);
    return `<div class="dist-row">
      <span class="dist-label">${opt}</span>
      <div class="dist-bar-outer"><div class="dist-bar-inner" style="width:${pct}%">${pct > 15 ? pct + '%' : ''}</div></div>
      <span class="dist-pct">${pct}%</span>
    </div>`;
  }).join('');

  // Group debrief
  const behaviorCounts = {};
  STATE.participants.forEach(p => {
    behaviorCounts[p.behavior] = (behaviorCounts[p.behavior] || 0) + 1;
  });
  const sortedB = Object.entries(behaviorCounts).sort((a, b) => b[1] - a[1]);
  document.getElementById('fac-debrief').innerHTML = `
    <p style="margin-bottom:12px;">Most common leadership profiles in this group:</p>
    ${sortedB.map(([beh, cnt]) => `
      <div class="fac-behavior-row">
        <span>${beh}</span>
        <span style="font-weight:700;">${cnt} participants</span>
      </div>`).join('')}
    <p style="margin-top:16px;font-style:italic;">Use the profile distribution above to open discussion: "What did those who chose <strong>${sortedB[0]?.[0] || '—'}</strong> prioritize that others didn't?"</p>`;
}

// ============================================================
// 19. ROUND TIMER
// ============================================================
function startRoundTimer() {
  stopRoundTimer();
  STATE.timerSeconds = ROUND_DURATION_SECONDS;
  updateTimerDisplay();
  document.getElementById('sidebar-timer').classList.remove('timer-expired');
  STATE.timerInterval = setInterval(() => {
    STATE.timerSeconds--;
    updateTimerDisplay();
    if (STATE.timerSeconds <= 0) {
      stopRoundTimer();
      onTimerExpired();
    }
  }, 1000);
}

function stopRoundTimer() {
  if (STATE.timerInterval) {
    clearInterval(STATE.timerInterval);
    STATE.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const mins = Math.floor(Math.abs(STATE.timerSeconds) / 60);
  const secs = Math.abs(STATE.timerSeconds) % 60;
  document.getElementById('timer-display').textContent =
    String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');

  const pct = Math.max(0, (STATE.timerSeconds / ROUND_DURATION_SECONDS) * 100);
  const bar = document.getElementById('timer-bar');
  bar.style.width = pct + '%';

  const timerEl = document.getElementById('sidebar-timer');
  timerEl.classList.toggle('timer-warning', STATE.timerSeconds <= 120 && STATE.timerSeconds > 0);
  timerEl.classList.toggle('timer-critical', STATE.timerSeconds <= 30 && STATE.timerSeconds > 0);
}

function onTimerExpired() {
  document.getElementById('sidebar-timer').classList.add('timer-expired');
  document.getElementById('timer-display').textContent = '00:00';
  document.getElementById('timer-bar').style.width = '0%';
  // Non-blocking alert so the player can still finish in-progress steps
  setTimeout(() => alert("⏱ Time's up for this round! Wrap up your current decision and move to the next quarter."), 100);
}

// ============================================================
// 20. INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  generateMockParticipants();
  showScreen('login');

  // Login
  document.getElementById('btn-login').addEventListener('click', () => {
    const name = document.getElementById('input-name').value.trim();
    const pass = document.getElementById('input-password').value.trim();
    if (!name) { alert('Please enter your name.'); return; }
    if (pass !== 'apex2025' && pass !== '') {
      // Allow any password for demo; just need the hint field to show
    }
    STATE.playerName = name;
    document.getElementById('player-name-display').textContent = name;
    showScreen('game');
    updateRoundHeader();
    showPanel('rdo-chat');
    renderRDOChat();
    updateScoreDisplay();
    startRoundTimer();
  });

  // Enter key on login
  document.querySelectorAll('#screen-login input').forEach(inp => {
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('btn-login').click();
    });
  });

  // Facilitator link on login page
  document.getElementById('link-facilitator').addEventListener('click', e => {
    e.preventDefault();
    STATE.playerName = 'Facilitator';
    generateMockParticipants();
    showScreen('facilitator');
    renderFacilitatorView();
  });

  // Facilitator toggle (in game)
  document.getElementById('btn-fac-toggle').addEventListener('click', () => {
    generateMockParticipants();
    showScreen('facilitator');
    renderFacilitatorView();
  });

  // Back to player view
  document.getElementById('btn-back-player').addEventListener('click', () => {
    showScreen('game');
  });

  // Facilitator controls
  document.getElementById('btn-fac-advance').addEventListener('click', () => {
    alert('In a live session, this would advance all participants to the next round.');
  });
  document.getElementById('btn-fac-reset').addEventListener('click', () => {
    if (confirm('Reset the session? This will clear all participant data.')) {
      generateMockParticipants();
      renderFacilitatorView();
    }
  });

  // Bottom toolbar
  document.querySelectorAll('.toolbar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.dataset.panel;
      if (!panel) return;
      showPanel(panel);
      if (panel === 'store-review') renderStoreReview();
      else if (panel === 'financial') renderFinancial();
      else if (panel === 'rdo-chat') renderRDOChat();
      else if (panel === 'decisions') renderDecisions();
      else if (panel === 'kpi-map') { renderKPIMap(); }
    });
  });

  // Panel continue buttons
  document.getElementById('btn-store-continue').addEventListener('click', () => {
    markPanelComplete('store-review');
    showPanel('financial');
    renderFinancial();
  });

  document.getElementById('btn-fin-continue').addEventListener('click', () => {
    markPanelComplete('financial');
    showPanel('decisions');
    renderDecisions();
  });

  document.getElementById('btn-chat-continue').addEventListener('click', () => {
    markPanelComplete('rdo-chat');
    showPanel('store-review');
    renderStoreReview();
  });

  document.getElementById('btn-kpi-continue').addEventListener('click', () => {
    showPanel('rdo-chat');
    renderRDOChat();
  });

  // P&L tab clicks (delegated, rendered dynamically)
  document.getElementById('pl-tabs').addEventListener('click', e => {
    const tab = e.target.closest('.pl-tab');
    if (!tab) return;
    document.querySelectorAll('.pl-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderPLTable(tab.dataset.store);
  });
});
