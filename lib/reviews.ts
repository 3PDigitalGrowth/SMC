// Client reviews reproduced from the firm's public Google profile
// (Steven M Clark Lawyers, Gawler South: 37 reviews, 4.8 stars, pulled
// 11 Dec 2026). Quotes are word for word from each review, cut only at a
// sentence boundary; spelling and punctuation are the reviewer's own, apart
// from straight apostrophes and single spaces. Names follow the home page:
// first name and surname initial.
//
// Steven signs off every quote before it goes live (docs/local/2026-10-28-map-pack-kit.md,
// section 4). Placement rules, so no page implies what a named reviewer's
// matter was:
// - A review that names the work (an estate, a will) goes on that area's pages.
// - Every other page shows reviews about how the firm deals with people, under
//   an intro saying they come from all kinds of matters.
// - No reviews on criminal, traffic, intervention order, insolvency, personal
//   injury or compensation pages until Steven decides on them.

import type { Testimonial } from '@/components/home/Testimonials'

const R = {
  steveS: {
    quote:
      "I was very impressed and extremely grateful to Sophie Clark and the team at Steven M Clark for their kind assistance and administration of my mother's estate. They provided guidance at every step of the way at what is a difficult time for any family.",
    author: 'Steve S.',
    rating: 5,
  },
  taniaC: {
    quote:
      "Jack and Sophie did an exceptional job looking after my father's will for our family. They explained things we didn't know, and everything that needed to happen to get it all sorted.",
    author: 'Tania C.',
    rating: 5,
  },
  tonyC: {
    quote:
      'Steven and his team supported my dad for 20+ years. My dad chose wisely! As an expat with us as family based overseas, the closing down of his estate on his passing could have been a nightmare.',
    author: 'Tony C.',
    context: 'Estate · long-term client',
    rating: 5,
  },
  andreaM: {
    quote:
      'Very helpful, professional and dealt with our situation with sympathy and nothing was too much trouble.',
    author: 'Andrea M.',
    rating: 5,
  },
  russellP: {
    quote:
      'Steven and his team are very professional, caring and take the time to listen and explain how they set out to achieve the best outcome possible for you, the client',
    author: 'Russell P.',
    rating: 5,
  },
  jessicaN: {
    quote:
      'Zahra was not only extremely professional but kind, caring & compassionate through my whole process. She was accessible & prompt in replies and I always felt supported.',
    author: 'Jessica N.',
    rating: 5,
  },
  jessicaL: {
    quote:
      'Rather than feeling like just another client, I felt like I was part of a small family firm where my circumstances genuinely mattered. I always felt heard, supported and confident that I was in good hands.',
    author: 'Jessica L.',
    rating: 5,
  },
  steveV: {
    quote:
      'For someone who has never had the need for legal services, I found Steve and his team to be very helpful and understanding. Steve explained everything so that I understood what was expected.',
    author: 'Steve V.',
    rating: 5,
  },
  cherylM: {
    quote:
      'Professional but friendly, responsive to emails and follows up to get results. Highly recommend',
    author: 'Cheryl M.',
    rating: 5,
  },
  frederickM: {
    quote:
      'Steven understood everything we needed and put what we wanted in place without any grief.',
    author: 'Frederick M.',
    rating: 5,
  },
  monikaF: {
    quote:
      'Very professional and friendly service. Steve was fantastic in understanding my requirements.',
    author: 'Monika F.',
    rating: 5,
  },
  andrewM: {
    quote: "Steve knows his stuff, he's also a great bloke!",
    author: 'Andrew M.',
    rating: 5,
  },
} satisfies Record<string, Testimonial>

export const REVIEW_SETS = {
  home: [R.tonyC, R.andreaM, R.russellP],
  estates: [R.steveS, R.taniaC, R.tonyC],
  family: [R.russellP, R.andreaM, R.monikaF],
  property: [R.frederickM, R.monikaF, R.cherylM],
  business: [R.cherylM, R.frederickM, R.andrewM],
  contact: [R.steveV, R.jessicaL, R.cherylM],
  about: [R.jessicaN, R.steveV, R.andrewM],
} satisfies Record<string, Testimonial[]>

export type ReviewSet = keyof typeof REVIEW_SETS

// Intro for pages whose reviews come from other kinds of matters.
export const ALL_MATTERS_INTRO =
  "From our Google reviews, across all kinds of matters. If we've helped you before, a Google review means a lot to a small firm."
