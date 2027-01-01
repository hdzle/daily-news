# Hawi's Daily News

A calm news page with stories from around the world.

**Try it:** https://hdizzles-daily-news.netlify.app

- It reads 43 free news feeds and shows you five stories in each section: World, Politics, Business, AI & Tech, Culture and Sports
- No country gets more than two stories in a section, so it's not all UK and US news
- If other countries are covering a story too, you can see their headlines under it
- There's no AI in it yet. I'm [testing whether AI would pick better stories](#would-ai-pick-better) before I add any

<p>
  <img src="images/laptop.jpg" alt="The news page on a laptop, with a top story, six sections and a list of stories" width="66%">
  <img src="images/phone.jpg" alt="A story open on a phone, with headlines about it from other countries underneath" width="27%">
</p>

## Why I built this

My dad taught me early on that every news source has a bias. It's in how they report things, but also in what they choose to report, and most of them put their own region first. So if you want to know what's going on, read news from different countries and make up your own mind.

I'm from Ethiopia and grew up in Germany, so that's what we did at home. Al Jazeera, CNN, the BBC, Ethiopian news, and the German news every day.

As an adult I struggle to keep up with all that. I wanted one page with the big stories from around the world, and not only the US. Some days I only have time to skim the headlines. Other days I want to sit down and read properly.

At first I had lots of sources, but most of the stories still came from the UK and US. That's why no country gets more than two stories in a section now.

## How it picks stories

Every story gets points. In each section, the five stories with the most points get shown.

A story gets more points if:

- **It's new.** This counts the most. A story from an hour ago usually beats one from yesterday
- **Lots of countries are covering it.** If outlets in five countries are writing about the same thing, it's probably big
- **The headline has an important word in it,** like "election", "ceasefire" or "interest rate"
- **It comes from certain outlets.** Some get a small head start, but not enough to beat big news

Then there are a few limits:

- Two stories per country in each section, at most
- The same story never shows up twice
- Nothing older than three days
- No cartoons, discount codes or shopping guides

How does it know two outlets are covering the same story? It looks for headlines that share at least three words. It's simple, and it gets it wrong sometimes.

Some outlets make you pay to read the full article. Those say "may need a subscription".

<details>
<summary>The exact points, if you want them</summary>

- New: up to 1.5 points, mostly gone after two days. The Economist and DW Business publish less often, so their stories lose points more slowly
- Other countries covering it: 0.3 points each, for up to four countries
- Important words: 0.25 points each, for up to three words
- Outlet: between 1.00 and 1.15 points

The code is in `index.html`. Look for `scoreItem` and `groupByCategory`.

</details>

## Why I rebuilt it

The first version was slow, and then it stopped working. Nothing told me it was broken.

It was slow because it waited for every single feed before it showed anything. One slow feed held up the whole page.

It broke because websites aren't allowed to read most news feeds directly, so I was using three free services to fetch them for me. By New Year's Day 2027, none of them worked.

What's different now:

- My own site fetches the feeds (through Netlify, which hosts it)
- You see the last saved stories straight away while new ones load
- If a feed takes longer than ten seconds, it gets skipped

I also found out that the old version thought every story with the word "said" in it was about AI, because "said" has the letters "ai" in it. That's fixed too.

## Would AI pick better?

I don't know yet, so I'm testing it. The plan is one round a day:

1. For each section I get a list of 20 stories. Five are the ones my app picked, and the other 15 are other recent stories. They're mixed up, so I don't know which is which
2. I pick the five I'd want to read
3. An AI (Claude Haiku) picks five from the same list, without seeing my answers
4. I check who picked more of the same stories as me, the app or the AI

Guessing would get about 25% right, so both need to do better than that.

I decided what counts as winning before the first real round, so I can't change my mind when I see the scores:

- **After five rounds,** if one is ahead by 15 percentage points (like 50% against 35%), I stop
- **If not, I do ten rounds.** AI then needs to be ahead by at least 10
- **If it's close, I won't use AI.** What I have now is free and fast, and I can explain why it picked something

I'm not changing how the app picks stories until the test is done.

**Results so far:** none yet. I did three practice rounds, but they don't count because I changed things afterwards. They were still useful. In one of them, the app didn't get a single one of my Business picks, because the section was full of stories about household energy bills.

It's a small test, and I'm the only person doing it. It tells me what I like to read, not what the most important news is. The AI also gets asked for the stories that matter most, which isn't always what I feel like reading.

You can try it with your own picks on the [test page](https://hdizzles-daily-news.netlify.app/eval.html). Open the news page first so it has stories to show you. You'll also need an AI chat to paste the list into.

## How it's built

- I decide what it should do, and I use it and test it. Claude Code writes the code
- It's plain HTML, CSS and JavaScript, with no framework
- You can add it to your phone's home screen like an app
- No accounts and no tracking. What you save and read stays in your browser

## What doesn't work well yet

- "Same story, different angle" often shows you a different newspaper saying the same thing. I want to work out what a different angle really means
- It sometimes misses that two headlines are about the same story, or links two that aren't
- The flag shows where the outlet is based, not where the story happened

## Run it yourself

You need the [Netlify CLI](https://docs.netlify.com/cli/get-started/), because the feeds don't load without it. Run `netlify dev` in this folder and open the address it gives you.
