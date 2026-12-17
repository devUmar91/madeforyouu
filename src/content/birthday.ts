/*
 * ============================================================
 *  EDIT ME — every name, message and caption lives in this file.
 *  Change the text between the quotes and save. Nothing else
 *  needs touching.
 *
 *  {delay} is replaced automatically with how late (or early)
 *  she opened the page, e.g. "5 minutes" or "2 hours and 10 minutes".
 * ============================================================
 */

export const content = {
  herName: "Lalaaa",
  fromName: "Umar",

  /** Midnight at the start of her birthday, Islamabad time (UTC+5). */
  birthdayStart: "2026-12-18T00:00:00+05:00",
  /** Shown under the big heading. */
  birthdayLabel: "18 December 2026",

  welcome: {
    eyebrow: "For yaa",
    line: "Someone very special has a birthday today...",
    button: "Opennn itt 🎁",
    returningLine:
      "WAITTT 😭 You're back again to see your surprise?? Khairrr, let's gooo! 💗",
    returningButton: "Let's gooo 💗",
  },

  arrival: {
    early:
      "Oyeee, you're {delay} early! Patience was never your thing 👀... khairr, since you're already here, come in. 💗",
    onTime:
      "Exactly at midnight?!jeoo Punctual, I'm impressed. Your little surprise was waiting right here for you. 💗",
    late: "Madammm, {delay} late?? 😭 But khairrr, you're forgiven. This little surprise was waiting for you! 💗",
    veryLate:
      "{delay} late, Madam?! 😭 I've been sitting here collecting dust... khairrr, your birthday doesn't expire. Come in! 💗",
    button: "Okay okay, show me 🥺",
  },

  celebration: {
    heading: "Happiesttt Birthdayyy",
    subline: "Today the whole world gets to celebrate you.",
    cakeHint: "tap the cake to make a wish",
    cakeWished: "Wish made ✨ I hope it comes true faster than you expect.",
    balloonPops: [
      "Pop! 🎈 That one was full of good wishes.",
      "Heyyy, those were decoration 😭",
      "Okay, one more and I'm telling on you 🎈",
      "Fine, pop them all. It's your day. 💗",
    ],
    letterButton: "Read your letter 💌",
  },

  letter: {
    greeting: "Dear Laiba,",
    paragraphs: [
      "Happy birthday! 🎂 I really wanted to do something achi sii lekin zara se masly walii baat thi, so instead of a boring text at midnight, I made you a cuutuu corner of the internet.",
      "You're one of those rare people who makes ordinary days feel soo khoobsoorat. You listen properly, you laugh at the right moments (and sometimes the wrong ones 😭), and you somehow always know what to say.",
      "I hope this year is gentle with you. I hope it brings you good food, good sleep, good news, and more reasons to smile than you can count.",
      "Thank you for being exactly who you are. Never change... aiii samajj?,Mmmwaaahhhh💗",
    ],
    signOff: "Always cheering for you,",
    skip: "Skip the typing",
    giftsButton: "There's more… open your gifts 🎁",
  },

  gifts: {
    heading: "Ap k liyee",
    subline: "Four tiny presents. Tap each one to unwrap it.",
    tapToOpen: "Tap to open",
    opened: "Opened ♡",
    close: "Close",
    progress: "Open all four to unlock one last thing ({opened}/4)",

    letter: {
      emoji: "💌",
      title: "A little letter",
      heading: "Just between us",
      body: "If nobody has told you today: you are doing so much better than you think. I'm really, really glad you exist, and I'm lucky that I get to call you my friend and joo bhii. Keep this one and read it on the hard days. 🤍",
    },
    bouquet: {
      emoji: "🌷",
      title: "A bouquet for you",
      heading: "Flowers that never wilt",
      body: "Real ones would not survive the delivery, so here are some that stay fresh forever. Peonies, tulips and a little lavender — soft, like youu.",
    },
    surprise: {
      emoji: "🎁",
      title: "A tiny surprise",
      heading: "One birthday coupon",
      couponTitle: "Good for one treat of your choice",
      couponBody:
        "Kuch b lena, I'll pay, zero complaints. Valid forever. Non-transferable. Screenshots accepted as proof. 😌",
    },
    reminder: {
      emoji: "✨",
      title: "A reminder",
      heading: "Things I appreciate about you",
      items: [
        "The way you actually listen when someone talks.",
        "Your laugh — it is genuinely contagious.",
        "How you remember the small things about people.",
        "That you're soft-hearted and still so strong.",
        "How you make everyone around you feel comfortable.",
        "That you never stopped being yourself.",
      ],
    },
  },

  finale: {
    teaser: "One last thing…",
    button: "Tap for the final surprise ✨",
    heading: "Happy Birthday, Laibaaaa cutuuu chunnuu munuuu",
    message:
      "I hope this lill corner of the internet made you smile. You deserve all the happiness in the world. 💗",
    signOff: "With love,",
    replay: "Watch it all again",
    heartTaps: ["💗", "You're loved!", "Still your birthday 🎂", "Okay stop poking me 😭"],
  },

  music: {
    play: "Play music",
    pause: "Pause music",
  },
};

export type BirthdayContent = typeof content;
