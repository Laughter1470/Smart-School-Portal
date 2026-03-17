import { useState } from "react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "../../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { X } from "lucide-react";

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = {
    academics: [
      {
        src: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGFjYWRlbWljc3xlbnwwfHwwfHx8MA%3D%3D",
        title: "Kids Studying",
        description: "Students reading at the library with their peers"
      },
      {
        src: "https://plus.unsplash.com/premium_photo-1726876849346-14a560078474?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8",
        title: "Happy Kids",
        description: "Students Learning in group to build a interactive mind"
      },
      {
        src: "https://plus.unsplash.com/premium_photo-1664300897489-fd98eee64faf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bGlicmFyeXxlbnwwfHwwfHx8MA%3D%3D",
        title: "Library",
        description: "Our extensive library with thousands of books and resources"
      },
      {
        src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2xhc3Nyb29tJTIwTGVhcm5pbmd8ZW58MHx8MHx8fDA%3D",
        title: "Classroom Learning",
        description: "Engaged students in an interactive classroom session"
      }
    ],
    sports: [
      {
        src: "https://media.istockphoto.com/id/1138369919/photo/group-of-school-kids-playing-tug-of-war.webp?a=1&b=1&s=612x612&w=0&k=20&c=0AeHnrzpPtKvnKuhReP-2twrtRUeTTHJYLdckwrUWPU=",
        title: "Sports Day",
        description: "Kids playing tug of war at the Annual sports competition and athletic events"
      },
      {
        src: "https://media.istockphoto.com/id/2226692498/photo/empty-soccer-field-with-green-grass.webp?a=1&b=1&s=612x612&w=0&k=20&c=qcg2XiOy5eJLhs6wEBE-6L5UqYZdh-6ABK2-jAXumGY=",
        title: "Sport Facilities",
        description: "State of the act sporting facilities and equipment"
      },
      {
        src: "https://media.istockphoto.com/id/665004950/photo/happy-kids-having-fun-on-playground-in-kindergarten.webp?a=1&b=1&s=612x612&w=0&k=20&c=p7QO0oX_zTpRcDM0dAdWZ52tvbF9xhtgPnoy4kwog3Q=",
        title: "Sports Complex",
        description: "Our modern sports facilities and indoor fields for our kindergarten"
      }
    ],
    arts: [
      {
        src: "https://media.istockphoto.com/id/1151224020/photo/teacher-with-preschoolers-finger-painting-at-class.webp?a=1&b=1&s=612x612&w=0&k=20&c=iAZ_hBwMdz_nP05xCny_M-dr7uEGCGXbwFminHxcfKQ=",
        title: "Art Class",
        description: "Students exploring creativity through visual arts"
      },
      {
        src: "https://images.unsplash.com/photo-1678027783638-345d5041b529?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGtpZHMlMjBNdXNpYyUyMFByb2dyYW18ZW58MHx8MHx8fDA%3D",
        title: "Music Program",
        description: "Learning instruments and developing musical talents"
      }
    ],
    events: [
      {
        src: "https://images.unsplash.com/photo-1642475663059-e69b9074b371?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGtpZHMlMjBHcmFkdWF0aW9uJTIwQ2VyZW1vbnl8ZW58MHx8MHx8fDA%3D",
        title: "Graduation Ceremony",
        description: "Celebrating our students' achievements and success"
      },
      {
        src: "https://images.unsplash.com/photo-1766932901295-d4185660341b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGtpZHMlMjBhcnQlMjBjbGFzc3xlbnwwfHwwfHx8MA%3D%3D",
        title: "Art Display Day",
        description: "Students Having fun at our Art-display-day"
      }
    ]
  };

  const ImageModal = ({ src, title }: { src: string; title: string }) => (
    <Dialog open={selectedImage === src} onOpenChange={(open) => !open && setSelectedImage(null)}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/95">
        <button
          onClick={() => setSelectedImage(null)}
          className="absolute top-4 right-4 z-50 text-white hover:text-gray-300 transition-colors"
        >
          <X className="w-8 h-8" />
        </button>
        <ImageWithFallback
          src={src}
          alt={title}
          className="w-full h-auto"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <h3 className="text-2xl text-white">{title}</h3>
        </div>
      </DialogContent>
    </Dialog>
  );

  const GalleryGrid = ({ images }: { images: typeof galleryImages.academics }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <Card
          key={index}
          className="group cursor-pointer overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300"
          onClick={() => setSelectedImage(image.src)}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <ImageWithFallback
              src={image.src}
              alt={image.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl mb-2">{image.title}</h3>
                <p className="text-sm text-white/90">{image.description}</p>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://plus.unsplash.com/premium_photo-1683134703901-60d4709d9570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fGNsYXNzcm9vbXxlbnwwfHwwfHx8MA%3D%3D"
            alt="School gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A4F6E]/90 to-[#4CAF50]/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">
            Photo <span className="text-[#FF9800]">Gallery</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Capturing Moments of Learning, Growth, and Joy
          </p>
        </div>
      </section>

      {/* Gallery Tabs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5 mb-12 h-auto">
              <TabsTrigger value="all" className="text-lg py-3 data-[state=active]:bg-[#2A4F6E] data-[state=active]:text-white">
                All
              </TabsTrigger>
              <TabsTrigger value="academics" className="text-lg py-3 data-[state=active]:bg-[#2A4F6E] data-[state=active]:text-white">
                Academics
              </TabsTrigger>
              <TabsTrigger value="sports" className="text-lg py-3 data-[state=active]:bg-[#4CAF50] data-[state=active]:text-white">
                Sports
              </TabsTrigger>
              <TabsTrigger value="arts" className="text-lg py-3 data-[state=active]:bg-[#FF9800] data-[state=active]:text-white">
                Arts
              </TabsTrigger>
              <TabsTrigger value="events" className="text-lg py-3 data-[state=active]:bg-purple-500 data-[state=active]:text-white">
                Events
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...galleryImages.academics, ...galleryImages.sports, ...galleryImages.arts, ...galleryImages.events].map((image, index) => (
                  <Card
                    key={index}
                    className="group cursor-pointer overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300"
                    onClick={() => setSelectedImage(image.src)}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <ImageWithFallback
                        src={image.src}
                        alt={image.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <h3 className="text-xl mb-2">{image.title}</h3>
                          <p className="text-sm text-white/90">{image.description}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="academics" className="mt-0">
              <GalleryGrid images={galleryImages.academics} />
            </TabsContent>

            <TabsContent value="sports" className="mt-0">
              <GalleryGrid images={galleryImages.sports} />
            </TabsContent>

            <TabsContent value="arts" className="mt-0">
              <GalleryGrid images={galleryImages.arts} />
            </TabsContent>

            <TabsContent value="events" className="mt-0">
              <GalleryGrid images={galleryImages.events} />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          src={selectedImage}
          title={
            [...galleryImages.academics, ...galleryImages.sports, ...galleryImages.arts, ...galleryImages.events]
              .find(img => img.src === selectedImage)?.title || ""
          }
        />
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#2A4F6E] to-[#4CAF50]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl mb-6">
            Experience It Yourself
          </h2>
          <p className="text-xl mb-8 opacity-90">
            See our vibrant campus and amazing facilities in person
          </p>
          <Button size="lg" className="bg-[#FF9800] hover:bg-[#F57C00] text-white px-8 py-6 text-lg">
            Schedule a Campus Tour
          </Button>
        </div>
      </section>
    </div>
  );
}
