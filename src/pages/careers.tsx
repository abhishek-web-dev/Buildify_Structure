import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Briefcase, Users, TrendingUp, Phone, MapPin, Clock, DollarSign, GraduationCap, Target, Zap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const jobOpenings = [
  {
    id: 1,
    title: "Field Sales Executive",
    department: "Sales",
    location: "Jhansi, Uttar Pradesh",
    type: "Full-time",
    experience: "1-3 years",
    salary: "₹2.5 - 4.5 LPA + Incentives",
    icon: Users,
    description: "Drive business growth by building client relationships and closing deals in the construction and real estate sector.",
    responsibilities: [
      "Identify and pursue new business opportunities in the assigned territory",
      "Conduct site visits and present our architecture, construction, and design services",
      "Build and maintain strong relationships with clients, architects, and contractors",
      "Prepare and deliver compelling sales presentations and proposals",
      "Negotiate contracts and close sales deals to meet monthly/quarterly targets",
      "Coordinate with project teams to ensure seamless project handover",
      "Maintain accurate records of all sales activities and client interactions in CRM",
      "Provide market feedback and competitive intelligence to management",
      "Attend industry events, exhibitions, and networking sessions"
    ],
    requirements: [
      "Bachelor's degree in Business, Marketing, Civil Engineering, or related field",
      "1-3 years of proven field sales experience, preferably in construction/real estate",
      "Excellent communication, negotiation, and presentation skills",
      "Strong understanding of the construction and real estate industry",
      "Ability to work independently and manage territory effectively",
      "Own two-wheeler/vehicle for field visits (mandatory)",
      "Proficiency in MS Office and CRM software",
      "Self-motivated with a results-driven approach",
      "Willingness to travel extensively within the region"
    ],
    benefits: [
      "Attractive salary with performance-based incentives",
      "Travel and fuel allowances",
      "Health insurance coverage",
      "Professional development and training opportunities",
      "Career growth in a rapidly expanding company"
    ]
  },
  {
    id: 2,
    title: "Business Development Executive",
    department: "Business Development",
    location: "Jhansi, Uttar Pradesh",
    type: "Full-time",
    experience: "2-4 years",
    salary: "₹3 - 5 LPA + Performance Bonus",
    icon: TrendingUp,
    description: "Expand our market presence by identifying strategic partnerships and developing new business channels.",
    responsibilities: [
      "Research and identify potential clients, partners, and market opportunities",
      "Develop and execute strategic business development plans to achieve revenue goals",
      "Build relationships with key decision-makers in construction, real estate, and related industries",
      "Generate leads through networking, cold calling, referrals, and industry events",
      "Prepare detailed business proposals, RFPs, and presentations",
      "Collaborate with internal teams to develop customized solutions for clients",
      "Analyze market trends, competitor activities, and customer needs",
      "Negotiate terms and close high-value contracts",
      "Maintain pipeline of opportunities and provide regular sales forecasts",
      "Represent the company at trade shows, conferences, and industry forums"
    ],
    requirements: [
      "Bachelor's/Master's degree in Business Administration, Marketing, or related field",
      "2-4 years of business development experience in construction/real estate/architecture sector",
      "Proven track record of meeting or exceeding sales targets",
      "Strong analytical and strategic thinking abilities",
      "Excellent interpersonal and relationship-building skills",
      "Outstanding written and verbal communication skills",
      "Proficiency in CRM tools, MS Office, and presentation software",
      "Ability to understand technical aspects of construction and design services",
      "Strong negotiation and closing skills",
      "Entrepreneurial mindset with a passion for growth"
    ],
    benefits: [
      "Competitive salary with lucrative performance bonuses",
      "Flexible work arrangements",
      "Comprehensive health and wellness benefits",
      "Professional certification and training support",
      "Clear career progression path to senior leadership roles"
    ]
  },
  {
    id: 3,
    title: "Telecalling Marketing Executive",
    department: "Marketing & Sales",
    location: "Jhansi, Uttar Pradesh",
    type: "Full-time",
    experience: "0-2 years",
    salary: "₹1.8 - 3 LPA + Incentives",
    icon: Phone,
    description: "Generate quality leads and schedule appointments through strategic outbound calling campaigns.",
    responsibilities: [
      "Make outbound calls to potential clients from provided databases and lead lists",
      "Introduce and explain Structure Buildify's services professionally",
      "Qualify leads based on client requirements and project details",
      "Schedule appointments for field sales team and senior management",
      "Maintain detailed records of all calls and follow-ups in CRM system",
      "Follow up with prospects through calls, emails, and WhatsApp",
      "Achieve daily, weekly, and monthly call and lead generation targets",
      "Handle objections and answer queries about our services",
      "Conduct market research through telephonic surveys when required",
      "Collaborate with marketing team to optimize calling scripts and strategies"
    ],
    requirements: [
      "High School Diploma or Bachelor's degree in any discipline",
      "0-2 years of experience in telecalling, telesales, or customer service",
      "Excellent verbal communication skills in Hindi and English",
      "Pleasant phone manner with strong persuasion abilities",
      "Basic computer knowledge and familiarity with CRM software",
      "Ability to handle rejection and maintain positive attitude",
      "Good listening skills and attention to detail",
      "Target-oriented mindset with ability to work under pressure",
      "Willingness to work in rotational shifts if required",
      "Fresher candidates with strong communication skills are welcome"
    ],
    benefits: [
      "Attractive incentive structure on lead generation",
      "Comprehensive training on products and sales techniques",
      "Friendly and supportive work environment",
      "Career growth opportunities into field sales roles",
      "Regular performance recognition and rewards"
    ]
  }
];

