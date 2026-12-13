import { ArrowLeft, ArrowRight } from 'lucide-react'
import Slide1 from './components/slide1'
import Slide2 from './components/slide2'
import Slide3 from './components/slide3'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const Hero = () => {

  const slides = [Slide1, Slide2, Slide3];

  return (
    <Carousel className="h-160" opts={{ loop: true }}>
      <CarouselContent className={"h-full"}>
        {slides.map((Slide, idx) => (
          <CarouselItem key={idx} className={"h-full"}>
            <Slide/>
          </CarouselItem>
        ))}
        
      </CarouselContent>
      

      <CarouselPrevious className={"rounded-full! p-0! w-12! h-12! border border-white text-white mix-blend-difference hover:bg-white absolute left-10"}>
       <ArrowLeft className="w-5 h-5" />
      </CarouselPrevious>
      <CarouselNext className={"rounded-full! p-0! w-12! h-12! border border-white text-white mix-blend-difference hover:bg-white absolute right-10"}>
       <ArrowRight className="w-5 h-5" />
      </CarouselNext>
    </Carousel>
  )
}

export default Hero