import { HeroDot } from "./HeroDot1Svg";
import { HeroDot2 } from "./HeroDot2Svg";

export default function HeroSection() {
    return (
        <div className="bg-amber-600 hero bg-[url(./assets/heroImg.png)]">
            <div className="heroDot first">
                <HeroDot />
            </div>
            <div className="heroDot second">
                <HeroDot />
            </div>
            <div className="heroDot third">
                <HeroDot />
            </div>
            <div className="heroDot2">
                <HeroDot2 />
            </div>
            <div className="container md:mt-60! ">
                <h1 className="font-extrabold text-4xl lg:text-6xl! font-gilroy-bold capitalize mx-auto  lg:max-w-[70%]">
                    Make your interior more minimalistic & modern
                </h1>

                <h5 className="font-gilroy-light mx-auto max-w-[55%]">
                    Turn your room with panto into a lot more minimalist and
                    modern with ease and speed
                </h5>
            </div>
        </div>
    );
}
