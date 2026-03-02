export default function handler(req, res) {
  const SERVER = process.env.SERVER_URL;

  if (!SERVER) {
    return res.status(500).send("SERVER_URL environment variable is not set.");
  }

  // Full path + query string (e.g. /Movie.mkv?hash=AgAD8y)
  const path = req.url;

  const destination = `${SERVER.replace(/\/$/, "")}${path}`;

  // 301 = permanent redirect (cached by browsers)
  res.writeHead(301, { Location: destination });
  res.end();
}
