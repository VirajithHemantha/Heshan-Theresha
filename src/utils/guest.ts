// Guest name helpers shared by the admin link generator and the invitation page.

export const GUEST_PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type GuestPrefix = (typeof GUEST_PREFIXES)[number];

/**
 * Combines prefix and name into the name shown to the guest.
 * "Dear" is a greeting style, not part of the name, so it adds nothing here.
 */
export function buildDisplayName(prefix: GuestPrefix, name: string): string {
  const clean = name.trim().replace(/\s+/g, ' ');
  if (!clean) return '';
  switch (prefix) {
    case 'Family':
      return `${clean} and Family`;
    case 'Dear':
      return clean;
    default:
      return `${prefix} ${clean}`;
  }
}

/** Greeting line for the WhatsApp message. "Dear" is added once, here only. */
export function buildGreeting(displayName: string): string {
  return `Dear ${displayName} ❤️`;
}

/** {baseURL}/{displayName}, with the name safely URL-encoded. */
export function buildInviteUrl(baseUrl: string, displayName: string): string {
  return `${baseUrl.replace(/\/+$/, '')}/${encodeURIComponent(displayName)}`;
}

/**
 * Reads the guest's display name from the current URL.
 * New links: /{displayName}. Older links: /?title=Mr.&name=Sanjaya
 */
export function readInviteeFromLocation(location: Location = window.location): string {
  const segment = location.pathname.replace(/^\/+|\/+$/g, '');
  if (segment && segment !== 'admin' && !segment.includes('/')) {
    try {
      return decodeURIComponent(segment).trim();
    } catch {
      return '';
    }
  }

  const params = new URLSearchParams(location.search);
  const title = (params.get('title') || '').trim();
  const name = (params.get('name') || '').trim();
  if ((GUEST_PREFIXES as readonly string[]).includes(title)) {
    return buildDisplayName(title as GuestPrefix, name);
  }
  return `${title} ${name}`.trim();
}
