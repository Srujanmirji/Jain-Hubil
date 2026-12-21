# Admin subdomain

The public college site and staff panel can share one Vercel project, with the staff panel served on a dedicated hostname. Staff sign in at `https://admin.hbl.jaincollege.ac.in/admin/login` once the hostname is configured.

1. Before deploying the reviewed branch, apply `supabase/migrations/003_faculty_experience.sql` to the matching Supabase project. Staff can then enter verified corporate and academic experience separately in the faculty editor.
2. In the Vercel project serving the college app, add `admin.hbl.jaincollege.ac.in` under Settings → Domains. Create the DNS record shown in Vercel and wait for domain verification and HTTPS. [Vercel custom domain setup](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
3. Set `NEXT_PUBLIC_ADMIN_ORIGIN` to `https://admin.hbl.jaincollege.ac.in` and `NEXT_PUBLIC_PUBLIC_ORIGIN` to the verified public origin for this app in the Vercel Production environment. Deploy both settings together with the reviewed code. Preview and local environments can omit both values for same-host routing.
4. Verify the subdomain root goes to the staff panel, the public staff link goes to the subdomain, and an authorized staff account can sign in, edit a faculty record, and sign out. Verify the public site still accepts normal public forms.

Existing staff sessions stay scoped to their original host. Staff sign in again on the new hostname.
