import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { CheckCircle, Droplets, Sparkles, Shield, Heart, Wind, Utensils, BookOpen } from "lucide-react";

export function Hygiene() {
  const hygieneStandards = [
    {
      icon: <Droplets className="w-10 h-10" />,
      title: "Daily Sanitization",
      description: "All classrooms, hallways, and common areas are sanitized multiple times daily",
      color: "bg-blue-500",
      practices: [
        "Touch points cleaned every 2 hours",
        "Professional cleaning staff trained in hygiene protocols",
        "Use of EPA-approved disinfectants",
        "Regular deep cleaning schedules"
      ]
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Clean Facilities",
      description: "Immaculate washrooms and hygiene stations throughout campus",
      color: "bg-green-500",
      practices: [
        "Automated soap and sanitizer dispensers",
        "Contactless water fixtures",
        "Regular inspection and maintenance",
        "24/7 hygiene monitoring"
      ]
    },
    {
      icon: <Wind className="w-10 h-10" />,
      title: "Air Quality",
      description: "Advanced ventilation systems ensuring fresh, clean air circulation",
      color: "bg-cyan-500",
      practices: [
        "HEPA air filtration systems",
        "Natural ventilation in all classrooms",
        "Regular air quality testing",
        "Indoor plants for air purification"
      ]
    },
    {
      icon: <Utensils className="w-10 h-10" />,
      title: "Food Safety",
      description: "Strict hygiene protocols in our cafeteria and food preparation areas",
      color: "bg-orange-500",
      practices: [
        "Licensed food handlers",
        "Daily kitchen sanitization",
        "Temperature-controlled storage",
        "Regular health inspections"
      ]
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Health Screening",
      description: "Proactive health monitoring and screening procedures",
      color: "bg-purple-500",
      practices: [
        "Daily temperature checks",
        "Health questionnaires",
        "Isolation rooms for unwell students",
        "Nurse on-site at all times"
      ]
    },
    {
      icon: <BookOpen className="w-10 h-10" />,
      title: "Hygiene Education",
      description: "Teaching students proper hygiene habits and healthy practices",
      color: "bg-pink-500",
      practices: [
        "Regular hygiene workshops",
        "Hand washing demonstrations",
        "Personal hygiene curriculum",
        "Student hygiene ambassadors"
      ]
    }
  ];

  const certifications = [
    { name: "ISO 9001:2015", description: "Quality Management" },
    { name: "OSHA Compliant", description: "Health & Safety Standards" },
    { name: "Green School", description: "Environmental Excellence" },
    { name: "Health Department Approved", description: "Hygiene & Sanitation" }
  ];

  const dailyRoutines = [
    {
      time: "Before School",
      activities: [
        "All surfaces sanitized",
        "Air purification systems activated",
        "Temperature screening station set up",
        "Hygiene stations restocked"
      ]
    },
    {
      time: "During School",
      activities: [
        "Hand washing before meals and activities",
        "Regular classroom ventilation",
        "Supervised hygiene practices",
        "Immediate cleaning of spills"
      ]
    },
    {
      time: "After School",
      activities: [
        "Complete facility deep cleaning",
        "UV sanitization in select areas",
        "Waste disposal and management",
        "Preparation for next day"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8SHlnaWVuZXxlbnwwfHwwfHx8MA%3D%3D"
            alt="Hygiene practices"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A4F6E]/90 to-[#4CAF50]/85"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">
            Health & <span className="text-[#FF9800]">Hygiene</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-4">
            Your Child's Health is Our Top Priority
          </p>
          <div className="flex items-center justify-center gap-3 text-lg">
            <CheckCircle className="w-6 h-6 text-[#4CAF50]" />
            <span>Clean • Safe • Healthy Environment</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <Heart className="w-16 h-16 text-[#FF9800] mx-auto mb-6" />
            <h2 className="text-3xl text-[#2A4F6E] mb-6">
              Our Commitment to Hygiene Excellence
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              At Bright Future School, we maintain the highest standards of cleanliness and hygiene. 
              Our comprehensive hygiene program ensures that every child learns and plays in a safe, 
              clean, and healthy environment. We believe that good hygiene practices are fundamental 
              to student well-being and academic success.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our dedicated team works tirelessly to maintain spotless facilities, implement rigorous 
              sanitation protocols, and educate students about the importance of personal hygiene and 
              public health.
            </p>
          </div>
        </div>
      </section>

      {/* Hygiene Standards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#2A4F6E] mb-4">
              Our Hygiene Standards
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive protocols ensuring the highest level of cleanliness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hygieneStandards.map((standard, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className={`${standard.color} w-16 h-16 rounded-full flex items-center justify-center text-white mb-4`}>
                    {standard.icon}
                  </div>
                  <CardTitle className="text-2xl text-[#2A4F6E]">{standard.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{standard.description}</p>
                  <div className="space-y-2">
                    {standard.practices.map((practice, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${standard.color.replace('bg-', 'text-')}`} />
                        <span className="text-sm text-gray-700">{practice}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Routines */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#2A4F6E] mb-4">
              Daily Hygiene Routines
            </h2>
            <p className="text-xl text-gray-600">
              Structured cleaning schedules throughout the day
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {dailyRoutines.map((routine, index) => (
              <Card key={index} className="border-none shadow-lg bg-white">
                <CardHeader className="bg-gradient-to-r from-[#2A4F6E] to-[#4CAF50] text-white rounded-t-lg">
                  <CardTitle className="text-2xl">{routine.time}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {routine.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-[#4CAF50] mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Images */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#2A4F6E] mb-4">
              Our Clean Facilities
            </h2>
            <p className="text-xl text-gray-600">
              A glimpse of our well-maintained campus
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1585247411924-f1c8286ce3a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHdhc2hpbmclMjBoYW5kcyUyMGh5Z2llbmV8ZW58MXx8fHwxNzczNzMzNjk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Hand washing station"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-2xl text-white">Modern Hand Washing Stations</h3>
                <p className="text-white/90">Encouraging proper hand hygiene</p>
              </div>
            </div>

            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1675999656701-c141e77262c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHNjaG9vbCUyMGNhZmV0ZXJpYXxlbnwxfHx8fDE3NzM3MzM2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Clean cafeteria"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-2xl text-white">Spotless Cafeteria</h3>
                <p className="text-white/90">Clean dining environment for all students</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gradient-to-r from-[#2A4F6E] to-[#4CAF50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-white mb-4">
              Certifications & Standards
            </h2>
            <p className="text-xl text-white/90">
              Officially recognized for our hygiene excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="border-none bg-white/95 backdrop-blur text-center">
                <CardContent className="p-6">
                  <Shield className="w-16 h-16 text-[#4CAF50] mx-auto mb-4" />
                  <h3 className="text-xl text-[#2A4F6E] mb-2">{cert.name}</h3>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                  <Badge className="mt-4 bg-[#4CAF50]">Certified</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Student Hygiene Education */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl text-[#2A4F6E] mb-6">
                Teaching Healthy Habits
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                We believe that hygiene education is just as important as maintaining clean facilities. 
                Our comprehensive hygiene curriculum teaches students the importance of personal cleanliness, 
                healthy habits, and disease prevention.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#2A4F6E] mb-1">Interactive Workshops</h3>
                    <p className="text-gray-600">Fun, engaging sessions on proper hand washing and hygiene</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#2A4F6E] mb-1">Health Champions Program</h3>
                    <p className="text-gray-600">Student ambassadors promoting hygiene awareness</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#2A4F6E] mb-1">Regular Health Talks</h3>
                    <p className="text-gray-600">Expert speakers educate on nutrition and wellness</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://media.istockphoto.com/id/1323841970/photo/washing-hands-at-school.webp?a=1&b=1&s=612x612&w=0&k=20&c=pLGgoi4IfrhlIrSIUOBkN9sPHBSBgtyZqLREyHddCvI="
                alt="Students learning"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF9800] to-[#F57C00]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl mb-6">
            See Our Standards in Action
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Visit our campus and experience our commitment to cleanliness and health firsthand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#FF9800] hover:bg-gray-100 px-8 py-4 rounded-lg text-lg transition-colors">
              Schedule a Tour
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-[#FF9800] px-8 py-4 rounded-lg text-lg transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
