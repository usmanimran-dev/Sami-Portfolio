import { Briefcase, MapPin, Calendar } from "lucide-react";

const experience = [
  {
    company: "Arcus",
    role: "Full Stack Bubble Developer",
    duration: "May 2023 - July 2024 (1 year 3 months)",
    location: "Mexico City, Mexico",
    points: [
      "Built 10+ Bubble apps, reducing development time by 40% across client projects.",
      "Integrated 5+ APIs (Stripe, SendGrid, AWS S3), enabling 100% uptime and automation.",
      "Automated workflows via Make, cutting manual input by 60% in 7+ apps.",
      "Designed Responsive UI for SaaS tools, boosting engagement by 30%.",
      "Set up Firebase Auth in 6+ apps, improving user security and access control.",
      "Optimized Bubble databases for 10,000+ records with 99.9% uptime and real-time operations.",
      "Deployed CI/CD pipelines, reducing release cycle time by 25% across multiple projects.",
      "Led 15+ cross-team projects, improving client delivery speed and feedback accuracy."
    ]
  },
  {
    company: "Mitek Systems",
    role: "Software Developer",
    duration: "May 2022 - June 2023 (1 year 2 months)",
    location: "Remote",
    points: [
      "Developed the user interface for Project Harley v1.0, an internal tool for the sales team, utilizing ReactJS, Java EE, AWS Lambda, S3, EC2, CSS, Bootstrap, Dockers, and RESTful APIs.",
      "Implemented logic in Java EE and used REST API for API Implementation.",
      "Participated in Sprint planning, created, updated JIRA tickets, and provided feedback to refine requirements and estimates.",
      "Demonstrated work results during Standup & Weekly meetings, practicing Agile methodology.",
      "Collaborated with the team, discussed technical issues, and shared knowledge daily.",
      "Used GIT, SVN, and CVS for version control.",
      "Wrote Unit Tests with JEST for new components & features.",
      "Used Tools like Dockers, OpenSearch, & Terraform for Deployment on AWS accounts."
    ]
  },
  {
    company: "Capital Rx",
    role: "Full-stack Developer",
    duration: "July 2021 - January 2022 (7 months)",
    location: "Remote",
    points: [
      "Worked with TypeScript, HTML, CSS, and tools like Redux Saga, Flyway to design and develop the user interface of the consumer Webapp Advantage 2.0.",
      "Worked closely with the project manager to deliver solutions meeting client requirements.",
      "Designed and developed new features and improvements in Advantage2.0.",
      "Participated in Agile methodology, including sprint planning and daily standups.",
      "Performed code reviews and worked closely with the QA team to understand and fix issues.",
      "Updated Database, Data Warehouse, and AWS Redshift with psql."
    ]
  },
  {
    company: "Opal, llc.",
    role: "Back End Developer",
    duration: "May 2021 - June 2021 (2 months)",
    location: "Remote",
    points: [
      "Built NFT Marketplace with Django and ReactJS on Ripple Blockchain Network.",
      "Developed CRUD operations in Django for user authentication using JWT tokens.",
      "Created RESTful APIs using Django REST Framework.",
      "Integrated AWS S3 for file storage using boto3 library.",
      "Designed and implemented MongoDB database models.",
      "Set up S3 buckets, policies, and IAM role-based policies.",
      "Tested APIs with Postman and implemented CI/CD pipelines."
    ]
  },
  {
    company: "StudentBaithak",
    role: "Java Software Developer",
    duration: "January 2019 - April 2021 (2 years 4 months)",
    location: "United States",
    points: [
      "Developed web applications using Java, ReactJS & Spring Boot.",
      "Created RESTful APIs using Spring Boot Framework with PostgreSQL database.",
      "Implemented front-end interfaces using ReactJS, Redux, and Bootstrap.",
      "Developed media asset management systems with automated metadata management.",
      "Designed and optimized MySQL database schemas.",
      "Implemented authentication and authorization systems."
    ]
  },
  {
    company: "Cartistan",
    role: "Java Software Developer",
    duration: "January 2020 - December 2020 (1 year)",
    location: "United States",
    points: [
      "Developed web applications using ReactJS and JSP.",
      "Created RESTful APIs using Java Spring Boot with PostgreSQL.",
      "Implemented responsive UIs with ReactJS and Redux.",
      "Migrated database from SQLite3 to PostgreSQL with complete data integration.",
      "Developed CRUD applications and REST-based APIs.",
      "Optimized database queries and improved application performance."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Work Experience
          </h2>
          <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
            My professional journey and the companies I've had the privilege to work with.
          </p>
        </div>
        
        <div className="mt-12 space-y-12">
          {experience.map((job, index) => (
            <div 
              key={index} 
              className="bg-card p-6 rounded-lg shadow-sm border border-border transition-all hover:shadow-md"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{job.company}</h3>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                    {job.role}
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    <span>{job.role}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{job.duration}</span>
                  </div>
                </div>
                
                <ul className="mt-4 space-y-2 pl-5 list-disc">
                  {job.points.map((point, i) => (
                    <li key={i} className="text-muted-foreground">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}