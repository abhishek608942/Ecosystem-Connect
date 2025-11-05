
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
    imageUrl: "https://images.unsplash.com/photo-1761764445271-fc9758a18a51?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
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
    imageUrl: "https://images.unsplash.com/photo-1761764445271-fc9758a18a51?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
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
    imageUrl: "https://images.unsplash.com/photo-1761764445271-fc9758a18a51?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
  }
];

// ==========================
// 2️⃣ Dummy Posts
// ==========================
const posts = [
  {
    id: "POST001",
    authorId: "UID001",
    description: "Exploring India's EV battery recycling potential through policy innovation.",
    imageUrl: "https://firebasestorage.googleapis.com/v0/b/ecosystem-connect.appspot.com/o/posts%2Fbattery_recycling.jpg?alt=media",
    imageHint: "battery recycling",
    likes: 32,
    commentCount: 2,
    tags: ["EV", "Recycling", "Innovation"],
  },
  {
    id: "POST002",
    authorId: "UID002",
    description: "Second-life applications of EV batteries are the future of energy storage in India!",
    imageUrl: "https://images.unsplash.com/photo-1612102163363-7a6b1e5d2efc?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
