# Legal & compliance: launch checklist

QueueUp ships with draft **Terms of Service** (`/terms`) and a **Privacy Policy** (`/privacy`) written to match exactly what the code does.
They are a solid starting point, **not legal advice**. Have a lawyer in your jurisdiction review them before you open QueueUp to the public.

## Before going public: you must do these

| # | Task | Why |
|---|------|-----|
| 1 | Set `OPERATOR_NAME`, `OPERATOR_CONTACT`, `OPERATOR_ADDRESS` as GitHub repository variables (and in `.env` for local builds) | They fill the legal pages. Missing values show as `[[OWNER: ...]]`. Include an **email address** in `OPERATOR_CONTACT`: people need somewhere to send data requests. |
| 2 | Put your legal name in `LICENSE` | Copyright notice for your code. |
| 3 | Lawyer review of `legal/terms.html` and `legal/privacy.html` | Liability limits, consumer law and the children's section are worth a professional check. |
| 4 | Download the official **Spotify logo** from [developer.spotify.com/design](https://developer.spotify.com/design) and save it as `client/public/brand/spotify-logo.svg` | Spotify requires its logo next to Spotify content. Until the file exists, the app shows the word "Spotify". Never redraw the logo yourself. |
| 5 | Trademark search for "QueueUp" in your markets | Other music apps use similar names. Check before you invest in the brand. |
| 6 | Register your Information Officer with the Information Regulator ([eservices.inforegulator.org.za](https://eservices.inforegulator.org.za)) | POPIA expects every responsible party to register one. For a one-person operator it's you. |
| 7 | Accept Google's data processing terms (Firebase console > Project settings > Privacy) | The Privacy Policy says Google processes data for us under them. |
| 8 | Answer data requests from the `OPERATOR_CONTACT` inbox within 30 days | Required under POPIA (and the GDPR for EU visitors). |

## Spotify rules that shape the product (don't break these)

- **Private, non-commercial use only.** Spotify's consumer terms and Developer Policy forbid using Spotify in businesses (bars, restaurants, shops, clubs) or for commercial purposes, and name software for such venues as a violation. QueueUp's Terms carry this through to hosts.
  **Do not** market QueueUp to venues or paid DJs, charge money for it, or run ads on it while it uses Spotify.
- **Development mode only.** Each DJ uses their own development-mode Spotify app. Extended quota is not realistic, and commercial use isn't allowed in development mode anyway.
- **Artwork must stay untouched**: no blurring, overlays, cropping or animation, and only lightly rounded corners. The UI's ambient effects are pure gradients and never use album art. If you redesign, keep it that way.
- **Attribution and link-back.** Spotify metadata and artwork must link back to Spotify, with Spotify's logo shown. Artwork and "Listen on Spotify" links (with the official icon) and the "Search powered by" line (with the full logo) do this. The logo files in `client/public/brand/` are unmodified from Spotify's kit. Spotify's guidance on per-item links is ambiguous; if you ever apply for anything with Spotify, ask their brand team to confirm.
- **Don't store Spotify content longer than needed.** QueueUp keeps track metadata only for the life of a party (48 h idle, 7 days at most).

## Music licensing (the host's responsibility, and stated in the Terms)

Playing recorded music to other people can need public performance licences (from music rights organisations), separate from Spotify. QueueUp doesn't grant any. The Terms make this explicit, and private home parties are generally the low-risk case.

## What's already in place

- Clickwrap: hosts must tick "I agree to the Terms and Privacy Policy, and this is a private, non-commercial party". The server refuses to create a party without it, and stores which Terms version was accepted, and when.
- Guests see a notice and links in the request sheet. Every page footer links to the Terms and Privacy Policy and says "not affiliated with Spotify".
- Data minimisation and automatic deletion (3 h / 48 h idle / 7 days), deletion on demand (end party, withdraw request, disconnect Spotify), no analytics, no third-party fonts. The only third-party script is Google reCAPTCHA (App Check bot protection), which the Privacy Policy discloses.
- Browser storage is strictly necessary only, so no consent banner is needed.
- Children: guests can take part anonymously, names are optional, under-18s need a parent's or guardian's permission (the host is responsible), and hosts must be 18+. See the Privacy Policy, section 4.
- Moderation tools: dismiss, block guest, hide names, explicit filter.
- `LICENSE` (proprietary, all rights reserved) and `THIRD_PARTY_NOTICES.md` (all dependencies are permissive: MIT, Apache-2.0, BSD, ISC, 0BSD and BlueOak; the Inter font is under the OFL, whose notice ships in `client/public/fonts/OFL.txt`).

## When you change things

- Changed what data you collect, or why? Update `legal/privacy.html`.
- Changed the Terms materially? Bump `TERMS_VERSION` in both `functions/src/ops.js` and `scripts/legal.mjs`. New hosts accept the new version, and the stored record shows who accepted which.
