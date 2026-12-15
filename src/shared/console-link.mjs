const INTERNAL_IPV4 = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/
const IPV4 = /^(\d+\.){3}\d+$/
const SINGLE_LABEL_HOST = /^[a-z0-9-]+$/
const OBSERVATION_ID = /^[a-f0-9]{24}$/

export function buildFlowReviewUrl(rawAddress, observation = '') {
  const site = new URL(rawAddress.trim())
  const host = site.hostname
  const internal = INTERNAL_IPV4.test(host) && IPV4.test(host)
  const trustedHost = internal || host.endsWith('.ts.net') || host.endsWith('.local') || SINGLE_LABEL_HOST.test(host)

  if (!/^https?:$/.test(site.protocol) || site.username || site.password
      || site.pathname !== '/' || site.search || site.hash || !trustedHost
      || (observation && !OBSERVATION_ID.test(observation))) {
    throw new Error('Invalid Console address or observation')
  }

  const url = new URL('/flow-review/', site.origin)
  if (observation) url.searchParams.set('observation', observation)
  return url.href
}
