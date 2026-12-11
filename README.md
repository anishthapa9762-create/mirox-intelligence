# MIROX Intelligence

Blue-and-white responsive MIROX website built with React, Vite, and React
Router. The site includes dedicated Home, About, Services, Industries, Work,
Insights, Team, and Contact pages, along with individual Insight articles.

## Local development

```sh
npm install
npm run dev
npm run lint
npm run build
```

## Contact enquiry delivery

The form submits to the Vercel serverless endpoint at `/api/contact`, which
delivers messages through Resend. Configure these Vercel environment variables:

- `RESEND_API_KEY`: API key for the Resend account that sends enquiries.
- `RESEND_FROM_EMAIL`: sender address verified with Resend.
- `CONTACT_EMAIL`: mailbox that receives enquiries.

The endpoint reports a visible error if delivery is not configured or fails.
Do not put provider credentials in `VITE_` variables; those are exposed to the
browser. The Vercel rewrites preserve direct access and refreshes on website
routes.

The technology showcase uses the supplied animation recording as a motion
reference for a restrained cross-fading image carousel. It uses CSS and
respects reduced-motion preferences; no animation library is required.
