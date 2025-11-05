
import { Firestore, writeBatch, doc, serverTimestamp, collection } from 'firebase/firestore';

// ==========================
// 1️⃣ Dummy Users
// ==========================
const users = [
  {
    id: "UID001",
    firstName: "Alice",
    lastName: "Ventura",
    email: "alice@example.com",
    role: "Researcher",
    authorTitle: "Senior Analyst at Think Tank",
    bio: "Alice specializes in sustainability and circular economy research.",
    expertiseTags: ["Battery Recycling", "Circular Economy", "Policy"],
    imageUrl: "https://i.pravatar.cc/150?u=UID001"
  },
  {
    id: "UID002",
    firstName: "Rahul",
    lastName: "Mehta",
    email: "rahul.mehta@energy.org",
    role: "Policy Advisor",
    authorTitle: "Advisor, Ministry of Renewable Energy",
    bio: "Rahul works on renewable energy transition and e-mobility policy in India.",
    expertiseTags: ["EV Policy", "Energy Transition", "Sustainability"],
    imageUrl: "https://i.pravatar.cc/150?u=UID002"
  },
  {
    id: "UID003",
    firstName: "Sofia",
    lastName: "Tanaka",
    email: "sofia@biotechlab.com",
    role: "Scientist",
    authorTitle: "Molecular Biologist, BiotechLab Inc.",
    bio: "Sofia leads R&D in sustainable biomaterials for industrial applications.",
    expertiseTags: ["Biotech", "Sustainable Materials", "Innovation"],
    imageUrl: "https://i.pravatar.cc/150?u=UID003"
  },
  {
    id: "UID004",
    firstName: "Daniel",
    lastName: "Martinez",
    email: "daniel@aitech.io",
    role: "AI Engineer",
    authorTitle: "Lead Developer at AI Tech Solutions",
    bio: "Daniel develops AI tools for predictive analytics in climate tech.",
    expertiseTags: ["Artificial Intelligence", "Climate Tech", "Data Science"],
    imageUrl: "https://i.pravatar.cc/150?u=UID004"
  }
];

// ==========================
// 2️⃣ Dummy Posts
// ==========================
const posts = [
  {
    id: 'post001',
    authorId: "UID001",
    description: "New insights on circular economy models for India’s EV battery recycling sector. Our latest report highlights key policy interventions and technology gaps that need to be addressed.",
    likes: 24,
    commentCount: 3,
    tags: ["EV", "CircularEconomy", "Sustainability"],
    imageUrl: "https://picsum.photos/seed/post-battery/800/500",
    imageHint: "electric vehicle battery",
  },
  {
    id: 'post002',
    authorId: "UID002",
    description: "Exploring the roadmap for India’s renewable energy integration and policy reforms. A multi-stakeholder approach is crucial for achieving our 2030 goals.",
    likes: 42,
    commentCount: 8,
    tags: ["RenewableEnergy", "Policy", "India"],
    imageUrl: "https://picsum.photos/seed/post-energy/800/500",
    imageHint: "wind turbines sunset",
  },
  {
    id: 'post003',
    authorId: "UID003",
    description: "Biotech innovations can redefine material sustainability for EV components. We are developing a new biodegradable polymer that could replace traditional plastics in battery casings.",
    likes: 37,
    commentCount: 5,
    tags: ["Biotech", "Innovation", "EV"],
    imageUrl: "https://picsum.photos/seed/post-bio/800/500",
    imageHint: "science laboratory",
  },
  {
    id: 'post004',
    authorId: "UID004",
    description: "AI-driven simulations for battery health monitoring and predictive recycling are showing promising results. Our latest model can predict battery degradation with 95% accuracy.",
    likes: 55,
    commentCount: 9,
    tags: ["AI", "DataScience", "BatteryTech"],
    imageUrl: "https://picsum.photos/seed/post-ai/800/500",
    imageHint: "abstract artificial intelligence",
  }
];

// ==========================
// 3️⃣ Dummy Chats (for future use)
// ==========================
const chats = [
    {
      chatId: "CHAT001",
      participants: ["UID001", "UID002"],
      messages: [
        {
          senderId: "UID001",
          text: "Hey Rahul, I loved your post on EV policy!",
          timestamp: new Date(Date.now() - 1000 * 60 * 5) // 5 minutes ago
        },
        {
          senderId: "UID002",
          text: "Thanks Alice! We should collaborate on a white paper soon.",
          timestamp: new Date(Date.now() - 1000 * 60 * 3) // 3 minutes ago
        }
      ]
    },
    {
      chatId: "CHAT002",
      participants: ["UID003", "UID004"],
      messages: [
        {
          senderId: "UID003",
          text: "Daniel, can AI improve material recovery prediction?",
          timestamp: new Date(Date.now() - 1000 * 60 * 10) // 10 minutes ago
        },
        {
          senderId: "UID004",
          text: "Absolutely! We can train models using recycling datasets.",
          timestamp: new Date(Date.now() - 1000 * 60 * 8) // 8 minutes ago
        }
      ]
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

    // Seed posts
    posts.forEach(post => {
        const postRef = doc(db, 'posts', post.id);
        batch.set(postRef, { ...post, createdAt: serverTimestamp() });
    });
    
    // Seed chats
    chats.forEach(chat => {
        const chatRef = doc(db, 'chats', chat.chatId);
        batch.set(chatRef, { participants: chat.participants });
        chat.messages.forEach(message => {
            const messageRef = doc(collection(db, 'chats', chat.chatId, 'messages'));
            batch.set(messageRef, message);
        })
    });
    
    await batch.commit();
    console.log("🎉 Firestore dummy data seeding complete!");
}
