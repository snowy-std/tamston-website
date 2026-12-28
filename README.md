# Tamston website

`npm run dev` to work on it, `npm run build` then `npm start` for the finished version.

## Settings for the live site

| Name | What it is |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The live address, such as `https://tamston.com`. Used for search engines and link previews. |
| `NEXT_PUBLIC_EMAIL` | The email address shown on the site. |
| `RESEND_API_KEY` | Key from resend.com. Without it the contact form opens the visitor's own email app. |
| `BRIEF_TO` | The inbox that receives messages from the form. |
| `BRIEF_FROM` | Sender on your own domain, once it is verified in Resend. Until then Resend only delivers to the account owner's address. |

The first two are read while building, so build again after changing them.
