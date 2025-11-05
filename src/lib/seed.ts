import { Firestore, writeBatch, doc, serverTimestamp } from 'firebase/firestore';

const users = [
  { 
    id: 'user001', 
    firstName: 'John', 
    lastName: 'Doe',
    email: 'john.doe@example.com',
    role: 'Developer',
    authorTitle: 'Developer at Microsoft',
    bio: "Passionate developer focusing on web technologies and open source. Always learning and building.",
    imageUrl: 'https://i.pravatar.cc/150?img=11',
    expertiseTags: ['react', 'typescript', 'nextjs', 'firebase']
  },
  { 
    id: 'user002', 
    firstName: 'Jane', 
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    role: 'Product Manager',
    authorTitle: 'Product Manager at Google',
    bio: "Building products that users love. Focused on user experience and data-driven decisions.",
    imageUrl: 'https://i.pravatar.cc/150?img=12',
    expertiseTags: ['productmanagement', 'ux', 'agile', 'data-analysis']
  },
  { 
    id: 'user003', 
    firstName: 'Samuel', 
    lastName: 'Lee',
    email: 'samuel.lee@example.com',
    role: 'VC',
    authorTitle: 'VC at Future Ventures',
    bio: "Investing in the next generation of technology. Interested in AI, SaaS, and deep tech.",
    imageUrl: 'https://i.pravatar.cc/150?img=13',
    expertiseTags: ['venturecapital', 'ai', 'saas', 'deeptech', 'fintech']
  },
  { 
    id: 'user004', 
    firstName: 'Deep', 
    lastName: 'Dogra',
    email: 'deep.dogra@example.com',
    role: 'Mentor',
    authorTitle: 'HR Professional // IT Recruiter',
    bio: "Connecting talent with opportunity. Specializing in IT and non-IT recruitment.",
    imageUrl: 'https://i.pravatar.cc/150?img=30',
    expertiseTags: ['recruitment', 'hr', 'talentacquisition']
  },
  { 
    id: 'user005', 
    firstName: 'Madhurima', 
    lastName: 'Banerjee',
    email: 'madhurima.b@example.com',
    role: 'Corporate Leader',
    authorTitle: 'HR Manager',
    bio: "Building effective teams and fostering a positive work culture.",
    imageUrl: 'https://i.pravatar.cc/150?img=31',
    expertiseTags: ['humanresources', 'management', 'culture']
  }
];

const posts = [
  {
    id: 'post001',
    authorId: 'user001',
    description: "Lenovo ThinkPad X9 Aura 14 Laptop (Intel Core Ultra 7 268V/ 32GB/ 2TB SSD/ Win11) expected price in India starts from ₹1,99,999. Take a look at Lenovo ThinkPad X9 Aura 14 Laptop (Intel Core Ultra 7 268V/ 32GB/ 2TB SSD/ Win11) detailed specifications and features.",
    imageUrl: 'https://picsum.photos/seed/feed1/800/500',
    imageHint: 'people working',
    likes: 246,
    commentCount: 2,
    tags: ['lenovo', 'laptop', 'tech'],
  },
  {
    id: 'post002',
    authorId: 'user002',
    description: "Just released a new feature for Google Maps! Now you can save your favorite parking spots. This has been a huge team effort, and I'm so proud of what we've accomplished. Check it out and let me know what you think!",
    imageUrl: 'https://picsum.photos/seed/feed2/800/500',
    imageHint: 'city map',
    likes: 1024,
    commentCount: 0,
    tags: ['googlemaps', 'productmanagement', 'newfeature'],
  },
  {
    id: 'post003',
    authorId: 'user003',
    description: "Excited to announce our latest investment in a revolutionary new AI startup that's changing the game in healthcare. Their technology will help doctors diagnose diseases earlier and more accurately. The future is bright!",
    imageUrl: 'https://picsum.photos/seed/feed3/800/500',
    imageHint: 'futuristic technology',
    likes: 512,
    commentCount: 0,
    tags: ['ai', 'healthcare', 'vc'],
  }
];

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
    
    // NOTE: For a full implementation, you would also seed comments as a subcollection of posts.
    // This is omitted for simplicity in this example.

    await batch.commit();
    console.log('Database seeded successfully!');
}
