# Hawi's Daily News

A calm news page with stories from around the world.

**Try it:** https://hdizzles-daily-news.netlify.app

- It reads 43 free news feeds and shows you five stories in each section: World, Politics, Business, AI & Tech, Culture and Sports
- No country gets more than two stories in a section, so it isn't all UK and US news
- If other countries are covering a story too, you can see their headlines under it
- There's no AI in it yet: I'm [testing whether AI would pick better stories](#would-ai-pick-better) before I add any

<p>
  <img src="images/laptop.jpg" alt="The news page on a laptop, with a top story, six sections and a list of stories" width="66%">
  <img src="images/phone.jpg" alt="A story open on a phone, with headlines about it from other countries underneath" width="27%">
</p>

## Why I built this

My dad taught me early on that every news source has a bias. It's in how they report things, but also in what they choose to report, and most of them put their own region first. So if you want to know what's going on, read news from different countries and make up your own mind.

I'm from Ethiopia and grew up in Germany, so that's what we did at home. Al Jazeera, CNN, the BBC, Ethiopian news, and the German news every day.

As an adult I struggle to keep up with all that. I wanted one page with the big stories from around the world, and not only the US. Some days I only have time to skim the headlines; other days I want to sit down and read properly.

At first I had lots of sources, but most of the stories still came from the UK and US, which is why no country gets more than two stories in a section now.

I built the first version in May 2026, used it for a while and then moved on to other things, without ever going back to fix what was wrong with it. I came back to it on New Year's Day 2027, rebuilt it and put it on GitHub. It's the first project I'm building in public, so you'll see the mistakes and the changes as well as the finished bits.

## How it picks stories

Every story gets points, and the five with the most points in each section are the ones you see. A story gets more points if:

- **It's new:** this counts the most, so a story from an hour ago usually beats one from yesterday
- **Lots of countries are covering it:** if outlets in five countries are writing about the same thing, it's probably big
- **The headline has an important word in it:** something like "election", "ceasefire" or "interest rate"
- **It comes from certain outlets:** some get a small head start, but not enough to beat big news

Then there are a few limits:

- Two stories per country in each section, at most
- The same story never shows up twice
- Nothing older than three days
- No cartoons, discount codes or shopping guides

To work out if two outlets are covering the same story, it looks for headlines that share at least three words; it's a simple trick, and it does get it wrong sometimes.

Some outlets make you pay to read the full article, so those say "may need a subscription".

<details>
<summary>The exact points, if you want them</summary>

- New: up to 1.5 points, mostly gone after two days (The Economist and DW Business publish less often, so their stories lose points more slowly)
- Other countries covering it: 0.3 points each, for up to four countries
- Important words: 0.25 points each, for up to three words
- Outlet: between 1.00 and 1.15 points

The code is in `index.html`, under `scoreItem` and `groupByCategory`.

</details>

## Why I rebuilt it

The first version was slow, and then it stopped working altogether, without anything telling me it was broken.

It was slow because it waited for every single feed before it showed anything, so one slow feed held up the whole page. It broke because websites aren't allowed to read most news feeds directly: I was using three free services to fetch them for me, and by New Year's Day 2027 none of them worked.

Now my own site fetches the feeds (through Netlify, which hosts it), you see the last saved stories while the new ones load, and any feed that takes longer than ten seconds gets skipped.

I also found out that the old version thought every story with the word "said" in it was about AI, because "said" has the letters "ai" in it. That's fixed too.

## Would AI pick better?

I don't know yet, so I'm testing it. The plan is one round a day:

1. For each section I get a list of 20 stories: five are the ones my app picked and the other 15 are just recent, all mixed up so I don't know which is which
2. I pick the five I'd want to read
3. An AI (Claude Haiku) picks five from the same list, without seeing my answers
4. I check who picked more of the same stories as me, the app or the AI

Guessing would get about 25% right, so both need to do better than that.

I decided what counts as winning before the first real round, so I can't change my mind when I see the scores:

- **After five rounds:** if one is ahead by 15 percentage points (like 50% against 35%), I stop there
- **After ten rounds:** if it was too close at five, I keep going, and AI then needs to be ahead by at least 10
- **If it's still close:** I won't use AI, because what I have now is free and fast, and I can explain why it picked something

I'm not changing how the app picks stories until the test is done.

**Results so far:** none yet. I did three practice rounds, which don't count because I changed things afterwards, but they were still useful: in one of them the app didn't get a single one of my Business picks, because the section was full of stories about household energy bills.

It's a small test and I'm the only person doing it, so it tells me what I like to read, not what the most important news is. The AI also gets asked for the stories that matter most, which isn't always what I feel like reading.

You can try it with your own picks on the [test page](https://hdizzles-daily-news.netlify.app/eval.html); just open the news page first so it has stories to show you, and have an AI chat ready to paste the list into.

## How it's built

- I decide what it should do, use it and test it, and Claude Code writes the code
- It's plain HTML, CSS and JavaScript, with no framework
- You can add it to your phone's home screen like an app
- There are no accounts and no tracking: what you save and read stays in your browser

## What doesn't work well yet

- "Same story, different angle" often shows you a different newspaper saying the same thing, so I want to work out what a different angle really means
- It sometimes misses that two headlines are about the same story, or links two that aren't
- The flag shows where the outlet is based, not where the story happened

## Run it yourself

You need the [Netlify CLI](https://docs.netlify.com/cli/get-started/), because the feeds don't load without it; then run `netlify dev` in this folder and open the address it gives you.
