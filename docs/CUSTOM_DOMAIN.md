# Custom domain on Vercel (free Hobby plan)

1. Buy a domain (Namecheap, Cloudflare, etc.) — ~$10–15/year
2. Vercel → your project → **Settings → Domains**
3. Add `yourdomain.com` and `www.yourdomain.com`
4. At your registrar, add DNS records:

| Type  | Name | Value                |
|-------|------|----------------------|
| A     | @    | `76.76.21.21`        |
| CNAME | www  | `cname.vercel-dns.com` |

5. Wait for **Valid** status in Vercel (15 min – 24 hrs)
6. Set primary domain and enable redirect
7. Add `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel env vars

SSL is automatic and free on the Hobby plan.
