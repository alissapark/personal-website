import React, { type JSX } from "react";
import {Divider} from "@heroui/divider";
import { NavLink } from "react-router";

function Header(): JSX.Element {
    return (
        <header>
            <div className="flex flex-row gap-8 justify-between p-4 m-2 items-center">
                <div className="whitespace-nowrap">
                    <NavLink to="/">
                        <h1 className="font-custom text-primary hover:text-secondary">ALISSA PARK</h1>
                    </NavLink>
                </div>
                <Divider className="my-auto text-primary" />
                <div className="whitespace-nowrap">
                    <nav>
                        <ul>
                        <li><NavLink to="/" className="text-primary hover:text-secondary">home</NavLink></li>
                        <li><NavLink to="/my-projects" className="text-primary hover:text-secondary">my projects</NavLink></li>
                        <li><NavLink to="/contact" className="text-primary hover:text-secondary">contact</NavLink></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;
