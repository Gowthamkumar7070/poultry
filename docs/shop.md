# Vijetha Poultry Center

## Try it locally

Use Node 22 or newer. Run `npm ci`, then `npm run dev`. Open the address Vite prints. For a production preview, run `npm run build` and `npm run preview`.

1. Open **Shop owner** in the footer or visit `/owner`. Run `npm run shop:key` on the same computer and paste the private key into the sign-in field. The owner page keeps it in memory until sign-out, reload or navigation away.
2. Enter today's prices in rupees. Live and whole birds are priced per bird, eggs per tray and cut chicken per kg. A blank field means a quote is required. Retail and wholesale have separate rates. Publish again each day in Indian Standard Time. The storefront refreshes while visible and when the basket opens.
3. Set pickup capacity per half hour. The initial preview allows four requests per window. Zero pauses new requests. Available starts run from 6 AM through 9 PM IST for today and the next two days, with at least 30 minutes' notice. A request reserves a place while the shop reviews it.
4. Optionally enter a reward and a stamp target. A collected order earns one stamp. The customer may redeem stamps with a new request. Cancellation returns the reserved stamps. Leave the reward blank to hide the programme.
5. In a separate browser, choose products or use **Price calculator**. Change cuts in the basket. Choose a time and a pickup name, then submit the request. A manual calculator price or sample is for estimation only. A WhatsApp draft is a separate enquiry and creates no booking.
6. In the owner queue, progress the request through confirmation, preparation, readiness and collection. A customer can cancel a pending request. **My orders** shows the status and allows repeat orders in the original browser. Clearing its site data removes the device key and access to previous orders and stamps.

Development and local previews use a private temporary directory named `vijetha-shop-<uid>` on the same machine. The operating system can clear it. Local changes stay on that computer. Use synthetic names during testing.

## Custom cuts and weighing

Choose **Custom cuts & weight** on the home or products page. Requested weights move in 250 g increments. Small pieces are boneless cubes and use the boneless rate. Birds and egg trays remain whole units.

After confirming an order, open **Record measured weight** in the owner pickup queue. Enter the net grams from the shop scale for each cut and save. You can correct a reading until the order is collected or cancelled. The site accepts manual readings and has no hardware connection.

**My orders** shows both requested and measured quantities. The measured total uses the prices saved when the order was placed, including any birds and trays. Orders without complete booking prices require a shop quote.

## Hosted orders

- Run `supabase/shop.sql` once in the intended Supabase project. This creates the private state table. The other legacy rate and media tables are independent.
- Deploy the Vercel function at `/api/shop`. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and a random `SHOP_OWNER_KEY` of at least 24 characters as server environment variables. Keep all credentials out of browser builds. The separate legacy rate endpoint needs its own `RATES_UPDATE_SECRET`.
- A same-origin Vercel deployment calls the function directly. For GitHub Pages set the repository variable `VITE_SHOP_API_URL` to the full HTTPS address of the hosted function. Set `SHOP_ORIGIN` on that function to the Pages origin without path or trailing slash. Rebuild the site. With no connected API the static site still offers a catalogue, estimates and WhatsApp enquiries.
- Configure a rate limit for the public request endpoint before accepting live bookings. The initial implementation stores one shop's queue in a single versioned record and checks for conflicting updates. For sustained high volumes, migrate orders to individual rows and add retention rules. Pickup names and notes are visible to the shop. This flow does not take payment or send notifications.
- For the installable app, serve the built site over HTTPS or localhost. The offline cache covers the application shell and previously loaded assets. Prices, booking, tracking and changes to the owner panel require a connection. On phones that do not show an install prompt, use the browser's Add to Home Screen action.

## Verification

`npm run test:shop` uses a temporary in-memory store. It covers price validity, owner access, device isolation, capacity, order stages and loyalty. Also run `npm run lint` and `npm run build`.
