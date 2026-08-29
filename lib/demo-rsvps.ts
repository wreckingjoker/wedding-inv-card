import type { RsvpEntry } from "@/hooks/use-rsvp"

// Seed data so the RSVP counter and guestbook feel alive on first load.
// Real submissions from visitors are appended on top of these in localStorage.
export const demoRsvps: RsvpEntry[] = [
  {
    id: "demo-1",
    name: "Priya & Karan Malhotra",
    attending: "yes",
    guests: 2,
    message: "So thrilled for you two — counting down the days!",
    submittedAt: "2026-07-14T09:12:00.000Z",
  },
  {
    id: "demo-2",
    name: "Diya Sharma",
    attending: "yes",
    guests: 1,
    message: "Wouldn't miss it for the world. Sending love!",
    submittedAt: "2026-07-20T18:40:00.000Z",
  },
  {
    id: "demo-3",
    name: "The Okafor Family",
    attending: "yes",
    guests: 4,
    message: "We are so happy for you both. See you on the dance floor!",
    submittedAt: "2026-08-02T14:05:00.000Z",
  },
  {
    id: "demo-4",
    name: "Marcus Webb",
    attending: "no",
    guests: 0,
    message: "Wish we could be there — celebrating from afar!",
    submittedAt: "2026-08-05T11:22:00.000Z",
  },
  {
    id: "demo-5",
    name: "Sana Iyer",
    attending: "yes",
    guests: 1,
    submittedAt: "2026-08-11T20:03:00.000Z",
  },
  {
    id: "demo-6",
    name: "Tom & Elena Bianchi",
    attending: "yes",
    guests: 2,
    message: "Cannot wait to celebrate with you both!",
    submittedAt: "2026-08-19T08:47:00.000Z",
  },
]
