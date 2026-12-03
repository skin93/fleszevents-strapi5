"use client";

import React from "react";
import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { Facebook, Youtube, Menu } from "lucide-react";

import Image from "next/image";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components//ui/dropdown-menu";
import { ButtonLink } from "@/components/ui/custom/button-link";
import SearchDialog from "@/components/ui/custom/search-dialog";
import { Separator } from "../ui/separator";

const navLinks1: Array<{ title: string; path: string }> = [
  { title: "polecamy", path: "/polecamy" },
  { title: "festiwale", path: "/festiwale" },
  { title: "koncerty", path: "/koncerty" },
  { title: "patronat", path: "/patronat" },
  { title: "newsy", path: "/newsy" },
  { title: "premiery", path: "/premiery" },
  { title: "relacje", path: "/relacje" },
  { title: "wywiady", path: "/wywiady" },
];

const navLinks2: Array<{ title: string; path: string }> = [
  { title: "festiwalowa mapa", path: "/festiwalowa-mapa" },
  { title: "kalendarz", path: "/kalendarz" },
];

const navLinks3: Array<{ title: string; path: string }> = [
  { title: "galerie", path: "/galerie" },
  { title: "kontakt", path: "/kontakt" },
];

export default function Header() {
  return (
    <header className="p-4 sticky top-0 z-50 shadow-md bg-background text-foreground">
      <div className="max-w-7xl mx-auto flex justify-between h-20">
        <div>
          <Link
            href="/"
            className="p-0 shrink-0  flex justify-start items-center relative w-[100px] h-full"
          >
            <Image
              loading={"eager"}
              fill
              src="/FE_2_baner.svg"
              className="cursor-pointer w-full h-full m-0 block dark:hidden"
              alt="logo"
            />
            <Image
              loading={"eager"}
              fill
              src="/FE_1_baner.svg"
              className="cursor-pointer w-full h-full m-0 hidden dark:block"
              alt="logo"
            />
          </Link>
        </div>

        <nav
          aria-label="main-navigation"
          className="hidden lg:flex justify-start items-center gap-2 "
        >
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm  ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:cursor-pointer uppercase underline-offset-4 hover:underline py-2 px-4 font-bold sale-100 hover:scale-105 transition-all duration-300">
              KATEGORIE
            </DropdownMenuTrigger>

            <DropdownMenuContent className="z-1000">
              {navLinks1.map(({ title, path }) => (
                <DropdownMenuItem
                  className="h-10 uppercase font-bold sale-100 hover:scale-105 transition-all duration-300"
                  key={title}
                >
                  <Link href={path}>{title}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {navLinks2.map(({ title, path }) => (
            <ButtonLink key={title} href={path}>
              {title}
            </ButtonLink>
          ))}
          {navLinks3.map(({ title, path }) => (
            <ButtonLink key={title} href={path}>
              {title}
            </ButtonLink>
          ))}
        </nav>

        <div className="flex flex-row items-center">
          <div className="block">
            <ButtonLink href="https://facebook.com/flesz.events">
              <Facebook />
            </ButtonLink>
            <ButtonLink href="https://www.youtube.com/channel/UCtJGqTQUcJRNVi4gBqVqAfg">
              <Youtube />
            </ButtonLink>
          </div>
          <SearchDialog />
          <ModeToggle />
          <div className="lg:hidden flex flex-row justify-center">
            <Drawer direction="right">
              <DrawerTrigger>
                <Menu className="cursor-pointer" aria-label="menu-button" />
              </DrawerTrigger>
              <DrawerContent className="!w-fit justify-start gap-2 bg-muted mt-0 py-4 h-fit">
                <DrawerHeader className="hidden">
                  <DrawerTitle>Menu</DrawerTitle>
                  <DrawerDescription>Menu with nav links</DrawerDescription>
                </DrawerHeader>
                {navLinks2.map(({ title, path }) => (
                  <ButtonLink key={title} href={path}>
                    {title}
                  </ButtonLink>
                ))}
                <Separator className="bg-muted-foreground !h-[2px]" />
                {navLinks1.map(({ title, path }) => (
                  <ButtonLink key={title} href={path}>
                    {title}
                  </ButtonLink>
                ))}
                <Separator className="bg-muted-foreground !h-[2px]" />
                {navLinks3.map(({ title, path }) => (
                  <ButtonLink key={title} href={path}>
                    {title}
                  </ButtonLink>
                ))}
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </div>
    </header>
  );
}
