interface PublicConfigInput {
  siteUrl?: string;
  signInUrl?: string;
  signUpUrl?: string;
}

export function publicUrl(value: string | undefined, fallback: string, production: boolean) {
  if (!value?.trim()) return fallback;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (url.username || url.password || !['http:', 'https:'].includes(url.protocol))
      return fallback;
    if (
      production &&
      (url.protocol !== 'https:' ||
        host === 'localhost' ||
        host.endsWith('.localhost') ||
        host === '[::1]' ||
        /^127\./.test(host) ||
        host === '0.0.0.0')
    )
      return fallback;
    return url.href;
  } catch {
    return fallback;
  }
}

export function resolvePublicConfig(input: PublicConfigInput, production: boolean) {
  return {
    siteUrl: new URL(publicUrl(input.siteUrl, 'https://www.anasatech.com', production)).origin,
    signInUrl: publicUrl(input.signInUrl, 'https://luxeai.anasatech.com/en/login', production),
    signUpUrl: publicUrl(input.signUpUrl, 'https://luxeai.anasatech.com/en/signup', production),
  };
}

export const publicConfig = resolvePublicConfig(
  {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
    signInUrl: process.env.NEXT_PUBLIC_SIGN_IN_URL,
    signUpUrl: process.env.NEXT_PUBLIC_SIGN_UP_URL,
  },
  process.env.NODE_ENV === 'production',
);
