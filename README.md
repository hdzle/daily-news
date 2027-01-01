# Hawi's Daily News

A one-page news briefing. It reads 36 free feeds from newsrooms around the world and shows the five top stories in each of six sections: World, Politics, Business, AI & Tech, Culture and Sports.

I built it with AI because I was tired of checking 20 different news sources.

**Try it:** https://hdizzles-daily-news.netlify.app

## How it picks stories

The ranking is rules. There is no AI in it. Each story's score adds up:

1. **Source:** a weight between 1.00 and 1.15 that I set by hand
2. **Freshness:** up to 1.5 points, fading over the day
3. **Keywords:** 0.25 points for each important word, such as "election" or "interest rate", up to three

Headlines that start the same way are merged. Then each feed gets one story per section, and only gets a second if there aren't enough others. Stories older than three days are left out, even if that means a section has fewer than five.

There is also a one-word "vibe" for the day, worked out from the words in the headlines.

## It was slow, then it stopped. Here's why

Browsers can't read most news feeds directly, so version 1 went through three free public relays. It tried them one after another with no time limit, and waited for every feed before it showed anything. One slow relay held up the whole page.

By January 2027 none of the three relays worked. One had stopped allowing anonymous use. The app showed a loading screen and nothing else, and it had no way to tell me.

Version 2:

- has no relays. Netlify fetches each feed and serves it from this site (see `_redirects`)
- shows the last stories straight away and fetches new ones behind them
- gives up on a feed after ten seconds
- dropped six feeds that had closed or blocked access, and fixed seven that had moved or didn't load
- matches whole words. Version 1 counted "said" as a story about AI, because it contains "ai"

## Would AI pick better?

`eval.html` tests that. It takes the rules' five picks for each section, mixes them with 15 other recent stories and shuffles them.

1. I pick my five without knowing which ones the rules chose
2. An AI picks from the same list
3. The page counts how many of my picks each one matched, next to what pure luck would score

The plan: ten rounds on different days. I'll only swap the rules for AI if it matches clearly more of my picks, because the rules are free and instant.

**Results so far:** none yet. Two practice rounds don't count, because the rules changed after them.

What this doesn't test: it measures agreement with one person, me, not which news matters most.

## How it's built

- Plain JavaScript and CSS in one HTML file, plus one for the eval
- Installs on a phone's home screen
- No accounts, API keys or tracking. Saved stories, reading history and eval picks stay in your browser

## Known issues

- Nikkei Asia's feed gives no dates, so its stories rank low and can't be checked for age

## Run it

The feeds only load through Netlify. Install the [Netlify CLI](https://docs.netlify.com/cli/get-started/), run `netlify dev` in this folder and open the address it gives you.
