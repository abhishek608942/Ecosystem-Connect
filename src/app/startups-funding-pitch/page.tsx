import React from 'react';

interface PitchVideo {
  id: string;
  title: string;
  url: string;
  source: 'youtube' | 'vimeo' | 'other';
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
  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Pitch Circle</h1>

      {/* Featured Pitch Videos Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Featured Pitch Videos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: '1', title: 'Innovative Tech Solution Pitch', url: 'https://www.youtube.com/watch?v=example1', source: 'youtube' },
            { id: '2', title: 'Sustainable Energy Project', url: 'https://www.youtube.com/watch?v=example2', source: 'youtube' },
            { id: '3', title: 'Healthcare AI Platform', url: 'https://www.youtube.com/watch?v=example3', source: 'youtube' },
            { id: '4', title: 'FinTech Disruptor Pitch', url: 'https://www.youtube.com/watch?v=example4', source: 'youtube' },
            { id: '5', title: 'EdTech for the Future', url: 'https://www.youtube.com/watch?v=example5', source: 'youtube' },
          ].map((video) => (
            <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden">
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
                <h3 className="text-lg font-semibold text-gray-800">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pitch Images Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Pitch Decks & Images</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Product Showcase', url: 'https://via.placeholder.com/400x225?text=Product+Showcase' },
            { title: 'Team Introduction', url: 'https://via.placeholder.com/400x225?text=Team+Introduction' },
            { title: 'Market Analysis', url: 'https://via.placeholder.com/400x225?text=Market+Analysis' },
            { title: 'Financial Projections', url: 'https://via.placeholder.com/400x225?text=Financial+Projections' },
            { title: 'Problem + Solution', url: 'https://via.placeholder.com/400x225?text=Problem+Solution' },
          ].map((image, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-auto object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

       {/* Technical Support Section */}
       <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Technical Support</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Expert Mentorship Program', description: 'Connect with seasoned industry professionals for technical guidance and strategic advice.' },
            { title: 'Technology Workshops', description: 'Attend hands-on workshops covering cutting-edge technologies and development practices.' },
            { title: 'Code Review and Architecture Support', description: 'Get your codebase reviewed by experts and receive guidance on scalable architecture.' },
            { title: 'Prototyping Assistance', description: 'Receive support in building and refining your product prototypes.' },
            { title: 'Troubleshooting and Debugging Help', description: 'Get assistance in identifying and resolving technical issues.' },
          ].map((profile, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{profile.title}</h3>
              <p className="text-gray-700">{profile.description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Lab Requirements Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Lab Requirements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Advanced Prototyping Lab', description: 'Access 3D printers, laser cutters, and other tools for rapid prototyping.' },
            { title: 'Electronics and IoT Lab', description: 'Utilize equipment for developing and testing electronic circuits and IoT devices.' },
            { title: 'Biotechnology Research Facility', description: 'Gain access to specialized equipment for biological research and experimentation.' },
            { title: 'Chemical Synthesis Lab', description: 'Work in a fully equipped lab for chemical synthesis and analysis.' },
            { title: 'Material Science Testing Center', description: 'Conduct material characterization and testing using advanced equipment.' },
          ].map((profile, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{profile.title}</h3>
              <p className="text-gray-700">{profile.description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Pilot Facility Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Pilot Facility</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Small-Scale Manufacturing Plant', description: 'Test your manufacturing processes and scale up production in a controlled environment.' },
            { title: 'Field Testing Site', description: 'Access dedicated areas for testing products in real-world conditions.' },
            { title: 'Software Alpha/Beta Testing Platform', description: 'Utilize a platform for managing alpha and beta testing with a pool of users.' },
            { title: 'Energy System Pilot Grid', description: 'Test smart grid technologies and renewable energy solutions.' },
            { title: 'Water Treatment Pilot Plant', description: 'Experiment with new water purification and treatment technologies.' },
          ].map((profile, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{profile.title}</h3>
              <p className="text-gray-700">{profile.description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Open TPO Collaboration Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Open TPO Collaboration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Student Internship Programs', description: 'Hire talented students for internships and evaluate potential future employees.' },
            { title: 'Campus Recruitment Drives', description: 'Participate in campus recruitment events to find skilled graduates.' },
            { title: 'Guest Lecture Opportunities', description: 'Share your industry expertise with students through guest lectures.' },
            { title: 'Joint Projects and Capstones', description: 'Collaborate with students on projects relevant to your startup needs.' },
            { title: 'Career Fair Participation', description: 'Showcase your company and opportunities at university career fairs.' },
          ].map((profile, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{profile.title}</h3>
              <p className="text-gray-700">{profile.description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Technology Transfer Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Technology Transfer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Available Technologies for Licensing', description: 'Explore a portfolio of ready-to-license technologies from university research.' },
            { title: 'Technology Transfer Process Support', description: 'Get guidance and support through the entire technology transfer process.' },
            { title: 'Spin-off Company Formation Assistance', description: 'Receive help with the legal and business aspects of forming a spin-off from university IP.' },
            { title: 'Intellectual Property (IP) Counseling', description: 'Get expert advice on protecting your intellectual property.' },
            { title: 'Commercialization Strategy Development', description: 'Develop a plan for bringing new technologies to market.' },
          ].map((profile, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{profile.title}</h3>
              <p className="text-gray-700">{profile.description}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
};

export default PitchVideosSection;
