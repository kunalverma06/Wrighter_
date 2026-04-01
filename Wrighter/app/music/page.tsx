import Writing from "@/components/Outputscreen";

const Music = () => {
  const notes = [
  {
    id: "note-001",
    title: "Daily Dashboard",
    createdAt: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    sections: [
      { id: "1", title: "To Do", content: "Finish pending assignments and daily goals." },
      { id: "2", title: "Important", content: "Prepare for project submission. Review all key deliverables." },
      { id: "3", title: "Reminders", content: "Call the client at 4 PM and confirm tomorrow’s meeting schedule." },
      { id: "4", title: "Learning", content: "Revise Prisma relationships, middleware, and JWT authentication." },
    ],
  },
  {
    id: "note-002",
    title: "Creative Journal",
    createdAt: Date.now() - 1000 * 60 * 60 * 5, // 5 hours ago
    sections: [
      { id: "1", title: "Inspiration", content: "Color palette from last sunset — deep blue and orange hues." },
      { id: "2", title: "Idea Seeds", content: "A minimal music player that reacts to sound waves in real time." },
      { id: "3", title: "Sketch Concepts", content: "UI layout for habit tracker app — daily streak visual + progress rings." },
      { id: "4", title: "Reflections", content: "Creativity feels best when not rushed — explore rather than chase." },
    ],
  },
  {
    id: "note-003",
    title: "Learning Tracker",
    createdAt: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
    sections: [
      { id: "1", title: "Frontend", content: "Revisit React context, state management libraries, and performance hooks." },
      { id: "2", title: "Backend", content: "Deep dive into database schema design, Prisma, and caching techniques." },
      { id: "3", title: "System Design", content: "Understand load balancing, API rate limiting, and scaling strategies." },
      { id: "4", title: "Next Goals", content: "Build a real project using Next.js 15 with server actions and parallel routes." },
    ],
  },
  {
    id: "note-004",
    title: "Personal Growth Log",
    createdAt: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago
    sections: [
      { id: "1", title: "Habits", content: "Morning workout at 7 AM, journaling before bed, limited screen time." },
      { id: "2", title: "Mindset", content: "Detach outcome from process. Focus on consistency and clarity." },
      { id: "3", title: "Quotes", content: "‘Discipline equals freedom.’ — Jocko Willink" },
      { id: "4", title: "Gratitude", content: "Thankful for small wins, good health, and time spent learning." },
    ],
  },
  {
    id: "note-005",
    title: "Project Roadmap — V1.2",
    createdAt: Date.now() - 1000 * 60 * 60 * 72, // 3 days ago
    sections: [
      { id: "1", title: "Current Sprint", content: "Finalize drag-and-drop UI for notes. Optimize rendering performance." },
      { id: "2", title: "Bugs & Fixes", content: "Resolve resizing lag in WritingComp and fix blur rendering on focus." },
      { id: "3", title: "Next Phase", content: "Implement collaborative editing using WebSockets or Liveblocks." },
      { id: "4", title: "Stretch Goals", content: "Add AI summarizer for note clusters and visual sorting dashboard." },
    ],
  },
];


  

  return (
    <Writing content={notes} />
  );
};

export default Music;
