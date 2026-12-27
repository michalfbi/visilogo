// English guides (/en/guides). Same fields and text format as data/guides.js.
export const guidesEn = [
  {
    slug: 'wordpress-critical-error-no-email',
    title: 'WordPress critical error, no email and no access to wp-admin: what to do',
    seoTitle: 'WordPress critical error, no email, no wp-admin | VisiLogo',
    excerpt:
      'Your content is almost certainly safe. When the recovery email never arrives, you can still switch off the broken plugin through your hosting panel. Here is the order that gets most sites back.',
    category: 'Broken sites',
    date: '2026-12-27',
    related: ['who-owns-my-website-and-domain'],
    form: {
      title: 'Would you rather hand this over?',
      text: 'Send us the address of your site. We find the cause free of charge and tell you the price before we change anything. A site-wide error starts at PLN 490 net.',
      need: 'Website repair: WordPress critical error (EN)',
    },
    content: `"There has been a critical error on this website" means a piece of PHP code stopped WordPress from building the page. It does not mean your posts, orders or images are gone. They sit in the database and in the uploads folder, untouched. Do not reinstall WordPress and do not delete anything yet.

## Why the email never came

WordPress has a recovery mode that emails the site administrator a special login link. Three things commonly get in the way:

- It goes to the administration email set in WordPress, which may belong to whoever built the site.
- It is sent straight from the web server. The [WordPress documentation](https://wordpress.org/documentation/article/recovery-mode/) warns that such messages can land in spam or be blocked.
- Recovery mode reacts to errors during a normal page load, not to errors in background tasks.

Check the spam folder of the administrator address first. If you find the message, note the plugin or theme it names, even if the link no longer works.

## Switch the plugin off without wp-admin

You need your hosting panel and its file manager, or an FTP program.

1. Make a copy of the files and the database, or confirm your host has one from yesterday.
2. Open \`wp-content/plugins\`.
3. Rename the folder of the plugin you suspect, for example \`some-plugin\` to \`some-plugin-off\`. WordPress deactivates it.
4. Reload the site.
5. No suspect? Rename the whole \`plugins\` folder to \`plugins-off\`. If the site comes back, restore the name and activate plugins one at a time until it breaks again.

If plugins are not the cause, do the same with your active theme in \`wp-content/themes\`. Leave at least one default theme there for WordPress to fall back on.

## It broke and nobody touched anything

Look at the PHP version in your hosting panel. Hosts retire old versions, and an outdated plugin can fail on the new one. Going back a version buys you time. The lasting fix is to update or replace the plugin.

Also check whether automatic updates ran overnight. The folder dates in \`wp-content/plugins\` will tell you.

## Read the actual error

In \`wp-config.php\`, above the line that says to stop editing, set:

- \`define('WP_DEBUG', true);\`
- \`define('WP_DEBUG_LOG', true);\`
- \`define('WP_DEBUG_DISPLAY', false);\`

Reload the site and open \`wp-content/debug.log\`. The line with "PHP Fatal error" contains a file path, and the path contains the name of the plugin or theme. Switch logging off afterwards and delete the file, because it reveals details about your site.

## Before you restore a backup

A full restore also rolls back everything since that backup. For a shop, that can mean lost orders. Switching off one plugin is reversible, a restore over live data is not.

## What to send someone who will fix it

- the address of the site,
- what changed last, if you know,
- the name of your hosting company,
- the error line from the log, if you got that far.

Do not send passwords in the first message. Anyone who can help will tell you a safe way to share access once you have agreed on a price.`,
  },
  {
    slug: 'who-owns-my-website-and-domain',
    title: 'Who owns my website and domain? How to check and get control back',
    seoTitle: 'Who owns my website and domain? How to check | VisiLogo',
    excerpt:
      'Domain, hosting, website and email are four separate things, and each can be in someone else’s name. Check them in this order, especially if your web designer has stopped replying. With a section on Polish .pl domains.',
    category: 'Access',
    date: '2026-12-27',
    related: ['wordpress-critical-error-no-email'],
    form: {
      title: 'We can help you find out what you control',
      text: 'Send us the address of your site. We check where the domain and hosting sit and tell you where to start, free of charge. Please do not send passwords.',
      need: 'Website repair: lost access (EN)',
    },
    content: `Paying for a website does not automatically put it in your name. The good news is that you can check most of it yourself in ten minutes.

## Four things to check

- **Domain:** your address. The most important one, because the website and email both depend on it.
- **Hosting:** the server where the files are.
- **The website itself:** the login to WordPress or another system.
- **Email** at your domain, which may be with yet another company.

## 1. The domain

Look it up at [lookup.icann.org](https://lookup.icann.org) for addresses such as .com, .net or .org. Country domains have their own registry search. You are looking for two things: the registrar, which is the company the domain is managed through, and the expiry date.

The owner's name is often hidden for privacy, so a hidden name does not mean the domain is not yours. Contact the registrar, say you believe you are the registrant, and ask how to prove it. They can confirm it once you do.

Write the expiry date down. If it is weeks away, renewal is now your most urgent job.

## 2. If the domain is in your name

You are in a strong position even without the password. Ask the registrar for account recovery and have an ID or company document and an old invoice ready. You can then stay, or move the domain to another registrar using a transfer code.

## 3. If it is in the designer's name

You need their cooperation, or a legal route. Keep it short and factual:

1. Write once by email and once by post. Name the domain, ask for it to be transferred to your company, give a deadline.
2. Collect evidence: invoices, the contract, your company registration, any trademark.
3. If there is no answer, talk to a lawyer before you start arguing in public.

Meanwhile you can run the business from a second address and move back later.

## 4. The hosting

Search your bank statements and inbox for whoever charges you for the server. If you pay, the account is probably yours and the host will restore access after checking your identity. If the designer paid, the host will usually not hand over files without them. In that case the site has to be rebuilt from what is publicly visible.

Do this today while the site is still online: save every page as a PDF and copy the text.

## 5. The WordPress login

This is the easy part. If the password reset goes to an address you cannot open, anyone with access to the hosting can change the administrator's email and password in the database.

## Polish .pl domains

We are based in Poland, so this is the case we can describe in detail.

- Search at [dns.pl/en/whois](https://www.dns.pl/en/whois). When the registrant is a company, its name is normally shown. Private individuals are hidden.
- To move a .pl domain you need an authinfo code. Under the [rules of the .pl registry](https://www.dns.pl/prawa_abonenta_domeny_pl) (page in Polish), the registrar has to issue it promptly when the registrant asks and may not make it conditional on an extra fee.
- If the registrar refuses even though you followed its procedure, the registrant can file a written complaint with NASK, which runs the .pl registry.
- After the paid period ends, a .pl domain stops working. There is normally a 30-day window to renew it before anyone else can register it.

You do not have to live in Poland to own a .pl domain, but the letters from a Polish registrar may well be in Polish.

## Once you have control

Change the passwords for the domain, hosting, website and email. Remove accounts you do not recognise. Put your own address as the registrar's contact, since that is where renewal reminders go. In your next contract, add one sentence: the domain and hosting are registered to the client, and access is handed over on completion.`,
  },
];

export const guideEnBySlug = (slug) => guidesEn.find((guide) => guide.slug === slug) || null;
