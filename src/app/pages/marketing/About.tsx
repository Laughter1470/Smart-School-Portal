import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Calendar, MapPin, Clock, Users, Target, Eye, Award, BookOpen } from "lucide-react";

export function About() {
  const values = [
    {
      icon: <Target className="w-10 h-10" />,
      title: "Excellence",
      description: "We strive for the highest standards in everything we do",
      color: "bg-blue-500"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Community",
      description: "Building strong relationships between students, parents, and teachers",
      color: "bg-green-500"
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Innovation",
      description: "Embracing new methods and technologies in education",
      color: "bg-orange-500"
    },
    {
      icon: <BookOpen className="w-10 h-10" />,
      title: "Integrity",
      description: "Fostering honesty, respect, and responsibility in all we do",
      color: "bg-purple-500"
    }
  ];

  const upcomingEvents = [
    {
      date: "March 25, 2026",
      time: "9:00 AM - 12:00 PM",
      title: "Spring Science Fair",
      description: "Students showcase their innovative science projects and experiments",
      location: "Main Auditorium",
      color: "bg-blue-500"
    },
    {
      date: "April 5, 2026",
      time: "2:00 PM - 4:00 PM",
      title: "Parent-Teacher Conference",
      description: "Meet with teachers to discuss your child's progress and development",
      location: "Individual Classrooms",
      color: "bg-green-500"
    },
    {
      date: "April 15, 2026",
      time: "10:00 AM - 2:00 PM",
      title: "Annual Sports Day",
      description: "A day of athletic competitions, team building, and celebration",
      location: "School Sports Complex",
      color: "bg-orange-500"
    },
    {
      date: "April 22, 2026",
      time: "6:00 PM - 8:00 PM",
      title: "Art & Music Exhibition",
      description: "Students display their artistic talents through visual arts and performances",
      location: "Arts Center",
      color: "bg-purple-500"
    },
    {
      date: "May 10, 2026",
      time: "9:00 AM - 3:00 PM",
      title: "Career Day",
      description: "Professional speakers inspire students about various career paths",
      location: "School Grounds",
      color: "bg-pink-500"
    },
    {
      date: "June 1, 2026",
      time: "10:00 AM - 1:00 PM",
      title: "Summer Festival",
      description: "End of year celebration with food, games, and entertainment",
      location: "Outdoor Campus",
      color: "bg-indigo-500"
    }
  ];

  const milestones = [
    { year: "2010", event: "School Founded", description: "Beginning our journey of educational excellence" },
    { year: "2013", event: "New Science Wing", description: "State-of-the-art laboratories opened" },
    { year: "2016", event: "International Accreditation", description: "Recognized for educational quality" },
    { year: "2019", event: "Digital Learning Initiative", description: "Smart classrooms in every grade" },
    { year: "2023", event: "Sports Complex", description: "Olympic-standard facilities launched" },
    { year: "2025", event: "Smart Parent Portal", description: "Revolutionary digital engagement system" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://plus.unsplash.com/premium_photo-1663040225613-98b7801c48a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U2Nob29sJTIwYnVpbGRpbmd8ZW58MHx8MHx8fDA%3D"
            alt="School building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A4F6E]/90 to-[#4CAF50]/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">
            About <span className="text-[#FF9800]">Our School</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            15 Years of Excellence in Education
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-none shadow-lg">
              <CardHeader className="bg-gradient-to-r from-[#2A4F6E] to-[#4CAF50] text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-3xl">
                  <Eye className="w-10 h-10" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed">
                  To be a world-class educational institution that nurtures confident, creative, and 
                  compassionate global citizens who are equipped to excel in an ever-changing world. 
                  We envision a future where every student discovers their unique potential and contributes 
                  meaningfully to society.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader className="bg-gradient-to-r from-[#4CAF50] to-[#FF9800] text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-3xl">
                  <Target className="w-10 h-10" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed">
                  To provide a safe, nurturing, and intellectually stimulating environment that promotes 
                  academic excellence, character development, and lifelong learning. We are committed to 
                  fostering innovation, critical thinking, and social responsibility while celebrating 
                  diversity and individual strengths.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#2A4F6E] mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-8">
                  <div className={`${value.color} w-20 h-20 rounded-full flex items-center justify-center text-white mb-4 mx-auto`}>
                    {value.icon}
                  </div>
                  <h3 className="text-2xl text-[#2A4F6E] mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-gradient-to-br from-[#2A4F6E] to-[#1a3347]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-white/80">
              Key milestones in our history
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <Card key={index} className="bg-white/95 backdrop-blur border-none">
                <CardContent className="p-6">
                  <div className="text-4xl text-[#FF9800] mb-2">{milestone.year}</div>
                  <h3 className="text-xl text-[#2A4F6E] mb-2">{milestone.event}</h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#2A4F6E] mb-4">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600">
              Join us for these exciting school activities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`${event.color} h-2`}></div>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <Calendar className={`w-6 h-6 ${event.color.replace('bg-', 'text-')}`} />
                    <div>
                      <div className="text-[#2A4F6E]">{event.date}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl text-[#2A4F6E] mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF9800] to-[#F57C00]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl mb-6">
            Want to Learn More?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Schedule a campus tour or reach out to our admissions team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#FF9800] hover:bg-gray-100 px-8 py-6 text-lg">
              Schedule Tour
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-gray text-black hover:bg-white hover:text-[#FF9800] px-8 py-6 text-lg">
              Contact Admissions
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
