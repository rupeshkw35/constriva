# Constriva

A Next.js App Router implementation of the [Constriva page designs](https://cssclient.in/css106/theme/multypage/construction-architecture/01/). The homepage is at `/`. Open `/index.html` for the original directory of designs, logo files and reference links.

## Development

Install the locked dependencies with `npm ci`. Run `npm run dev` to start the development server. Use `npm run lint` and `npm run build` to check changes. Run `npm start` to serve a production build.

## Content

- `data/content.json` follows the [Aurelva](https://github.com/rupeshkw35/aurelva) structure. Shared page content lives under `NexOilGas.sections.<Section>.variants.NexOilGas<Section>1`. Page banners are named variants of `PageBanner`. Construction-specific sections include Projects, Process, Team, Mission and Awards.
- `resort` retains the original namespace for site settings, labels, navigation helpers, gallery filters, the directory and route aliases. Restart the server after changing `resort.routes`, since Next.js reads rewrites during startup.
- `data/resort.ts` exports typed content and helpers. Pages in `app/` compose the components in `components/`. Each original HTML URL and its extensionless page URL resolve to the same design.
- `public/images/` contains individual assets extracted from the supplied desktop previews. The source logos are in `public/` and local fonts and their licenses are in `public/fonts/`.

## Reference limitations

The reference provides 20 distinct desktop JPGs. Its terms and disclaimer entries both lead to the privacy page. Repeated project and article rows follow the previews. Each collection links to the one detail design available for that collection. The mobile layout, motion, hidden gallery categories and form options are inferred. The service showcase follows the scrolling interaction in the linked [Aurevo example](https://demo2.pavothemes.com/aurevo/home-2/). Only the first FAQ answer was visible. The other panels reuse relevant copy from the supplied designs.

## Before publishing

Replace the example contact information in Contact, Enquiry and Footer. Both forms validate locally and open a mail draft using the Contact email channel. No server receives or saves submissions. Configure the empty Footer social links to activate them. Review hidden FAQ answers, individual card destinations and legal links with the business owner.
