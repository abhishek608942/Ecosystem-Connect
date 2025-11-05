
import { Firestore, writeBatch, doc, serverTimestamp, collection } from 'firebase/firestore';

// ==========================
// 1️⃣ Dummy Users
// ==========================
const users = [
  {
    id: "UID001",
    firstName: "Alice",
    lastName: "Ventura",
    email: "alice@thinktank.org",
    role: "Researcher",
    authorTitle: "Senior Analyst at Global Sustainability Think Tank",
    bio: "Alice specializes in sustainable policy frameworks and circular economy systems.",
    expertiseTags: ["Battery Recycling", "Circular Economy", "Policy Advisory"],
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687"
  },
  {
    id: "UID002",
    firstName: "Ravi",
    lastName: "Patel",
    email: "ravi@startuphub.in",
    role: "Entrepreneur",
    authorTitle: "Founder & CEO at GreenMobility",
    bio: "Ravi leads GreenMobility, a startup focused on electric vehicle battery reuse and data solutions.",
    expertiseTags: ["EV Batteries", "Second Life", "Innovation"],
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687"
  },
  {
    id: "UID003",
    firstName: "Maya",
    lastName: "Kumar",
    email: "maya.kumar@gov.in",
    role: "Policy Advisor",
    authorTitle: "Policy Officer, Ministry of New & Renewable Energy",
    bio: "Maya works on regulatory frameworks supporting clean mobility and recycling innovation.",
    expertiseTags: ["Policy", "Battery Recycling", "Sustainability"],
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=761"
  }
];

// ==========================
// 2️⃣ Dummy Posts
// ==========================
const posts = [
  {
    id: "POST001",
    authorId: "UID001",
    description: "Exploring India's EV battery recycling potential through policy innovation. A deep dive into the regulatory landscape and the opportunities for circular economy business models.",
    imageUrl: "https://images.unsplash.com/photo-1627993262130-f9824637ac46?q=80&w=1770",
    imageHint: "battery recycling",
    likes: 32,
    commentCount: 2,
    tags: ["EV", "Recycling", "Innovation"],
  },
  {
    id: "POST002",
    authorId: "UID002",
    description: "Second-life applications of EV batteries are the future of energy storage in India! Our latest pilot project shows promising results for grid stabilization and renewable energy integration.",
    imageUrl: "https://images.unsplash.com/photo-1612102163363-7a6b1e5d2efc?q=80&w=1974",
    imageHint: "energy storage batteries",
    likes: 45,
    commentCount: 0,
    tags: ["BatteryReuse", "CircularEconomy", "India"],
  }
];


// ==========================
// 3️⃣ Dummy Comments
// ==========================
const comments = [
  {
    id: "CMT001",
    authorId: "UID003",
    text: "Excellent insights! This can really support India's clean energy goals.",
    likes: 5,
  },
  {
    id: "CMT002",
    authorId: "UID001",
    text: "Completely agree — we need stronger recycling incentives!",
    likes: 3,
  }
];


// ==========================
// 🚀 Run Seeder
// ==========================
export async function seedDatabase(db: Firestore) {
    const batch = writeBatch(db);

    // Seed users
    users.forEach(user => {
        const userRef = doc(db, 'users', user.id);
        batch.set(userRef, user);
    });

    // Seed posts and their comments
    posts.forEach(post => {
        const postRef = doc(db, 'posts', post.id);
        batch.set(postRef, { ...post, createdAt: serverTimestamp() });
        
        // Add comments for the first post
        if (post.id === "POST001") {
            comments.forEach(comment => {
                const commentRef = doc(db, `posts/${post.id}/comments`, comment.id);
                batch.set(commentRef, { ...comment, createdAt: serverTimestamp() });
            })
        }
    });
    
    await batch.commit();
    console.log("🎉 Firestore dummy data seeding complete!");
}
