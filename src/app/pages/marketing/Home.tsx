import { Link } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { GraduationCap, Users, BookOpen, Award, Heart, TrendingUp, Star, CheckCircle } from "lucide-react";

export function Home() {
  const features = [
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Excellence in Education",
      description: "Top-tier curriculum designed to nurture academic brilliance and critical thinking",
      color: "bg-blue-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Teachers",
      description: "Passionate educators committed to every student's success and growth",
      color: "bg-green-500"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Modern Facilities",
      description: "State-of-the-art classrooms, labs, and learning spaces for holistic development",
      color: "bg-orange-500"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Proven Results",
      description: "Consistently high academic performance and student achievement rates",
      color: "bg-purple-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Safe Environment",
      description: "Nurturing atmosphere where every child feels valued and protected",
      color: "bg-pink-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Future Ready",
      description: "Preparing students for tomorrow's challenges with 21st-century skills",
      color: "bg-indigo-500"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Students" },
    { number: "50+", label: "Expert Teachers" },
    { number: "15+", label: "Years of Excellence" },
    { number: "98%", label: "Parent Satisfaction" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Parent",
      content: "The best decision we made for our children's education. The teachers are amazing and the facilities are world-class!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Parent",
      content: "My daughter has thrived here. The school's focus on both academics and character development is exceptional.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Parent",
      content: "Outstanding school! The smart portal keeps us connected and informed about our child's progress every day.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Happy students"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A4F6E]/95 via-[#2A4F6E]/80 to-[#4CAF50]/70"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl mb-6 animate-fade-in">
            Welcome to <span className="text-[#FF9800]">Bright Future School</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Where Every Child's Potential Shines Bright
          </p>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto opacity-90">
            Join our community of excellence where innovation meets education, 
            and every student is empowered to achieve their dreams
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="border-2 bg-[#FF9800] hover:bg-[#F57C00] text-white px-8 py-6 text-lg">
              Schedule a Tour
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-black hover:bg-white hover:text-[#2A4F6E] px-8 py-6 text-lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-[#2A4F6E] to-[#4CAF50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-4xl md:text-5xl mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#2A4F6E] mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover what makes Bright Future School the perfect choice for your child's education
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className={`${feature.color} w-16 h-16 rounded-full flex items-center justify-center text-white mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl text-[#2A4F6E] mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#2A4F6E] mb-4">
              Life at Our School
            </h2>
            <p className="text-xl text-gray-600">
              Experience the vibrant learning environment
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="aspect-square overflow-hidden rounded-lg">
              <ImageWithFallback
                src="https://plus.unsplash.com/premium_photo-1722384020287-7e42d066de8e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8U2NpZW5jZSUyMGNsYXNzfGVufDB8fDB8fHww"
                alt="Science class"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1700914298569-8f396c0802bb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjZ8fGtpZHMlMjBTcG9ydHMlMjBkYXl8ZW58MHx8MHx8fDA%3D"
                alt="Sports day"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <ImageWithFallback
                src="https://media.istockphoto.com/id/1903747144/photo/group-of-diversity-school-children-learning-acrylic-art-together-in-art-class.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZqtnI0sv0YUFwNZKgYQ0q9cjU4kkqfdRQ1YdTL1KLpg="
                alt="Art class"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1716324339623-384495f47373?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMExpYnJhcnl8ZW58MHx8MHx8fDA%3D"
                alt="Library"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="text-center">
            <Link to="/gallery">
              <Button className="bg-[#4CAF50] hover:bg-[#388E3C] text-white px-8 py-6 text-lg">
                View Full Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-[#2A4F6E] to-[#1a3347]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">
              What Parents Say
            </h2>
            <p className="text-xl text-white/80">
              Real experiences from our school community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/95 backdrop-blur border-none">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FF9800] text-[#FF9800]" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="text-[#2A4F6E]">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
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
            Ready to Join Our Family?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Give your child the gift of exceptional education. Enroll today and watch them thrive!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#FF9800] hover:bg-gray-100 px-8 py-6 text-lg">
              Apply Now
            </Button>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-2 border-gray text-black hover:bg-white hover:text-[#FF9800] px-8 py-6 text-lg">
                Learn More About Us
              </Button>
            </Link>
            <Link to="/portal">
              <Button size="lg" variant="outline" className="border-2 border-gray text-black hover:bg-white hover:text-[#FF9800] px-8 py-6 text-lg">
                Smart Portal Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}