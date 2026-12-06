# dhimantbhardwaj.me

Static portfolio website for Dhimant Bhardwaj.

## Files
- `index.html` — portfolio content and structure
- `styles.css` — responsive visual design
- `script.js` — responsive navigation and keyboard focus
- `resume.pdf` — resume download
- `assets/dhimant-festival.webp` — optimized profile image
- `tools/check_site.py` — local link, image-alt, and sitemap checks

## Preview locally

Run `python -m http.server 8000 --bind 127.0.0.1` from the repository root, then open `http://127.0.0.1:8000/` in Chrome. Stop the server with Ctrl+C.

## Deploy with GitHub Pages
1. Push the site files to the `main` branch of the repository.
2. In the repository, open **Settings → Pages** and select **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.
4. Set `dhimantbhardwaj.me` as the custom domain in Pages. The `CNAME` file is already included.
5. At Namecheap, configure the DNS records GitHub Pages shows for the domain, then enable HTTPS in Pages after DNS has propagated.

This is a static site: it has no build step or package installation requirement.

GitHub Actions runs the site checks on pushes and pull requests targeting `main`. GitHub Pages publishing remains controlled by the repository's **Settings → Pages** configuration.