const perks = [
  {
    icon: Award,
    title: "Competitive Compensation",
    description: "Industry-leading salaries with performance-based incentives"
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Clear advancement paths and professional development programs"
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "Work with talented professionals in a supportive environment"
  },
  {
    icon: Zap,
    title: "Innovation Focus",
    description: "Be part of cutting-edge projects in construction and design"
  }
];

export default function CareersPage() {
  return (
    <>
      <SEO
        title="Careers - Join Our Team | Structure Buildify"
        description="Explore career opportunities at Structure Buildify. We're hiring Field Sales Executives, Business Development Executives, and Telecalling Marketing Executives in Jhansi."
        url="/careers"
      />
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-orange-200 dark:bg-orange-900 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-200 dark:bg-blue-900 rounded-full blur-3xl opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 rounded-2xl mb-6 shadow-xl"
            >
              <Briefcase className="w-10 h-10 text-white" />
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-orange-500 to-blue-600 dark:from-orange-400 dark:via-orange-300 dark:to-blue-400 bg-clip-text text-transparent">
              Build Your Career With Us
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Join Structure Buildify and be part of a team that's transforming spaces and building futures. We're looking for passionate professionals to grow with us.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <Badge variant="secondary" className="text-base px-4 py-2">
                <MapPin className="w-4 h-4 mr-2" />
                Jhansi, Uttar Pradesh
              </Badge>
              <Badge variant="secondary" className="text-base px-4 py-2">
                <Briefcase className="w-4 h-4 mr-2" />
                {jobOpenings.length} Open Positions
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Structure Buildify?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join a company that values growth, innovation, and excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {perks.map((perk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-200 dark:hover:border-orange-800">
                  <CardHeader>
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 rounded-xl flex items-center justify-center mb-4">
                      <perk.icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-xl">{perk.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{perk.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Current Openings</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore opportunities that match your skills and ambitions
            </p>
          </motion.div>

          <div className="space-y-8 max-w-6xl mx-auto">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2">
                  <CardHeader className="bg-gradient-to-r from-orange-50 to-blue-50 dark:from-gray-800 dark:to-gray-850 pb-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 rounded-xl flex items-center justify-center flex-shrink-0">
                          <job.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl md:text-3xl mb-2">{job.title}</CardTitle>
                          <CardDescription className="text-base">{job.description}</CardDescription>
                        </div>
                      </div>
                      <Badge className="bg-orange-600 hover:bg-orange-700 text-white self-start">
                        {job.department}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-6">
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </Badge>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {job.type}
                      </Badge>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <GraduationCap className="w-3 h-3" />
                        {job.experience}
                      </Badge>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        {job.salary}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-6 space-y-6">
                    {/* Key Responsibilities */}
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Target className="w-5 h-5 text-orange-600" />
                        Key Responsibilities
                      </h3>
                      <ul className="space-y-2">
                        {job.responsibilities.map((responsibility, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-orange-600 mt-1">•</span>
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Requirements */}
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-blue-600" />
                        Requirements
                      </h3>
                      <ul className="space-y-2">
                        {job.requirements.map((requirement, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-blue-600 mt-1">•</span>
                            <span>{requirement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Benefits */}
                    <div>
                      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Award className="w-5 h-5 text-green-600" />
                        What We Offer
                      </h3>
                      <ul className="space-y-2">
                        {job.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-green-600 mt-1">•</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Apply Button */}
                    <div className="pt-4">
                      <Button 
                        size="lg" 
                        className="w-full md:w-auto bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white"
                        disabled
                      >
                        Application Form Coming Soon
                      </Button>
                      <p className="text-sm text-muted-foreground mt-2">
                        Google Form link will be added shortly
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-blue-600 dark:from-orange-700 dark:to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Don't See Your Role?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-orange-600 hover:bg-gray-100"
            >
              Send Your Resume
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}