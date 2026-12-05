// Cloudflare Pages Function middleware: runs before every request.
//
// The site is also reachable at its Cloudflare address, yun-wu-portfolio.pages.dev, and
// traffic there skips the security rules set up for yunwustudio.com (such as the rate limit
// on /api/chat and /api/client-photos). So send it to yunwustudio.com: same page, same
// query. 308 keeps the method, so a chat POST is redirected as a POST.
// Preview deployments (<id>.yun-wu-portfolio.pages.dev, used to check pull requests) are
// left alone.

const PAGES_DEV_HOST = 'yun-wu-portfolio.pages.dev';
const SITE_HOST = 'yunwustudio.com';

export const onRequest: PagesFunction = (context) => {
  const url = new URL(context.request.url);
  if (url.hostname === PAGES_DEV_HOST) {
    url.protocol = 'https:';
    url.hostname = SITE_HOST;
    url.port = '';
    return Response.redirect(url.toString(), 308);
  }
  return context.next();
};
