
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import LeftSidebar from '@/components/layout/LeftSidebar';

interface PitchVideo {
  id: string;
  title: string;
  url: string;
  source: 'youtube' | 'vimeo' | 'other';
  authorName: string;
  authorTitle: string;
  published: string;
  authorImageUrl: string;
}

const getEmbedUrl = (video: PitchVideo): string => {
  if (video.source === 'youtube') {
    const videoId = video.url.split('v=')[1]?.split('&')[0];
    return `https://www.youtube.com/embed/${videoId}`;
  }
  // Add handling for other sources like Vimeo if needed
  return video.url;
};

const PitchVideosSection: React.FC = () => {
  const pitchVideos: PitchVideo[] = [
    { id: '1', title: 'Innovative Tech Solution Pitch', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', source: 'youtube', authorName: 'John Founder', authorTitle: 'CEO at Innovatech', published: '2 hours ago', authorImageUrl: 'https://i.pravatar.cc/150?img=1' },
    { id: '2', title: 'Sustainable Energy Project', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', source: 'youtube', authorName: 'Jane Investor', authorTitle: 'VC at Green Ventures', published: '1 day ago', authorImageUrl: 'https://i.pravatar.cc/150?img=2' },
    { id: '3', title: 'Healthcare AI Platform', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', source: 'youtube', authorName: 'Sam Developer', authorTitle: 'CTO at Health.AI', published: '3 days ago', authorImageUrl: 'https://i.pravatar.cc/150?img=3' },
    { id: '4', title: 'FinTech Disruptor Pitch', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', source: 'youtube', authorName: 'Emily Carter', authorTitle: 'Founder of PaySphere', published: '1 week ago', authorImageUrl: 'https://i.pravatar.cc/150?img=4' },
    { id: '5', title: 'EdTech for the Future', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', source: 'youtube', authorName: 'Michael B.', authorTitle: 'Lead at LearnForward', published: '2 weeks ago', authorImageUrl: 'https://i.pravatar.cc/150?img=5' },
  ];

  const pitchImages = [
    { title: 'Product Showcase', url: 'https://picsum.photos/seed/pitch1/400/225', authorName: 'Alex Smith', authorTitle: 'Product Lead', authorImageUrl: 'https://i.pravatar.cc/150?img=6' },
    { title: 'Team Introduction', url: 'https://picsum.photos/seed/pitch2/400/225', authorName: 'Maria Garcia', authorTitle: 'HR Director', authorImageUrl: 'https://i.pravatar.cc/150?img=7' },
    { title: 'Market Analysis', url: 'https://picsum.photos/seed/pitch3/400/225', authorName: 'Chen Wei', authorTitle: 'Marketing Analyst', authorImageUrl: 'https://i.pravatar.cc/150?img=8' },
  ];
  
  const technicalSupportItems = [
    { title: 'Expert Mentorship Program', description: 'Connect with seasoned industry professionals for technical guidance and strategic advice.', authorName: 'David Lee', authorTitle: 'Tech Mentor', authorImageUrl: 'https://i.pravatar.cc/150?img=9' },
    { title: 'Technology Workshops', description: 'Attend hands-on workshops covering cutting-edge technologies and development practices.', authorName: 'Sarah Chen', authorTitle: 'Workshop Facilitator', authorImageUrl: 'https://i.pravatar.cc/150?img=10' },
    { title: 'Code Review and Architecture Support', description: 'Get your codebase reviewed by experts and receive guidance on scalable architecture.', authorName: 'Kevin Hart', authorTitle: 'Senior Architect', authorImageUrl: 'https://i.pravatar.cc/150?img=11' },
  ];

  const labRequirementItems = [
      { title: 'Advanced Prototyping Lab', description: 'Access 3D printers, laser cutters, and other tools for rapid prototyping.', authorName: 'LabCorp Inc.', authorTitle: 'Lab Services', authorImageUrl: 'https://i.pravatar.cc/150?img=12' },
      { title: 'Electronics and IoT Lab', description: 'Utilize equipment for developing and testing electronic circuits and IoT devices.', authorName: 'IoT Solutions', authorTitle: 'Hardware Partner', authorImageUrl: 'https://i.pravatar.cc/150?img=13' },
      { title: 'Biotechnology Research Facility', description: 'Gain access to specialized equipment for biological research and experimentation.', authorName: 'BioGen Labs', authorTitle: 'Research Partner', authorImageUrl: 'https://i.pravatar.cc/150?img=14' },
  ];

  const pilotFacilityItems = [
      { title: 'Small-Scale Manufacturing Plant', description: 'Test your manufacturing processes and scale up production in a controlled environment.', authorName: 'PilotPlant Co.', authorTitle: 'Manufacturing Partner', authorImageUrl: 'https://i.pravatar.cc/150?img=15' },
      { title: 'Field Testing Site', description: 'Access dedicated areas for testing products in real-world conditions.', authorName: 'FieldTest Solutions', authorTitle: 'Testing Services', authorImageUrl: 'https://i.pravatar.cc/150?img=16' },
      { title: 'Software Alpha/Beta Testing Platform', description: 'Utilize a platform for managing alpha and beta testing with a pool of users.', authorName: 'BetaTesters United', authorTitle: 'QA Partner', authorImageUrl: 'https://i.pravatar.cc/150?img=17' },
  ];
  
  const tpoCollaborationItems = [
      { title: 'Student Internship Programs', description: 'Hire talented students for internships and evaluate potential future employees.', authorName: 'University Connect', authorTitle: 'TPO Department', authorImageUrl: 'https://i.pravatar.cc/150?img=18' },
      { title: 'Campus Recruitment Drives', description: 'Participate in campus recruitment events to find skilled graduates.', authorName: 'Campus Placements Inc.', authorTitle: 'Recruitment Partner', authorImageUrl: 'https://i.pravatar.cc/150?img=19' },
      { title: 'Guest Lecture Opportunities', description: 'Share your industry expertise with students through guest lectures.', authorName: 'Industry Experts Guild', authorTitle: 'Speaker Bureau', authorImageUrl: 'https://i.pravatar.cc/150?img=20' },
  ];

  const techTransferItems = [
      { title: 'Available Technologies for Licensing', description: 'Explore a portfolio of ready-to-license technologies from university research.', authorName: 'TechTransfer Office', authorTitle: 'University IP Dept.', authorImageUrl: 'https://i.pravatar.cc/150?img=21' },
      { title: 'Technology Transfer Process Support', description: 'Get guidance and support through the entire technology transfer process.', authorName: 'IP Navigators', authorTitle: 'Consultancy', authorImageUrl: 'https://i.pravatar.cc/150?img=22' },
      { title: 'Spin-off Company Formation Assistance', description: 'Receive help with the legal and business aspects of forming a spin-off from university IP.', authorName: 'Startup Genesis', authorTitle: 'Incubation Support', authorImageUrl: 'https://i.pravatar.cc/150?img=23' },
  ];


  return (
    <div className="flex w-full gap-8">
      <LeftSidebar />
      <section className="py-8 space-y-12 flex-grow">
        <h1 className="text-3xl font-bold text-center">Pitch Circle</h1>

        {/* Featured Pitch Videos Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Featured Pitch Videos</h2>
            <Button variant="link" asChild>
              <Link href="#">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pitchVideos.slice(0, 3).map((video) => (
              <div key={video.id} className="bg-card rounded-lg shadow-md overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src={getEmbedUrl(video)}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={video.title}
                  ></iframe>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">{video.title}</h3>
                  <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                          <AvatarImage src={video.authorImageUrl} alt={video.authorName} />
                          <AvatarFallback>{video.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                          <p className="text-sm font-semibold">{video.authorName}</p>
                          <p className="text-xs text-muted-foreground">{video.authorTitle}</p>
                          <p className="text-xs text-muted-foreground">Posted {video.published}</p>
                      </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pitch Images Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Pitch Decks & Images</h2>
              <Button variant="link" asChild><Link href="#">View All</Link></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pitchImages.map((item, index) => (
              <div key={index} className="bg-card rounded-lg shadow-md overflow-hidden">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-auto object-cover aspect-video"
                  data-ai-hint="presentation slide"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                  <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                          <AvatarImage src={item.authorImageUrl} alt={item.authorName} />
                          <AvatarFallback>{item.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                          <p className="text-sm font-semibold">{item.authorName}</p>
                          <p className="text-xs text-muted-foreground">{item.authorTitle}</p>
                      </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Support Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Technical Support</h2>
              <Button variant="link" asChild><Link href="#">View All</Link></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalSupportItems.map((item, index) => (
              <div key={index} className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                          <AvatarImage src={item.authorImageUrl} alt={item.authorName} />
                          <AvatarFallback>{item.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                          <p className="text-sm font-semibold">{item.authorName}</p>
                          <p className="text-xs text-muted-foreground">{item.authorTitle}</p>
                      </div>
                  </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lab Requirements Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Lab Requirements</h2>
              <Button variant="link" asChild><Link href="#">View All</Link></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {labRequirementItems.map((item, index) => (
              <div key={index} className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                          <AvatarImage src={item.authorImageUrl} alt={item.authorName} />
                          <AvatarFallback>{item.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                          <p className="text-sm font-semibold">{item.authorName}</p>
                          <p className="text-xs text-muted-foreground">{item.authorTitle}</p>
                      </div>
                  </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pilot Facility Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Pilot Facility</h2>
              <Button variant="link" asChild><Link href="#">View All</Link></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pilotFacilityItems.map((item, index) => (
              <div key={index} className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                          <AvatarImage src={item.authorImageUrl} alt={item.authorName} />
                          <AvatarFallback>{item.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                          <p className="text-sm font-semibold">{item.authorName}</p>
                          <p className="text-xs text-muted-foreground">{item.authorTitle}</p>
                      </div>
                  </div>
              </div>
            ))}
          </div>
        </section>

        {/* Open TPO Collaboration Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Open TPO Collaboration</h2>
              <Button variant="link" asChild><Link href="#">View All</Link></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tpoCollaborationItems.map((item, index) => (
              <div key={index} className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                          <AvatarImage src={item.authorImageUrl} alt={item.authorName} />
                          <AvatarFallback>{item.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                          <p className="text-sm font-semibold">{item.authorName}</p>
                          <p className="text-xs text-muted-foreground">{item.authorTitle}</p>
                      </div>
                  </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Technology Transfer Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Technology Transfer</h2>
              <Button variant="link" asChild><Link href="#">View All</Link></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techTransferItems.map((item, index) => (
              <div key={index} className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                          <AvatarImage src={item.authorImageUrl} alt={item.authorName} />
                          <AvatarFallback>{item.authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                          <p className="text-sm font-semibold">{item.authorName}</p>
                          <p className="text-xs text-muted-foreground">{item.authorTitle}</p>
                      </div>
                  </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
};

export default PitchVideosSection;
