// Every string, number and link on the site lives here. Edit this file first.
// All text is in simple English.

export const brand = {
  name: 'TS-ADVERTISING',
  tagline: 'We help small businesses get seen, get calls and get more sales.',
}

// Top navigation. Each link is a page (see src/App.tsx for the route table).
export const nav = {
  links: [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/about', label: 'About us' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ],
  // Shown in the Services drop-down (desktop and mobile).
  services: [
    { label: 'Website development', desc: 'Fast, modern websites that look great and bring leads.', href: '/services#website', icon: 'globe' },
    { label: 'App development', desc: 'Android and iOS apps for booking, ordering and more.', href: '/services#app', icon: 'smartphone' },
    { label: 'Software development', desc: 'Custom software, CRM and dashboards that save time.', href: '/services#software', icon: 'code' },
    { label: 'Digital marketing', desc: 'Reels, daily posts, social media, SEO and WhatsApp.', href: '/services#marketing', icon: 'share' },
    { label: 'Meta & Google ads', desc: 'Paid ads on Facebook, Instagram and Google that convert.', href: '/services#ads', icon: 'target' },
    { label: 'Brand and print', desc: 'Logos, brand kits, banners, hoardings and printing.', href: '/services#brand', icon: 'palette' },
  ],
  cta: { label: 'Get a free quote', href: '/contact' },
  login: { label: 'Client login', href: '/login' },
}

export const hero = {
  badge: 'Digital agency in India',
  title: 'We build brands that',
  accent: 'grow online',
  body: 'TS-ADVERTISING builds websites, apps and software. We bring you customers with reels, daily posts, Meta ads and Google ads. One team does it all.',
  proof: [
    { value: '150+', label: 'happy clients' },
    { value: '600+', label: 'projects delivered' },
    { value: '12', label: 'years in business' },
  ],
  showcase: [
    { tag: 'Websites', title: 'Fast sites that bring leads', image: '/images/website.jpg', alt: 'A workspace with a website shown on a desktop screen, tablet and phone' },
    { tag: 'Digital marketing', title: 'Reels, posts and ads', image: '/images/marketing.jpg', alt: 'A team planning a digital marketing campaign with sticky notes on a wall' },
    { tag: 'Apps & software', title: 'Apps built for you', image: '/images/app.jpg', alt: 'A hand holding a phone that shows a clean mobile app screen' },
  ],
  primary: { label: 'Get a free quote', href: '/contact' },
  secondary: { label: 'See our services', href: '/services' },
  // Art used on the login and style guide screens.
  card: {
    holder: 'Your Brand',
    number: '5243 7890 5623 4512',
    validFrom: '01/25',
    validThru: '01/30',
  },
  account: {
    name: 'TS-ADVERTISING',
    label: 'New leads this month',
    balanceLabel: 'Leads',
    balance: 1280,
    change: '+24%',
    spark: [12, 14, 13, 17, 16, 19, 18, 22, 21, 25, 24, 29, 28, 33],
    prefix: '',
    suffix: '',
    decimals: 0,
  },
}

export const logos = ['Sunrise Cafe', 'City Dental', 'Glow Salon', 'Metro Gym', 'Green Mart', 'Blue Wave Travel', 'Rustic Bakery', 'Elite Motors']

export const features = {
  eyebrow: 'Services',
  title: 'Everything your brand needs to grow',
  body: 'From your website and app to reels, ads and printing. One team does it all, so you do not need to call five companies.',
  stats: [
    { value: 150, suffix: '+', label: 'Happy clients' },
    { value: 600, suffix: '+', label: 'Projects delivered' },
    { value: 12, suffix: '', label: 'Years in business' },
  ],
  services: [
    { icon: 'globe', title: 'Website development', body: 'Modern, fast websites that look great and bring you leads.', image: '/images/website.jpg' },
    { icon: 'smartphone', title: 'App development', body: 'Android and iOS apps for booking, ordering, delivery and more.', image: '/images/app.jpg' },
    { icon: 'code', title: 'Software development', body: 'Custom software, CRM and dashboards that save your team time.', image: '/images/software.jpg' },
    { icon: 'share', title: 'Digital marketing', body: 'Reels, daily posts, social media, SEO and WhatsApp marketing.', image: '/images/marketing.jpg' },
    { icon: 'target', title: 'Meta & Google ads', body: 'Paid ads on Facebook, Instagram and Google that bring real customers.', image: '/images/ads.jpg' },
    { icon: 'palette', title: 'Brand and print', body: 'Logos, brand kits, banners, hoardings and high-quality printing.', image: '/images/brand.jpg' },
  ],
}

export const process = {
  eyebrow: 'How we work',
  title: 'Simple steps. No confusion.',
  body: 'You tell us your goal. We make a plan, do the work and keep you updated.',
  steps: [
    { n: '01', title: 'Talk to us', body: 'Tell us about your business and what you want to achieve. It takes 20 minutes.' },
    { n: '02', title: 'Get a plan', body: 'We send a clear plan with ideas, timeline and price. No hidden costs.' },
    { n: '03', title: 'We create', body: 'Our team designs, writes, shoots and builds everything for you.' },
    { n: '04', title: 'Launch and check', body: 'We publish the work and send you a simple report each month.' },
  ],
}

export const pricing = {
  eyebrow: 'Pricing',
  title: 'Simple plans that fit your budget',
  body: 'Start small. Move up when your business grows.',
  yearlyNote: 'Save 20%',
  plans: [
    {
      id: 'starter',
      href: '/signup?plan=starter',
      name: 'Starter',
      monthly: 99,
      yearly: 79,
      blurb: 'For small shops that need the basics.',
      features: ['1 social media page', '8 posts a month', 'Basic logo and flyer design', 'Email support'],
      cta: 'Start with Starter',
    },
    {
      id: 'growth',
      href: '/signup?plan=growth',
      name: 'Growth',
      monthly: 249,
      yearly: 199,
      blurb: 'For businesses that want more customers.',
      features: ['3 social media pages', '20 posts a month', 'Monthly photo shoot', 'Google and social ads', 'Same-day support'],
      cta: 'Choose Growth',
      featured: true as boolean,
    },
    {
      id: 'pro',
      href: '/contact?topic=sales',
      name: 'Pro',
      monthly: 499,
      yearly: 399,
      blurb: 'For brands that want to grow fast.',
      features: ['Everything in Growth', 'Daily posts and stories', 'Video ads and reels', 'Full brand kit', 'Your own account manager'],
      cta: 'Talk to us',
    },
  ],
}

export const testimonials = {
  eyebrow: 'Client stories',
  title: 'Businesses that trust us to bring them customers',
  items: [
    {
      quote: 'Our cafe is full on weekends now. The new menu design and the social posts brought in many new faces.',
      name: 'Maya Sharma',
      role: 'Owner, Sunrise Cafe',
      hue: 262,
    },
    {
      quote: 'They made our clinic look modern and friendly. New patients say they found us on Google.',
      name: 'Daniel Rao',
      role: 'Director, City Dental',
      hue: 18,
    },
    {
      quote: 'One team for our logo, banners and ads. We saved time and the price was clear from day one.',
      name: 'Sofia Martin',
      role: 'Manager, Glow Salon',
      hue: 152,
    },
    {
      quote: 'Our gym sign-up went up by half in three months. The ads and reels did the work.',
      name: 'Liam Becker',
      role: 'Founder, Metro Gym',
      hue: 205,
    },
  ],
}

export const blog = {
  eyebrow: 'Blog',
  title: 'Simple tips to grow your brand',
  more: { label: 'Read the blog', href: '/blog' },
}

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions we hear a lot',
  items: [
    {
      q: 'What does TS-ADVERTISING do?',
      a: 'We are a full digital agency. We build websites, apps and software. We also do digital marketing, reels, daily posts, Meta ads, Google ads, design and print.',
    },
    {
      q: 'How fast can you start my project?',
      a: 'Most projects start within two working days. Urgent print jobs can be done in 24 hours.',
    },
    {
      q: 'Can I change my plan later?',
      a: 'Yes. You can move up or down at any time. We change the price from the next month.',
    },
    {
      q: 'Do you work with small shops?',
      a: 'Yes. Many of our clients are cafes, salons, clinics and local stores. The Starter plan is made for them.',
    },
    {
      q: 'Do I own my designs?',
      a: 'Yes. Once the project is paid, all designs and files belong to you.',
    },
  ],
}

