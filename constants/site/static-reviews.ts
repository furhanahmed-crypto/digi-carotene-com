export type StaticGoogleReview = {
  id: string
  name: string
  /** Kept for reference; not rendered (manager: dates read as stale). */
  relativeTime: string
  rating: 5
  body: string
}

/** Confirmed Google reviews shown on /digital-marketing-agency-hyderabad. */
export const hyderabadStaticReviews: readonly StaticGoogleReview[] = [
  {
    id: "p-archana",
    name: "P Archana",
    relativeTime: "4 years ago",
    rating: 5,
    body: "I'm really impressed with the work that Digi Carotene has done for me. They have a great team of digital marketing experts who really know their stuff. They helped me to increase my website Organic traffic and to improve my online presence. I would definitely recommend them to anyone who are looking for digital marketing agency in hyderabad",
  },
  {
    id: "hema-shree",
    name: "Kalvakolanu Hema shree",
    relativeTime: "4 years ago",
    rating: 5,
    body: "I had a great experience working with Digi Carotene. They are extremely communicative and provide great services. They understand our business, requirement so well and come up with various branding & Marketing options and they dedicate their time to work for us. I would highly recommend them to anyone looking for digital marketing help.",
  },
  {
    id: "hemasai-y",
    name: "hemasai y",
    relativeTime: "5 years ago",
    rating: 5,
    body: "our team had a great experience with Digi Carotene and the team. People at Digi Carotene Supportive and result-driven. They understood our needs better and came up with multiple strategies that worked for us without any flaws. I would recommend Digi Carotene team for web development, Graphic Designing and Digital Marketing Services",
  },
]
