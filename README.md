# Nudgr Arcade

The static game launcher for [nudgr.live](https://nudgr.live/). `site/` contains the entire public site, including five original covers, locally hosted fonts and their licenses. There is no build step or application server.

## Preview

Run `python3 -m http.server 8080 --bind 127.0.0.1 --directory site` and open `http://127.0.0.1:8080/`.

Check that all five links fit on screen at desktop, phone and landscape sizes. The gallery uses the remaining viewport height after the header, title and footer. Small screens switch to compact rows or a short landscape strip. Arrow keys browse games; Enter opens the focused game.

## Deployment

`nudgr.conf` is the Nginx configuration for the apex domain. Publish only `site/` into a new timestamped directory under `/var/www/nudgr-games/`. Update the `root` directive to match. Keep the previous directory and configuration for rollback. Test with `nginx -t` before reloading, then verify HTTPS, game links and keyboard navigation.

The server allowlists static paths. Update the allowlist for new filenames and change the stylesheet version in `index.html` when updating cached CSS. `service-worker.js` retires the prior application's worker for returning visitors.
