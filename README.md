# Hawi's Daily News

A calm news page that shows how different countries tell the same story.

**Try it:** https://hdizzles-daily-news.netlify.app

- **What it does:** reads 43 free feeds from around the world and shows five stories in each of six sections. No country gets more than two in a section
- **What's different:** open a big story and you see how outlets in other countries headlined it
- **What I'm testing:** whether AI would pick better stories than my simple rules. I set the bar before the first real round ([how the test works](#would-ai-pick-better))

<p>
  <img src="images/laptop.jpg" alt="The news page on a laptop, with a top story, six sections and a list of stories" width="66%">
  <img src="images/phone.jpg" alt="A story open on a phone, with headlines about it from other countries underneath" width="27%">
</p>

I built it with AI because I was tired of checking 20 different news sources.

## Why I built this

My dad taught me early on that every news source has a bias. It's in how they report things, but also in what they choose to report, and most of them put their own region first. So if you want to know what's going on, read news from different countries and make up your own mind.

I'm from Ethiopia and grew up in Germany, so that's what we did at home. Al Jazeera, CNN, the BBC, Ethiopian news, and the German news every day.

As an adult I struggle to keep up with all that. I wanted one page with the big stories from around the world, and not only the US. Some days I only have time to skim the headlines. Other days I want to sit down and read properly.

No country gets more than two stories in a section. I added that rule after counting where my stories were coming from, because having lots of sources didn't mean I was getting lots of perspectives.

## How it picks stories

The ranking is rules, with no AI. Each story's score adds up:

1. **Source:** a fixed weight between 1.00 and 1.15
2. **Freshness:** up to 1.5 points, fading over the day. The Economist and DW Business publish less often, so theirs fade over three days
3. **Keywords:** 0.25 points for each important word, such as "election" or "interest rate", up to three
4. **How big it is:** 0.3 points for each other country whose outlets are covering it, up to four. Two headlines count as the same story if they share three or more words, ignoring small ones like "the" and "after"

Then it picks five for each section:

- No country gets more than two stories in a section
- A story only appears once on the page
- Each feed gets one story, and only gets a second if there aren't enough others
- Feeds that cover several subjects are sorted by their own labels, so cricket doesn't end up in Business
- Stories older than three days are left out, even if that means a section has fewer than five
- Cartoons, discount codes and shopping guides are left out. So is help with household bills, in Business

Open a story and, if outlets in other countries cover it too, you see their headlines underneath: one per country, up to four. That's rules as well. Headlines match if they share three words, including names.

Some outlets charge for full articles. Those are marked "may need a subscription", and if a free outlet from the same country has the story, its headline is shown instead.

There is also a one-word mood for the day, worked out from the words in the headlines.

## Why I rebuilt it

Browsers can't read most news feeds directly, so version 1 went through three free public relays. It tried them one after another with no time limit, and waited for every feed before it showed anything. One slow relay held up the whole page.

By January 2027 none of the three relays worked. One had stopped allowing anonymous use. The app showed a loading screen and nothing else, and it had no way to tell me.

Version 2:

- has no relays. Netlify fetches each feed and serves it from this site (see `_redirects`)
- shows the last stories straight away and fetches new ones behind them
- gives up on a feed after ten seconds
- dropped six feeds that had closed or blocked access, and fixed seven that had moved or didn't load
- matches whole words. Version 1 counted "said" as a story about AI, because it contains "ai"

## Would AI pick better?

`eval.html` tests that. It takes the rules' five picks for each section, mixes them with 15 other recent stories, normally no more than three per feed, and shuffles them.

1. I pick my five without knowing which ones the rules chose
2. An AI picks from the same list
3. The page counts how many of my picks each one matched, next to what pure luck would score

I set the bar before the first real round, so I can't move it to suit the scores:

- **After five rounds:** if either one is ahead by 15 points or more, I stop there
- **Otherwise, after ten rounds:** the AI needs to be ahead by at least 10 points
- **Anything closer:** the rules stay. They're free and instant, and I can explain every pick

If both score close to luck, neither one knows what I like yet, and I'll look at what they missed. The rules and feeds are frozen until the test is over. Every round is on a different day, and the AI is Claude Haiku each time, because it's cheap enough that I'd really use it.

I run my own rounds in a Claude chat, which is quicker than the page. The story lists come from the live site, and the AI that picks is a separate one that can't see my answers.

**Results so far:** none yet. Three practice rounds don't count, because the rules changed after them.

Practice was still worth it. In the third round the rules matched none of my Business picks. The section was full of household energy bills, and The Economist and Nikkei Asia weren't getting a fair chance. I fixed that before starting.

What this doesn't test:

- It measures agreement with one person, me, not which news matters most
- Neither side knows my taste. I pick what I'd want to read, but the AI is asked for what matters most to someone with five minutes
- Five or ten days is a small test, so only a big gap means much

## How it's built

- I decide what it should do and test it. Claude Code writes the code
- Plain JavaScript and CSS in one HTML file, plus one for the eval
- Installs on a phone's home screen
- No accounts, API keys or tracking. Saved stories, reading history and eval picks stay in your browser

## Known issues

- "How big it is" only compares words in headlines. It misses stories that outlets word very differently, and sometimes links two that aren't related
- "Country" means where the outlet is based, not where the story happened. Outlets that cover the whole continent count as "Africa"
- Nikkei Asia's feed gives no dates, so its stories are treated as one day old and can't be checked for age

## Run it

The feeds only load through Netlify. Install the [Netlify CLI](https://docs.netlify.com/cli/get-started/), run `netlify dev` in this folder and open the address it gives you.
