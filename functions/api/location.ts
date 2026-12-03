// Cloudflare Pages Function: GET /api/location
// The visitor's rough location (city level), for the live weather effect.
//
// Cloudflare already looks this up for every request (request.cf), so nothing is sent
// to an outside service. Rounded to 1 decimal place (about 10 km): enough for weather,
// not a precise position.

export const onRequestGet: PagesFunction = (context) => {
  const cf = context.request.cf as { latitude?: string; longitude?: string } | undefined;
  const lat = Number(cf?.latitude);
  const lon = Number(cf?.longitude);
  const known =
    cf?.latitude !== undefined &&
    cf.longitude !== undefined &&
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    Math.abs(lat) <= 90 &&
    Math.abs(lon) <= 180;

  const round = (n: number) => Math.round(n * 10) / 10;

  return new Response(
    JSON.stringify(known ? { lat: round(lat), lon: round(lon) } : { error: 'Location unknown' }),
    {
      status: known ? 200 : 404,
      headers: {
        'Content-Type': 'application/json',
        // Different for every visitor, so only their own browser may cache it.
        'Cache-Control': 'private, max-age=3600',
      },
    }
  );
};
