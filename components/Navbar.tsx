'use client'

import Link from "next/link";
import {usePathname} from "next/navigation";
import Image from "next/image";
import {cn} from "@/lib/utils";
import { SignInButton, SignUpButton, Show, UserButton, useUser } from "@clerk/nextjs";

const navLinks = [
    {
        label: "Library",
        href: "/",
    },
    {
        label: "Add New Book",
        href: "/books/new",
    },
];


const Navbar = () => {

    const pathName = usePathname();
    const { user } = useUser();

    return (
        <header className="w-full px-4 fixed z-50 bg-[#fbf8ef]">
            <div className="wrapper navbar-height py-4 flex justify-between items-center">
                <Link
                    href="/"
                    className="flex gap-0.5 items-center"
                >
                    <Image
                        src="/assets/logo.png"
                        alt="Bookified Logo"
                        width={42}
                        height={26}
                        className="rounded-full"
                    />
                    <span className="logo-text">Bookified</span>
                </Link>

                <nav className="w-fit flex gap-7.5 items-center">
                    {
                        navLinks.map(({ label, href}) => {
                            const isActive = pathName === href || (href !== "/" && pathName.startsWith(href));
                            return (
                                <Link
                                    href={href}
                                    key={label}
                                    className={cn('nav-link-base', isActive ? 'nav-link-active' : 'text-black hover:opacity-70')}
                                >
                                    {label}
                                </Link>
                            )
                        })
                    }

                    <div className="flex gap-7.5 items-center">
                        <Show when="signed-out">
                            <SignInButton mode="modal"/>
                            <SignUpButton mode="modal"/>
                        </Show>
                        <Show when="signed-in">
                            <div className="nav-user-link">
                                <UserButton />
                                { user?.firstName && (
                                    <Link
                                        href="/subscriptions"
                                        className="nav-user-name"
                                    >
                                        {user.firstName}
                                    </Link>
                                )}
                            </div>
                        </Show>
                    </div>
                </nav>
            </div>
        </header>
    )
}
export default Navbar
