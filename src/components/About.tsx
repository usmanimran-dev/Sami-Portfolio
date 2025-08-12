import { Button } from "@/components/ui/button";
import { Heart, Coffee, Code, Rocket } from "lucide-react";

const About = () => {
  const handleDownloadResume = () => {
    window.open('#');
  };

  const handleSpeakingEngagements = () => {
    // Scroll to contact section for speaking inquiries
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  const certifications = [
    {
      title: "Learning ECMAScript 6+ (ES6+)",
      icon: <Code className="h-6 w-6 text-blue-500" />
    },
    {
      title: "React.js Essential Training",
      icon: <Code className="h-6 w-6 text-blue-400" />
    },
    {
      title: "Programming Foundations: Secure Coding",
      icon: <Code className="h-6 w-6 text-green-500" />
    },
    {
      title: "Java Programming",
      icon: <Code className="h-6 w-6 text-orange-500" />
    },
    {
      title: "Technical Support Fundamentals",
      icon: <Code className="h-6 w-6 text-purple-500" />
    },
    {
      title: "AirDev Bootcamp Participant",
      icon: <Rocket className="h-6 w-6 text-pink-500" />
    }
  ];

  const stats = [
    { number: "15+", label: "Projects Completed", emoji: "🚀" },
    { number: "5+", label: "Years Experience", emoji: "⏰" },
    { number: "15+", label: "Technologies", emoji: "⚡" },
    { number: "15+", label: "Happy Clients", emoji: "😊" }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8 fade-in-up">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                👨‍💻 <span className="text-gradient-hero">Meet MSB</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                With 5 years of professional software development experience, I bring expert-level mastery of the Bubble.io platform, having built complex, scalable, and high-performance applications for diverse industries. My work spans advanced database structuring, custom API integrations, responsive UI/UX design, and end-to-end app architecture—pushing Bubble beyond its no-code limits.

In addition to Bubble, I am a seasoned full-stack developer with expertise in Node.js, React.js, MongoDB, and AWS. I specialize in integrating advanced AI capabilities—including natural language processing, predictive analytics, and automation workflows—into Bubble apps, enabling data-driven, intelligent user experiences.

My career includes impactful contributions to healthcare and identity verification systems, where precision, security, and scalability were paramount. I continue to take on challenging freelance Bubble projects and deliver solutions that exceed expectations.



 
                  <span className="text-primary font-semibold"> AI integration, and no-code solutions</span>.
                </p>
                

              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="hero-button"
                onClick={handleDownloadResume}
              >
                📄 Download Resume
              </Button>
              <Button 
                variant="outline" 
                className="hero-secondary"
                onClick={handleSpeakingEngagements}
              >
                🎤 Speaking Engagements
              </Button>
            </div>
          </div>

          {/* Visual Content */}
          <div className="space-y-8 fade-in" style={{ animationDelay: '0.3s' }}>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="project-card p-6 text-center"
                  style={{ animationDelay: `${0.1 * index}s` }}
                >
                  <div className="text-2xl mb-2">{stat.emoji}</div>
                  <div className="text-2xl font-bold text-gradient-primary mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Profile Image Placeholder */}
            <div className="experience-card p-8 text-center">
              <div className="w-32 h-32 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                👨‍💻
              </div>
              <h3 className="text-xl font-semibold mb-2">Always Learning</h3>
              <p className="text-muted-foreground">
                Continuously expanding my knowledge in emerging technologies
              </p>
            </div>
          </div>
        </div>

        {/* Certifications Section */}
        <div className="mt-20">
            {/* Certifications */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Certifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div
                    key={cert.title}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-all"
                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                  >
                    <div className="flex-shrink-0">
                      {cert.icon}
                    </div>
                    <span className="text-sm font-medium">{cert.title}</span>
                  </div>
                ))}
              </div>
            </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center">
          <div className="max-w-4xl mx-auto experience-card p-8">
            <h3 className="text-2xl font-bold mb-4">🎯 Mission</h3>
            <p className="text-xl text-muted-foreground leading-relaxed">
              "To democratize access to cutting-edge technology by building intuitive, 
              powerful solutions that bridge the gap between complex innovation and everyday usability. 
              I believe the future belongs to those who can make advanced technology accessible to everyone."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;