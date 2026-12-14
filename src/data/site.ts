// Site-wide facts: who, how to reach him, and where the nav goes.

export const site = {
  name: 'Robert Marston',
  email: 'robert@rjmarston.com',

  // TODO(Robert): real booking link. Every "Book an intro call" button uses this.
  bookingUrl: '/#contact',

  // TODO(Robert): real LinkedIn profile URL.
  linkedinUrl: '#linkedin',

  // Shown in the hero as Robert's local time.
  timeZone: 'America/Chicago',
  timeZoneLabel: 'Central Time',

  bookingLabel: 'Book an intro call',

  nav: [
    { label: 'Services', href: '/#services' },
    { label: 'Ways to work', href: '/#offers' },
    // No About page yet, so this jumps to "What I believe".
    { label: 'About', href: '/#beliefs' },
  ],
} as const;
