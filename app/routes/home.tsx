import type { Route } from "./+types/home";
import {Image} from "@heroui/image";
import {Card, CardHeader, CardBody, CardFooter} from "@heroui/card";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "New React Router App" },
        { name: "description", content: "Welcome to React Router!" },
    ];
}

export default function Home() {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-row gap-4 justify-between items-center">
                <div className="w-[60%]">
                    <Image 
                        src="app/assets/images/museum_portrait.jpeg"
                        radius="none"
                        alt="Portrait of Alissa Park in a museum setting"
                        className="object-cover"
                    />
                </div>
                <div className="w-[40%] text-center">
                    <p className="text-primary text-[4rem]">WELCOME</p>
                    <p className="text-primary text-[3rem]">TO</p>
                    <p className="text-primary text-[4rem]">MY SITE</p>
                </div>
            </div>
            <div className="flex flex-col gap-4 justify-between items-center bg-bg-secondary">
                <div className="text-center">
                    <p className="text-[4rem]">HOWDY!</p>
                    <p className="text-[2rem]">my name is Alissa Park, and here are some fun facts about me!</p>
                </div>
                <div className="flex flex-row justify-between text-center">
                    <div>
                        <Card>
                            <CardBody>
                                <p>1. I graduated from Texas A&M University in Decemember, 2025. Whoop!</p>
                            </CardBody>
                        </Card>
                        <Card>
                            <CardBody>
                                <p>2. I majored in Computer Science with a minor in Statistics.</p>
                            </CardBody>
                        </Card>
                        <Card>
                            <CardBody>
                                <p>3. My main interests are in designing timeless, functional applications while maintaining accessibility for all.</p>
                            </CardBody>
                        </Card>
                    </div>
                    <div>
                        <Image 
                            src="app/assets/images/aggie_ring.jpeg"
                            radius="none"
                            alt="A portratit of Alissa wearing her Aggie Ring"
                            height={200}
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

