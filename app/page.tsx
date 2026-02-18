import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

//components
import { Socials } from "@/components/Socials";
import { Photo } from "@/components/Photo";
import { Stats } from "@/components/Stats";

export default function Home() {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Software Developer</span>
            <h1 className="h1">
              Hello I'm <br />{" "}
              <span className="text-accent-strong">Aparna G</span>
            </h1>
            <p className="max-w-[500px] mb-9 mt-2 text-white/80">
              Full Stack Developer at Dbiz.ai crafting scalable web solutions
              using Ruby on Rails, ReactJS, NextJS, and NodeJS. Passionate about
              clean architecture, performance-driven development, and continuous
              learning.
            </p>
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <Button
                variant={"outline"}
                size={"lg"}
                className="uppercase flex items-center gap-2"
              >
                <span>Dowmload CV</span>
                <FiDownload className="text-xl" />
              </Button>
              <div className="mb-8 xl:mb-0">
                <Socials
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent-strong rounded-full flex justify-center items-center text-accent-strong text-base hover:bg-accent-strong hover:text-brand hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      {/* To Do : enable this in the future */}
      {/* <Stats />  */} 
    </section>
  );
}
