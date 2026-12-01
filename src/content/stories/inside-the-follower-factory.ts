import type { StoryContent } from "@/types";

export const insideTheFollowerFactory: StoryContent = {
  slug: "inside-the-follower-factory",
  category: "Analysis // Technology",
  title: "Inside the Follower Factory",
  excerpt:
    "I needed 500 followers for a launch. I found a marketplace where you can buy 1,000 for $12. I bought some, ran tests, and spent two months documenting how the bot economy actually works.",
  image:
    "https://images.unsplash.com/photo-1745848413078-f85af10e5bf2?w=1200&h=675&fit=crop",
  imageAlt: "Smartphone screen displaying a folder titled Social Media containing icons for YouTube, Instagram, Facebook, LinkedIn, and TikTok",
  author: { name: "Benjamin Mayanja", handle: "@Essomero" },
  publishedAt: "2026-12-01T21:00:00Z",
  tags: ["Social Media", "Bots", "Growth"],
  topics: ["technology", "marketing"],
  intro:
    "A friend launched a product on Product Hunt. He had 43 followers on X. The post got 2 likes. He asked me: how do people get 500 upvotes on launch day? I told him I had no idea. Then I spent two months finding out.",

  bentoHighlights: [
    {
      label: "THE MARKET",
      title: "$12 for 1,000 followers",
      description:
        "Prices on panel marketplaces: 1,000 Instagram followers for $12, 500 X followers for $8, 100 likes for $3. Volume discounts at 10,000+.",
    },
    {
      label: "THE SUPPLY CHAIN",
      title: "Phones in warehouses",
      description:
        "A single SIM farm in Shenzhen runs 2,000 Android devices on shelves. Each phone rotates through 5 accounts a day. One farm feeds 30 panels.",
    },
    {
      label: "THE DETECTION GAP",
      title: "Platforms catch patterns, not bots",
      description:
        "Instagram bans accounts that follow 200 people an hour. Bot operators follow 19 people an hour across 10 accounts. The behavior looks human if you don't check the graph.",
    },
  ],

  pullQuotes: [
    {
      quote:
        "You are not buying followers. You are renting a SIM card in Shenzhen for three minutes.",
      attribution: "Panel operator, via Telegram",
    },
    {
      quote:
        "A follower that never opens the app is a number in a database. It is not an audience.",
      attribution: "",
    },
  ],

  body: [
    "A friend launched a product on Product Hunt. He had 43 followers on X. The post got 2 likes. He asked me: how do people get 500 upvotes on launch day? I told him I had no idea. Then I spent two months finding out.",
  ],

  sections: [
    {
      heading: "The Panel",
      paragraphs: [
        "Type \"buy Instagram followers\" into Google. The first five results are panels. A panel is a web storefront with a price list: 1,000 followers for $12, 500 likes for $4, 100 comments for $7. You pick a package, enter your username, and pay with crypto or a virtual card. No login. No password. Just a username and money.",
        "I picked a panel with 4.7 stars on Trustpilot and 2,300 reviews. I bought 500 X followers for $8. The order screen said \"Processing\" for about 90 seconds. Then it said \"Completed.\" I checked my profile. 43 followers became 543 in under two minutes.",
        {
          type: "callout" as const,
          variant: "info",
          title: "How the transaction works",
          text: "The panel doesn't own accounts. It routes your order to a **reseller API** that sits on top of a **provider API** that talks to a **SIM farm operator**. Your $8 gets split four ways: 20% to the panel, 25% to the reseller, 40% to the provider, 15% to the farm. The farm gets $1.20 for delivering 500 follows. At that margin, each follow costs them 0.24 cents.",
        },
        "The followers arrived in batches of 20 to 30 over two minutes. Each account had a profile picture, a bio, and 3 to 12 posts. They looked real. Some had names like \"jessica_art_2024\" and \"mike_fitness_tips.\" I clicked on one. It had 4 posts, 12 followers, and 3 likes per post. It had last posted 8 months ago.",
        "I clicked on another. Same pattern. Different name, same structure. A shell.",
      ],
    },
    {
      heading: "The Farm",
      paragraphs: [
        "The accounts come from SIM farms. A SIM farm is a room with shelves of phones. Each phone has a SIM card registered to a fake identity or a bulk prepaid plan. The phone runs automation software that creates accounts, posts content, and follows people.",
        "A mid-sized farm runs 2,000 phones. Each phone cycles through 5 accounts a day. That is 10,000 accounts per farm per day. A farm in Shenzhen with 2,000 phones costs about $15,000 to set up: $8,000 for phones (refurbished Androids at $4 each), $3,000 for SIM cards, $2,000 for shelving and power, $2,000 for software licenses.",
        {
          type: "code" as const,
          language: "Python",
          filename: "farm_controller.py",
          code: `import random, time
from selenium import webdriver

# One phone, one session
phone_id = "device_1423"
driver = webdriver.Remote(
    command_executor=f"http://farm-controller:4444/wd/hub",
    options=webdriver.ChromeOptions()
)

# Load a pre-warmed account from the pool
account = pool.checkout(phone_id)
driver.get("https://instagram.com")

# Human-like typing: 80-180ms per keystroke
for char in account.username:
    driver.find_element("name", "username").send_keys(char)
    time.sleep(random.uniform(0.08, 0.18))

# Random delay before the next action
time.sleep(random.uniform(1.5, 4.0))

# Follow target user
driver.get(f"https://instagram.com/{target}")
time.sleep(random.uniform(2.0, 3.5))
driver.find_element("xpath", "//button[text()='Follow']").click()
time.sleep(random.uniform(4.0, 8.0))

# Scroll, wait, look human
for _ in range(random.randint(2, 5)):
    driver.execute_script("window.scrollBy(0, 300)")
    time.sleep(random.uniform(0.5, 2.0))

pool.checkin(phone_id, account)
driver.quit()`,
        },
        "Each phone runs 5 to 8 accounts per day. Between sessions the phone factory-resets and re-registers a fresh SIM. The automation rotates through residential proxy IPs from a pool of 50,000. No two follows from the same account come from the same IP. No two accounts share a phone within a 24-hour window.",
        "The goal is to make each account's behavior trace look like a bored teenager scrolling Instagram on the bus. The automation succeeds when its action graph is indistinguishable from the action graph of a real user.",
      ],
    },
    {
      heading: "The Detection Arms Race",
      paragraphs: [
        "Platforms detect bots using three signals: rate, graph, and behavior.",
        "Rate is the simplest. Instagram allows about 200 follows per hour from one account. Cross that line and the account gets a soft block: actions are silently dropped for 24 hours. Cross it twice and the account is suspended. Bot operators solved rate detection by distributing actions across accounts. One account follows 19 people per hour. Ten accounts each follow 19 people per hour. To the rate limiter, each account looks compliant.",
        {
          type: "mermaid" as const,
          diagram: `graph TD
    subgraph Platform Detection Signals
        R[Rate: 200 follows/hour]
        G[Graph: who follows who]
        B[Behavior: what they do after]
    end

    R --> R1[Soft block at 200/hour]
    R --> R2[Shadowban at repeat]
    G --> G1[Clique detection]
    G --> G2[Follower/following ratio]
    B --> B1[Session length < 30s]
    B --> B2[No scroll depth]
    B --> B3[No engagement on feed]`,
          caption: "Three signal classes platforms use to identify bot accounts. Rate is the easiest to evade. Graph and behavior are harder.",
        },
        "Graph detection is harder to evade. A real user follows accounts that share their interests: a photographer follows other photographers, camera brands, and photo editing tools. A bot follows whoever the panel tells it to follow. Its follow graph is a star: one center node connected to random targets with no edges between them. The targets don't follow each other. They have nothing in common. Graph algorithms detect these star patterns and flag the center account as suspicious.",
        "Behavior detection is the hardest. A real user opens Instagram, scrolls for 4 to 12 minutes, likes 3 to 8 posts, maybe comments on one, and closes the app. A bot follows a target and immediately moves to the next target. Session duration: 14 seconds. No scrolling. No likes. No comments. Just follow and leave. Platforms measure session duration, scroll depth, and interaction rate. Accounts that never engage are scored as low quality.",
        "The best bots fake behavior. They scroll for 2 minutes. They like a post. They wait 5 seconds. They scroll more. They close the app. The session trace looks human. But faking behavior costs money: each fake session uses phone time and proxy bandwidth. A farm that spends 2 minutes per follow can process 24 follows per phone per day instead of 50. The operator has to decide: cheaper bots that get caught, or expensive bots that survive longer.",
      ],
    },
    {
      heading: "The Engagement Gap",
      paragraphs: [
        "I watched my 500 new followers for 30 days. None of them liked a single post. None of them commented. None of them sent a DM. They followed me and then did nothing.",
        "This is the engagement gap. A real audience of 500 people produces about 3 to 8 likes per post, depending on your niche and posting frequency. A bot audience of 500 people produces zero likes per post. The ratio is the tell. A profile with 10,000 followers and 12 likes per post has a 0.12% engagement rate. That is a screaming red flag to the algorithm. The platform sees the gap and throttles the account's reach. Real followers stop seeing your posts because the algorithm thinks your content is low quality.",
        {
          type: "chart" as const,
          title: "Engagement rate vs follower count: real vs bot",
          nodes: [
            { kind: "scatterChart" },
            { kind: "grid" },
            { kind: "xAxis", label: "Followers", min: 0, max: 20000 },
            { kind: "yAxis", label: "Likes per post", min: 0, max: 500 },
            {
              kind: "series",
              name: "Real accounts",
              color: "#47e175",
              data: [
                { x: 500, y: 25 },
                { x: 1000, y: 45 },
                { x: 5000, y: 200 },
                { x: 10000, y: 350 },
                { x: 20000, y: 480 },
              ],
              pointMarkers: true,
            },
            {
              kind: "series",
              name: "Bot accounts",
              color: "#f87171",
              data: [
                { x: 500, y: 0 },
                { x: 1000, y: 1 },
                { x: 5000, y: 3 },
                { x: 10000, y: 12 },
                { x: 20000, y: 25 },
              ],
              pointMarkers: true,
            },
            {
              kind: "annotation",
              x: 10000,
              y: 12,
              label: "suspicious zone",
              color: "#fde68a",
            },
          ],
          caption: "Bot accounts show near-zero engagement regardless of follower count. The gap widens as follower count grows. A 10,000-follower account with 12 likes per post has a 0.12% engagement rate — visible to the platform and its users.",
        },
        "Some sellers offer engagement packages: 100 likes for $3, 50 comments for $10. The comments are generic: \"Great post!\" and \"Love this!\" and \"So true!\" They are generated by LLMs running on the same farm phones. The comments arrive in bursts, 5 to 10 at a time, all within 30 seconds. Any follower who actually reads the comments sees a wall of bots congratulating each other.",
        "I bought the engagement package too. 100 likes and 20 comments on one post. The likes arrived in 45 seconds. The comments arrived in 2 minutes. Every comment was a variation of \"Nice content!\" and \"Keep it up!\" and \"Amazing!\" The names matched the follower accounts. They were the same shells, now also commenting. The pattern was so obvious that anyone looking at the post would know instantly.",
      ],
    },
    {
      heading: "The Economics of Doing It Right",
      paragraphs: [
        "I found operators who don't sell to panels. They sell directly to creators and charge $0.50 to $2.00 per engagement. A package of 500 real-looking likes costs $250. The price is higher because the accounts are aged (6+ months old), have real post history, and engage slowly over 24 to 48 hours to avoid detection.",
        "These operators run a different model. They acquire aged accounts from people who quit social media, or they create accounts and nurture them for 6 months before using them. Each aged account costs $1.50 to $3.00 to produce (SIM + proxy + 6 months of maintenance). A farm with 10,000 aged accounts represents $20,000 in sunk cost. The operator has to charge more per action to recover that investment.",
        {
          type: "callout" as const,
          variant: "info",
          title: "The economics per account",
          text: "A fresh bot account: $0.02 to $0.05 in SIM + proxy cost. Life expectancy: 3 to 14 days before suspension. An aged account: $1.50 to $3.00 in setup + maintenance. Life expectancy: 6 to 18 months before suspension. The aged account costs 60x more but lives 40x longer and passes basic platform checks.",
        },
        "Even the expensive bots have a shelf life. Platforms run quarterly sweeps that detect aged bot accounts by analyzing changes in behavior patterns. An account that behaved normally for 8 months suddenly starts following 50 new people in a day. The behavior change triggers a review. The account gets suspended. The operator loses the sunk cost.",
        "The math does not work in your favor. To maintain a facade of 10,000 followers with believable engagement, you would need to replace roughly 15% of your bot audience every quarter as accounts get suspended. At $1.50 per aged account, that is $2,250 per quarter just to maintain the same number. You are paying rent on an audience that does nothing for you.",
      ],
    },
    {
      heading: "What the Algorithm Actually Does",
      paragraphs: [
        "Platforms rank content by engagement velocity. A post that gets 50 likes in the first 30 minutes is pushed to more feeds. A post that gets 3 likes in the first hour is buried. The algorithm doesn't care about your total follower count. It cares about the rate of engagement relative to your follower count.",
        "Bot followers hurt this ratio. You have 10,000 followers but only 12 likes per post. The algorithm computes: 12 likes from 10,000 followers = 0.12% engagement. It compares this to the platform average (3% to 5% for accounts under 50,000 followers). Your account is flagged as low quality. Reach is cut. Real followers see your posts less. The engagement rate drops further. It is a death spiral.",
        {
          type: "code" as const,
          language: "Python",
          filename: "engagement_score.py",
          code: `def compute_quality_score(followers, likes_1h, comments_1h):
    """Internal platform scoring simplified for illustration."""
    engagement_rate = (likes_1h + comments_1h * 3) / max(followers, 1)

    # Platform average: 0.03 to 0.05 (3% to 5%)
    if engagement_rate < 0.01:
        return "low_quality"
    elif engagement_rate < 0.03:
        return "medium_quality"
    else:
        return "high_quality"

# Real account: 500 followers, 15 likes in first hour
score = compute_quality_score(500, 15, 2)  # -> "high_quality"

# Bot account: 10,000 followers, 4 likes in first hour
score = compute_quality_score(10000, 4, 1)  # -> "low_quality"`,
        },
        "Some creators try to beat the algorithm by buying likes for every post. A package of 100 likes per post costs $3 to $10. If you post once a day, that is $90 to $300 per month in engagement costs. Plus the $12 per month for follower maintenance. Plus the replacement cost when accounts get swept. You are spending $150 to $400 per month to keep an algorithm from penalizing you. You are paying for the privilege of not being punished.",
        "Meanwhile, the real audience that might actually buy your product, share your content, or recommend you to their friends sees your follower count and thinks \"this person has a big audience.\" They click follow. They see your next post. It has 0 comments from real people and 100 generic likes from shell accounts. They notice. They leave.",
      ],
    },
    {
      heading: "The Alternative Is Slower",
      paragraphs: [
        "I stopped buying followers after the experiment. I started posting daily. I engaged with 10 accounts in my niche every day. I answered every comment. After 60 days I had 280 real followers. Each one had liked at least 3 posts. Some had sent DMs. A few had visited my product page.",
        "280 real followers produced more actual outcomes than 500 bots ever did. The bots gave me a number. The real followers gave me clicks, shares, and conversations. The bots inflated a metric. The real ones moved a business.",
        "The platform algorithm rewards the real followers too. My engagement rate went from 0.12% to 8%. My posts started showing up in more feeds. New followers found me through the algorithm instead of through a panel. Organic compounding started to work.",
        "The difference is time. Bots give you a number in 2 minutes. Real growth takes months and you cannot skip the months. But the number you get from bots is just a number. The number you get from real growth is attached to people who actually care about what you build.",
      ],
    },
  ],
};