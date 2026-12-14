// Homepage copy, section by section, in page order.
// Open items are marked TODO(Robert). Don't fill them in without asking him.

export const hero = {
  // TODO(Robert): confirm this H1 is final. It's title case; the rest of the site is sentence case.
  // It was "A fractional marketing director who does the actual marketing."
  title: 'Fractional Marketing & Growth Leadership',
  // TODO(Robert): unfinished sentence, "…pipeline, and a ." Robert is mid-edit.
  intro:
    'For B2B service businesses that need more qualified leads, pipeline, and a . I help with the strategy, then I run the channels and build the systems that keep the leads coming. I’ve scaled marketing programs for multiple $25M+ brands.',
  secondaryCta: { label: 'See how I work', href: '#offers' },
  // TODO(Robert): confirm this is true before launch.
  availability: 'Taking on two new clients this quarter',
  // TODO(Robert): no portrait yet. The funnel animation is a candidate for this spot.
  portrait: {
    placeholder: 'Portrait, 4:5',
    caption: 'Robert Marston, fractional marketing director',
  },
};

export const doing = {
  title: 'The hard part of marketing is doing the actual marketing.',
  paragraphs: [
    'Strategy matters. Getting aligned on your goals, your buyer, your positioning and your channels is time well spent. It’s also the fun part: you come away with new decks and flow charts, and everything is still neat and tidy.',
    'But a strategy is a hypothesis until it’s tested. The hard part is running the media, spinning up new creative and landing pages, publishing every week, and having the stomach to change course when something doesn’t work.',
    'Most fractional CMOs hand that part to your team or an agency. I do it myself, in your accounts, every week.',
  ],
  comparison: {
    label: 'A fractional CMO compared with working with Robert',
    columns: ['A fractional CMO', 'Working with me'],
    rows: [
      {
        label: 'Who does the work',
        them: 'Your team, or an agency you hire',
        me: 'Me, in your ad accounts, CRM and analytics',
      },
      {
        label: 'What you get each month',
        them: 'Advice and meetings',
        me: 'Campaigns live, content published, and a report on what it all produced',
      },
      {
        label: 'What it costs',
        them: 'Their retainer, plus whoever does the work',
        me: 'One fee',
      },
      {
        label: 'Who owns the results',
        them: 'Split between whoever plans and whoever runs it',
        me: 'Me, start to finish',
      },
    ],
  },
  closing:
    'I’ll help you build the plan. Then I’ll run the plays and get you the signal you need to know where to scale.',
};

export const beliefs = {
  title: 'What I believe',
  intro: 'How I work, and how I decide which work to take on.',
  items: [
    {
      title: 'Your strategy is a hypothesis.',
      body: 'It isn’t worth much until it’s tested. Running the plays, reading the results and adjusting is where the real answers come from.',
    },
    {
      title: 'You don’t need to be everywhere.',
      body: 'Pick the few channels with the most leverage for where you are right now: how fast you need results, your market, your competition, and how your business actually runs.',
    },
    {
      title: 'The right hands for every job.',
      body: 'One person can cover a lot more ground than they used to, especially with AI doing the grunt work. When someone can do it better or faster, like deep design or development, I bring them in.',
    },
    {
      title: 'What worked last year might not work now.',
      body: 'Platforms, media and buyers keep changing. I keep testing so your plan keeps up.',
    },
    {
      title: 'Sometimes, I don’t know…',
      body: 'No fancy ways of saying “I don’t know.” I’ll tell you plainly, then go find a real answer.',
    },
    {
      title: 'Worth more than it costs.',
      body: 'I’m probably not the cheapest option. I’m a lot cheaper than the wrong decision, in lost growth and in money spent on the wrong partner.',
    },
  ],
};

export type ServiceIcon =
  | 'strategy-planning'
  | 'content-development'
  | 'digital-ads'
  | 'analytics'
  | 'automation'
  | 'web-design-dev';

export const services = {
  title: 'What I do',
  intro:
    'I do this work myself. Where a specialist would do it better, I bring one in. Most clients don’t need all six; we start with the few that will move your pipeline.',
  items: [
    {
      icon: 'strategy-planning',
      title: 'Strategy & Planning',
      // TODO(Robert): unfinished description. Robert is mid-edit.
      body: 'Bring clarity to',
    },
    {
      icon: 'content-development',
      title: 'Content Development',
      body: 'Messaging, offers and content that connect your point of view to the people you want to reach.',
    },
    {
      icon: 'digital-ads',
      title: 'Digital Ads',
      body: 'Google, LinkedIn and Meta campaigns to generate leads your sales team can actually close.',
    },
    {
      icon: 'analytics',
      title: 'Analytics',
      body: 'Tracking and reporting that show what’s turning into sales conversations and pipeline, so we know where to put more money.',
    },
    {
      icon: 'automation',
      title: 'Automation',
      body: 'Email, lifecycle and CRM workflows that follow up with every lead, so the program keeps running without anyone babysitting it.',
    },
    {
      icon: 'web-design-dev',
      title: 'Web Design & Dev',
      body: 'Landing pages and websites built to test messages and turn visits into conversations.',
    },
  ] satisfies { icon: ServiceIcon; title: string; body: string }[],
};

export const offers = {
  title: 'Ways to work together',
  // TODO(Robert): the diagnostic section was removed. Decide whether the first sentence stays.
  intro:
    'Every engagement starts with a two-week diagnostic. After that, I either run your marketing with you, or build it so your team can run it.',
  items: [
    {
      title: 'Fractional marketing director',
      // TODO(Robert): price.
      terms: 'Monthly. [PRICE] a month, three-month minimum.',
      body: 'I join your team and run the marketing: the plan, the campaigns, the content, the automation and the reporting. For businesses that want it done, not handed off.',
      includes: [
        'A weekly working session',
        'A monthly report on what it produced',
        'Specialists brought in only where they’re better',
      ],
      cta: 'Ask about this',
    },
    {
      title: 'Build and hand off',
      // TODO(Robert): price.
      terms: 'Fixed fee, from [PRICE]. About six months.',
      body: 'I build the system in your tools, train the person who’ll own it, coach them through the first few months, then step back. For teams that want to run marketing in-house.',
      includes: [
        'A playbook written for your business',
        'Campaigns, automations and reporting set up in your accounts',
        'Coaching until your team can run it without me',
      ],
      cta: 'Ask about this',
    },
  ],
  note: 'Either way, you own every account, file and piece of data.',
};

export const contact = {
  title: 'Tell me where your marketing is stuck.',
  body: 'Book a 30-minute intro call. We’ll talk about your goals and whether I’m the right fit. If I’m not, I’ll tell you.',
};