export const cta = {
  title: 'Ready to get your brand seen?',
  body: 'Tell us about your business. We will send a free plan and quote in one working day.',
  placeholder: 'Your email',
  button: 'Get a free quote',
  success: 'Thanks! This is a demo. No email was sent.',
}

export const footer = {
  columns: [
    {
      title: 'Services',
      links: [
        { label: 'Website development', href: '/services#website' },
        { label: 'App development', href: '/services#app' },
        { label: 'Software development', href: '/services#software' },
        { label: 'Digital marketing', href: '/services#marketing' },
        { label: 'Meta & Google ads', href: '/services#ads' },
        { label: 'Brand and print', href: '/services#brand' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Our team', href: '/about#team' },
        { label: 'Careers', href: '/about#careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Get a free quote', href: '/contact' },
        { label: 'Plans and pricing', href: '/pricing' },
        { label: 'Compare plans', href: '/pricing#compare' },
        { label: 'Client login', href: '/login' },
      ],
    },
  ],
  legal: 'TS-ADVERTISING is an advertising and design agency. Prices on this site are examples.',
  styleguide: { label: 'Style guide', href: '/styleguide' },
}

/* ------------------------------------------------------------------ */
/* Inner pages                                                         */
/* ------------------------------------------------------------------ */

export const pricingPage = {
  eyebrow: 'Pricing',
  title: 'Plans that fit your budget',
  body: 'Every plan includes design, social media and a real person to talk to. Pick a plan, or ask us for a custom quote.',
  calculator: {
    eyebrow: 'Budget planner',
    title: 'See what your budget can bring',
    body: 'Move the sliders to match your business. We show a simple estimate of what your budget can do each month.',
    inputs: {
      budget: { label: 'Monthly ad budget', min: 200, max: 10000, step: 100, initial: 1500 },
      posts: { label: 'Social posts a month', min: 0, max: 30, step: 1, initial: 12 },
      pages: { label: 'Pages we manage', min: 1, max: 5, step: 1, initial: 2 },
      shoots: { label: 'Photo shoots a month', min: 0, max: 4, step: 1, initial: 1 },
    },
    rates: { peoplePerDollar: 45, leadsPerDollar: 0.9, peoplePerPost: 180, leadsPerShoot: 35 },
    labels: {
      results: 'Your simple estimate',
      reach: 'People who see your brand',
      leads: 'New leads each month',
      recommended: 'Best plan for you',
      choose: 'Choose',
      perMonth: 'each month',
      note: 'These are rough numbers for example only. Real results depend on your city, your offer and your market.',
    },
  },
  compare: {
    eyebrow: 'Compare plans',
    title: 'Every feature, side by side',
    caption: 'Feature comparison of the Starter, Growth and Pro plans',
    feature: 'Feature',
    pick: 'Show plan',
    included: 'Included',
    notIncluded: 'Not included',
    groups: [
      {
        name: 'Social media',
        rows: [
          { label: 'Posts a month', values: ['8', '20', '30+'] },
          { label: 'Pages we manage', values: ['1', '3', '5'] },
          { label: 'Reels and stories', values: [false, true, true] },
          { label: 'Content calendar', values: [true, true, true] },
        ],
      },
      {
        name: 'Design',
        rows: [
          { label: 'Logo and brand kit', values: ['Basic', 'Full', 'Full + guide'] },
          { label: 'Flyers and menus', values: ['2 a month', '8 a month', 'Unlimited'] },
          { label: 'Packaging design', values: [false, true, true] },
          { label: 'Print files ready to use', values: [true, true, true] },
        ],
      },
      {
        name: 'Ads',
        rows: [
          { label: 'Google and social ads', values: [false, 'Up to $1,000', 'Any budget'] },
          { label: 'Ad copy and images', values: [false, true, true] },
          { label: 'Monthly report', values: ['Simple', 'Detailed', 'Detailed + call'] },
        ],
      },
      {
        name: 'Support',
        rows: [
          { label: 'Reply time', values: ['2 days', 'Same day', 'Priority'] },
          { label: 'Photo or video shoot', values: [false, '1 a month', '2 a month'] },
          { label: 'Own account manager', values: [false, false, true] },
          { label: 'Rush print jobs', values: ['Extra cost', 'One a month', 'Included'] },
        ],
      },
    ] as { name: string; rows: { label: string; values: (string | boolean)[]; hint?: string }[] }[],
  },
  faq: [
    { q: 'Are there any hidden costs?', a: 'No. You get one clear price before we start. Ad budget is paid by you and goes straight to Google or the social platform.' },
    { q: 'Can I stop my plan at any time?', a: 'Yes. Tell us 15 days before the next month and we will stop the plan. No extra fee.' },
    { q: 'Do you give discounts to new businesses?', a: 'Yes. New shops get 20% off the Growth plan for the first three months. Ask us for details.' },
  ],
  faqHeading: { eyebrow: 'FAQ', title: 'Pricing questions' },
  cta: {
    title: 'Not sure which plan is right for you?',
    body: 'Send us a short note. We will suggest a plan and a price that fits your goal.',
    primary: { label: 'Get a free quote', href: '/contact' },
    secondary: { label: 'Talk to us', href: '/contact?topic=sales' },
  },
}

export const featuresPage = {
  eyebrow: 'Services',
  title: 'Websites, apps, software and digital marketing in one place',
  body: 'We build your website, app and software. Then we bring you customers with reels, daily posts, Meta ads and Google ads. One team does it all, so your brand looks the same everywhere.',
  sections: [
    {
      id: 'website',
      label: 'Website development',
      eyebrow: 'Website development',
      title: 'Websites that look great and bring leads',
      body: 'We design and build fast, mobile-friendly websites for your business. Your site is easy to use, easy to find on Google and made to turn visitors into customers.',
      points: ['Business websites, online stores and landing pages', 'Fast, mobile-friendly and SEO-ready', 'Domain, hosting and SSL setup', 'Easy-to-edit pages and contact forms'],
      stat: { value: '90+', label: 'page speed score on most builds' },
      image: '/images/website.jpg',
      alt: 'A workspace with a website shown on a desktop screen, tablet and phone',
    },
    {
      id: 'app',
      label: 'App development',
      eyebrow: 'App development',
      title: 'Apps your customers love to use',
      body: 'We build Android and iOS apps for your business. From booking and ordering to delivery and loyalty, we make the app simple, fast and clean.',
      points: ['Android and iOS apps', 'Booking, ordering, delivery and payments', 'Push notifications that bring users back', 'App store upload and full support'],
      stat: { value: '4.8', label: 'average app store rating' },
      image: '/images/app.jpg',
      alt: 'A hand holding a phone that shows a clean mobile app screen',
    },
    {
      id: 'software',
      label: 'Software development',
      eyebrow: 'Software development',
      title: 'Software that saves you time and money',
      body: 'We build custom software for your team. Billing, inventory, CRM, dashboards and internal tools, made to fit the way you work.',
      points: ['Custom CRM, billing and inventory tools', 'Admin dashboards and simple reports', 'API and payment gateway setup', 'Cloud hosting, security and support'],
      stat: { value: '3x', label: 'faster daily work for your team' },
      image: '/images/software.jpg',
      alt: 'A laptop screen with code in a dark editor',
    },
    {
      id: 'marketing',
      label: 'Digital marketing',
      eyebrow: 'Digital marketing',
      title: 'All digital marketing services in one place',
      body: 'We run your full digital marketing in India: reels, daily posts, social media, SEO, Google Business Profile, WhatsApp and email marketing. You get a monthly plan and a simple report.',
      points: ['Reels, daily posts and stories', 'Social media management on all platforms', 'SEO and Google Business Profile', 'WhatsApp, email and influencer marketing'],
      stat: { value: '150+', label: 'businesses growing online with us' },
      image: '/images/marketing.jpg',
      alt: 'A team planning a digital marketing campaign with sticky notes on a wall',
    },
    {
      id: 'ads',
      label: 'Meta & Google ads',
      eyebrow: 'Meta and Google ads',
      title: 'Ads that bring real customers',
      body: 'We plan, write and run Meta and Google ads for your business. You see the money you spent and the leads you got in one simple report each month.',
      points: ['Meta ads on Facebook and Instagram', 'Google Search, Display, Shopping and YouTube ads', 'Ad copy, images and videos by our team', 'Clear monthly report with leads and sales'],
      stat: { value: '2.4x', label: 'average return on ad spend' },
      image: '/images/ads.jpg',
      alt: 'A monitor showing an ads and leads dashboard with charts',
    },
    {
      id: 'brand',
      label: 'Brand and print',
      eyebrow: 'Brand and print',
      title: 'A brand that looks sharp everywhere',
      body: 'Logo, brand colours, packaging, banners and printing. We make your brand look the same and stay sharp online and offline.',
      points: ['Logo, brand kit and packaging design', 'Flyers, menus, banners and hoardings', 'Photo shoots and product shoots', 'Rush print jobs in 24 hours'],
      stat: { value: '48h', label: 'for first design ideas' },
      image: '/images/brand.jpg',
      alt: 'Colour swatches, design books and a tablet with brand sketches on a desk',
    },
  ],
  mocks: {
    social: {
      posts: [
        { tag: 'New menu', title: 'Try our new mango shake', color: '#5c54e4' },
        { tag: 'Offer', title: '20% off this weekend', color: '#f97316' },
        { tag: 'Behind the scenes', title: 'Meet our head chef', color: '#16a34a' },
      ],
      live: 'Post is live',
      likes: 'likes',
    },
    brand: {
      colors: [
        { name: 'TS Violet', hex: '#5c54e4' },
        { name: 'Ink', hex: '#14121c' },
        { name: 'Cream', hex: '#f6f1e7' },
        { name: 'Lime', hex: '#c8f169' },
      ],
      logoText: 'Your Brand',
      logoLine: 'Fresh · Local · Simple',
      fontLabel: 'Heading font',
      fontSample: 'Good food, good mood',
    },
    ads: {
      title: 'Leads this week',
      days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
      bars: [42, 58, 50, 72, 64, 88, 80],
      campaigns: [
        { name: 'Google search', status: 'Active', tone: 'up' as const, leads: 64 },
        { name: 'Instagram ads', status: 'Active', tone: 'up' as const, leads: 41 },
        { name: 'Facebook ads', status: 'Paused', tone: 'neutral' as const, leads: 18 },
      ],
    },
    print: {
      items: [
        { name: 'Flex banner', size: '8 x 4 ft', status: 'Printing', done: false },
        { name: 'Standee', size: '2 x 5 ft', status: 'Ready', done: true },
        { name: 'Visiting cards', size: '500 pcs', status: 'Ready', done: true },
      ],
      order: 'Print order',
      packing: 'Packed for delivery',
    },
  },
  // Labels inside the animated previews on /services.
  ui: {
    subnav: 'Service sections',
    social: { label: 'Animated preview: social posts going live', next: 'Next post', published: 'Published' },
    brand: { label: 'Animated preview: brand colours and logo', palette: 'Brand palette', logo: 'Logo' },
    ads: { label: 'Animated preview: ad leads dashboard', byDay: 'Leads per day', campaigns: 'Ad campaigns', total: 'Total leads' },
    print: { label: 'Animated preview: print orders moving to ready', label2: 'Order status', ready: 'Ready', printing: 'Printing' },
  },
  cta: {
    title: 'Let us make your brand look its best',
    body: 'Send us a short note about your business. We will reply in one working day with ideas and a price.',
    primary: { label: 'Get a free quote', href: '/contact' },
    secondary: { label: 'See pricing', href: '/pricing' },
  },
}

export const company = {
  eyebrow: 'About us',
  title: 'A small team with big ideas for your brand',
  body: 'TS-ADVERTISING started in 2014 as a small design shop. Today we are 18 people who build websites, apps and software and run digital marketing for 150+ businesses.',
  story: {
    eyebrow: 'Our story',
    title: 'From one desk to 150 happy clients',
    milestones: [
      { year: '2014', title: 'One desk, one idea', body: 'Two friends start a small design shop in a single room.' },
      { year: '2016', title: 'First 25 clients', body: 'Local cafes, salons and shops trust us with their logos and flyers.' },
      { year: '2018', title: 'Ads and social media', body: 'We add digital ads and social media to our services.' },
      { year: '2022', title: 'Our own studio', body: 'We open a photo and video studio and grow to 12 people.' },
      { year: '2026', title: '150+ clients', body: 'A team of 18 people and 600+ projects done for brands of all sizes.' },
    ],
  },
  stats: [
    { value: 150, suffix: '+', label: 'Clients' },
    { value: 18, suffix: '', label: 'People on the team' },
    { value: 12, suffix: '', label: 'Years in business' },
    { value: 600, suffix: '+', label: 'Projects done' },
  ],
  values: {
    eyebrow: 'Our values',
    title: 'What we stand for',
    items: [
      { icon: 'shield', title: 'Clear prices', body: 'You see the full price before we start. No surprise bills at the end.' },
      { icon: 'zap', title: 'Fast work', body: 'First design ideas in 48 hours. Rush print jobs in one day.' },
      { icon: 'eye', title: 'Simple words', body: 'No heavy marketing words. We explain every idea in plain language.' },
      { icon: 'users', title: 'Real people', body: 'You talk to the same person from start to finish. No call centres.' },
    ],
  },
  team: {
    eyebrow: 'Our team',
    title: 'The people behind the work',
    people: [
      { name: 'Tanya Shah', role: 'Founder and creative head' },
      { name: 'Rohan Mehta', role: 'Co-founder and account lead' },
      { name: 'Isabel Ortega', role: 'Head of design' },
      { name: 'Aarav Kumar', role: 'Digital ads manager' },
      { name: 'Amara Diallo', role: 'Social media lead' },
      { name: 'Ravi Shah', role: 'Photo and video head' },
      { name: 'Clara Novak', role: 'Print and production lead' },
      { name: 'Theo Park', role: 'Client support' },
    ],
  },
  careers: {
    eyebrow: 'Careers',
    title: 'Open roles',
    body: 'We are a small team that likes good work and good people. Send us your portfolio if you love design, ads or video.',
    departments: ['All', 'Design', 'Ads', 'Video', 'Sales'],
    roles: [
      { title: 'Graphic Designer', department: 'Design', location: 'On site', type: 'Full-time' },
      { title: 'Social Media Executive', department: 'Ads', location: 'On site', type: 'Full-time' },
      { title: 'Video Editor', department: 'Video', location: 'Studio', type: 'Full-time' },
      { title: 'Client Manager', department: 'Sales', location: 'Hybrid', type: 'Full-time' },
    ],
    applyHref: '/contact?topic=careers',
    empty: { title: 'No open roles here right now', body: 'We still read every message. Tell us what you can make for our clients.' },
  },
}

export type PostBlock = { type: 'p'; text: string } | { type: 'h2'; text: string } | { type: 'quote'; text: string; cite?: string } | { type: 'list'; items: string[] }

export type Post = {
  slug: string
  tag: string
  title: string
  excerpt: string
  date: string
  read: string
  author: { name: string; role: string }
  featured?: boolean
  body: PostBlock[]
}

export const blogPage = {
  eyebrow: 'Blog',
  title: 'Simple tips to grow your brand',
  body: 'Easy ideas for design, social media and ads. Written by our team, in plain words.',
  searchPlaceholder: 'Search articles',
  empty: { title: 'No articles match', body: 'Try a different word or clear the filters.' },
  subscribe: { title: 'Get one useful email a month', body: 'One short email with tips and our latest work. No spam. Leave at any time.' },
}

export const posts: Post[] = [
  {
    slug: 'five-post-ideas',
    tag: 'Social media',
    title: '5 post ideas that work for every local shop',
    excerpt: 'You do not need a big budget to post good content. Here are five simple ideas you can use this week.',
    date: 'Oct 28, 2026',
    read: '4 min',
    author: { name: 'Amara Diallo', role: 'Social media lead' },
    featured: true,
    body: [
      { type: 'p', text: 'Many shop owners tell us the same thing: “I do not know what to post.” Good news. You do not need to be funny or clever. You just need to show real things about your business.' },
      { type: 'h2', text: '1. Show what you sell' },
      { type: 'p', text: 'Take a clear photo of your best product in good light. Write one line about why people love it. That is a post.' },
      { type: 'h2', text: '2. Show the people behind the counter' },
      { type: 'p', text: 'People like to buy from people they know. A short clip of your team at work makes your shop feel friendly and real.' },
      { type: 'h2', text: '3. Share a happy customer' },
      { type: 'p', text: 'Ask a regular customer for a few words. A simple review with a photo is more useful than any ad.' },
      { type: 'quote', text: 'The best post is one that shows a real part of your shop.', cite: 'Amara Diallo, Social media lead' },
      { type: 'h2', text: '4. Tell people about an offer' },
      { type: 'p', text: 'Give a clear reason to come this week: a new item, a small discount, a weekend special. Keep the words short.' },
      { type: 'h2', text: '5. Show what happens behind the scenes' },
      { type: 'p', text: 'Packing an order, baking in the morning, setting up for the day. These short clips get a lot of views and cost nothing.' },
      { type: 'list', items: ['Post at least three times a week', 'Use good light for photos', 'Write short captions', 'Add your location to every post'] },
      { type: 'p', text: 'Try these for a month. You will see which ones bring people to your shop, and you can do more of those.' },
    ],
  },
  {
    slug: 'new-brand-kit-service',
    tag: 'News',
    title: 'New: a full brand kit for small shops',
    excerpt: 'Logo, colours, fonts, cards and templates, all in one simple package with a fixed price.',
    date: 'Oct 14, 2026',
    read: '3 min',
    author: { name: 'Isabel Ortega', role: 'Head of design' },
    body: [
      { type: 'p', text: 'We are happy to launch our new brand kit for small businesses. It gives you everything you need to look clean and clear everywhere.' },
      { type: 'h2', text: 'What is inside' },
      { type: 'list', items: ['Main logo and a simple mark', 'Colours and fonts for your brand', 'Visiting card and flyer design', 'Templates for social media posts'] },
      { type: 'p', text: 'The price is fixed, so you know the cost from the start. Send us a message to book a free 20-minute call.' },
    ],
  },
  {
    slug: 'small-ad-budget',
    tag: 'Tips',
    title: 'How to spend a small ad budget well',
    excerpt: 'A few simple rules to make every dollar work harder, even if your budget is small.',
    date: 'Sep 30, 2026',
    read: '5 min',
    author: { name: 'Aarav Kumar', role: 'Digital ads manager' },
    body: [
      { type: 'p', text: 'A small ad budget can still bring good results. The key is to aim at a small, clear group of people near you.' },
      { type: 'list', items: ['Start with your city, not the whole country', 'Use one clear offer in each ad', 'Try two images and keep the one that works', 'Check results every week'] },
      { type: 'p', text: 'Do not spend on many ads at once. Test a little, see what works, and then spend more on the winner.' },
    ],
  },
  {
    slug: 'design-tips-for-flyers',
    tag: 'Design',
    title: '5 design rules for flyers people actually read',
    excerpt: 'Big text, one main message, good space. Simple rules that make your flyer stand out.',
    date: 'Sep 12, 2026',
    read: '4 min',
    author: { name: 'Isabel Ortega', role: 'Head of design' },
    body: [
      { type: 'p', text: 'A flyer has only a few seconds to catch a reader. Too much text is the most common mistake we see.' },
      { type: 'h2', text: 'One message per flyer' },
      { type: 'p', text: 'Pick one thing to say: an offer, an event or a new product. Make that line the biggest text on the page.' },
      { type: 'list', items: ['Use one or two fonts only', 'Keep the main text easy to read from far away', 'Add one clear photo', 'Put your phone number and address in a big, clear place'] },
    ],
  },
  {
    slug: 'banner-printing-guide',
    tag: 'Tips',
    title: 'A quick guide to printing your shop banner',
    excerpt: 'Size, material and files you should check before you print a flex banner.',
    date: 'Aug 21, 2026',
    read: '4 min',
    author: { name: 'Clara Novak', role: 'Print and production lead' },
    body: [
      { type: 'p', text: 'A shop banner is one of the best ways to get noticed on your street. Here is what to check before you print.' },
      { type: 'list', items: ['Measure the wall or frame before you order', 'Use a high-quality logo file', 'Keep text away from the edges', 'Pick bright colours that show from a distance'] },
      { type: 'p', text: 'Send us your idea and we will set the size and design for you. Most banners are ready in 24 hours.' },
    ],
  },
  {
    slug: 'cafe-case-study',
    tag: 'Case study',
    title: 'How Sunrise Cafe filled its weekend tables',
    excerpt: 'A new menu design, a photo shoot and simple social posts brought new customers in six weeks.',
    date: 'Jul 9, 2026',
    read: '3 min',
    author: { name: 'Tanya Shah', role: 'Founder and creative head' },
    body: [
      { type: 'p', text: 'Sunrise Cafe came to us with a simple goal: more people on weekends. We started with a fresh menu design and a small photo shoot.' },
      { type: 'p', text: 'Then we posted three times a week and ran a small local ad around the cafe. In six weeks, weekend tables were full.' },
      { type: 'p', text: 'Would you like the same for your business? Send us a message and we will plan it with you.' },
    ],
  },
]

export const contact = {
  eyebrow: 'Contact',
  title: 'Tell us about your business',
  body: 'Ask for a free quote, share an idea or ask a question. Send a short note and we reply within one working day.',
  topics: [
    { value: 'sales', label: 'New project or quote' },
    { value: 'support', label: 'Help with my project' },
    { value: 'partnerships', label: 'Partnership' },
    { value: 'careers', label: 'Jobs' },
    { value: 'press', label: 'Press' },
  ],
  channels: [
    { icon: 'mail', title: 'Email', body: 'hello@ts-advertising.example', href: 'mailto:hello@ts-advertising.example' },
    { icon: 'message', title: 'WhatsApp', body: 'Weekdays, 10am to 7pm', href: '/contact#form' },
    { icon: 'map', title: 'Studio', body: 'Shop 12, Main Market, Your City', href: '/about' },
  ],
  form: {
    name: 'Full name',
    email: 'Email address',
    company: 'Business name',
    topic: 'What can we help with?',
    message: 'Message',
    messageHint: 'Tell us a little about your business. At least 20 characters.',
    submit: 'Send message',
    success: { title: 'Thank you', body: 'Thanks, {name}. This is a demo, so your message was checked but not saved or sent. Demo number: {ref}.' },
    again: 'Send another message',
    footnote: 'We reply within one working day. No spam calls.',
    topicPlaceholder: 'Choose a topic',
  },
  stat: { label: 'Average reply time', value: '2h 14m', note: 'Across all messages, last 30 days' },
}

export const auth = {
  demoNote: 'Demo screen: nothing is sent or stored, and no account is made.',
  signup: {
    title: 'Start your project with us',
    body: 'Create a demo account to book a free call. It takes one minute.',
    submit: 'Create my account',
    terms: 'I agree to the Terms of Service and Privacy Policy.',
    switch: { text: 'Already a client?', label: 'Log in', href: '/login' },
    success: { title: 'Demo account ready', body: 'In a real site this would create {email} and send a welcome email. Nothing was sent.' },
  },
  login: {
    title: 'Client login',
    body: 'Log in to see your projects, designs and monthly reports.',
    submit: 'Log in',
    remember: 'Keep me signed in on this device',
    forgot: 'Forgot password?',
    forgotSent: 'Demo: a reset link would be sent to {email}.',
    switch: { text: 'New to TS-ADVERTISING?', label: 'Start a project', href: '/signup' },
    // Demo rule so the error state is reachable: this password is "wrong".
    wrongPassword: 'wrong-password',
    error: 'That email and password do not match. (Demo: use any password except “wrong-password”.)',
    success: { title: 'Signed in (demo)', body: 'In a real site you would now land on your project page.' },
  },
  panel: {
    quote: 'One team made our logo, menu, banners and ads. We saved time and our shop looks great.',
    name: 'Sofia Martin',
    role: 'Manager, Glow Salon',
  },
}

export const notFound = {
  code: '404',
  title: 'This page has gone missing',
  body: 'The page you are looking for has moved or never existed. Let us take you back.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
  ],
}
