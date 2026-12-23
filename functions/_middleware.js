export function onRequest({ request, next }) {
  const url = new URL(request.url)
  if (url.hostname === 'ekinoxsoft.com' || url.hostname === 'www.ekinoxsoft.com') {
    url.protocol = 'https:'
    url.host = '2123coreware.com'
    return Response.redirect(url.href, 301)
  }
  return next()
}
