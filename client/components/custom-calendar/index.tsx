"use client";

import { Calendar } from "@/components/ui/calendar";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Event } from "@/lib/interfaces";
import { pl } from "date-fns/locale";

import { Event as EventComponent } from "../ui/custom/event";
import { Button } from "../ui/button";
import { Check, Home, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCalendarFilters } from "@/hooks/use-filters";
import { debounce } from "nuqs";
import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import {
  Drawer,
  DrawerTitle,
  DrawerHeader,
  DrawerDescription,
  DrawerContent,
  DrawerTrigger,
} from "../../components/ui/drawer";
import { Input } from "../ui/input";
import Section from "../ui/custom/section";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Props = {
  events: Event[];
  allBookedDates: string[];
};

export default function CustomCalendar({ events, allBookedDates }: Props) {
  const router = useRouter();
  const isLg = useMediaQuery("(min-width: 1024px)");

  const {
    filters: { region, city, location, date, type, term },
    setRegion,
    setCity,
    setLocation,
    setDate,
    setType,
    setTerm,
  } = useCalendarFilters();

  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const [regionPopOpen, setRegionPopOpen] = useState<boolean>(false);
  const [cityPopOpen, setCityPopOpen] = useState<boolean>(false);
  const [locationPopOpen, setLocationPopOpen] = useState<boolean>(false);
  const [typePopOpen, setTypePopOpen] = useState<boolean>(false);

  const { regions, cities, locations, types } = useMemo(() => {
    const regSet = new Set<string>();
    const citySet = new Set<string>();
    const locSet = new Set<string>();
    const typeSet = new Set<string>();

    events.forEach((event) => {
      if (event.place?.region) regSet.add(event.place.region);
      if (event.place?.city) citySet.add(event.place.city);
      if (event.place?.location) locSet.add(event.place.location);
      if (event.type) typeSet.add(event.type);
    });

    return {
      regions: Array.from(regSet).sort(),
      cities: Array.from(citySet).sort(),
      locations: Array.from(locSet).sort(),
      types: Array.from(typeSet).sort(),
    };
  }, [events]);

  const booked = useMemo(() => {
    return allBookedDates.map((d) => new Date(d));
  }, [allBookedDates]);

  const handleRegionChange = async function (val: string) {
    setRegion(val);
    setRegionPopOpen(false);
  };

  const handleCityChange = async function (val: string) {
    setCity(val);
    setCityPopOpen(false);
  };

  const handleLocationChange = async function (val: string) {
    setLocation(val);
    setLocationPopOpen(false);
  };

  const handleTypeChange = async function (val: string) {
    setType(val);
    setTypePopOpen(false);
  };

  const handleTermChange = (val: string) => {
    setTerm(val, { limitUrlUpdates: val === "" ? undefined : debounce(500) });
  };

  const handleReset = () => {
    setCity(null);
    setLocation(null);
    setDate(null);
    setType(null);
    setRegion(null);
    setTerm(null);
    setDrawerOpen(false);
    router.push("/calendar");
  };
  const renderFilterForm = () => {
    return (
      <div className="w-full px-4">
        <div className="text-base font-semibold tracking-tight m-0 p-4 ">
          Filtry
        </div>
        <div className="flex flex-col gap-4 w-full">
          <Calendar
            locale={pl}
            timeZone="Europe/Berlin"
            mode="single"
            selected={date ?? undefined}
            onSelect={(newDate) => {
              if (newDate) setDate(newDate);
            }}
            modifiers={{ booked }}
            modifiersClassNames={{ booked: "my-booked-class" }}
            disabled={{ before: new Date() }}
            className="rounded-md border bg-card"
          />
          <Input
            type="text"
            placeholder="Szukaj frazy..."
            value={(term as string) ?? ""}
            onChange={(e) => handleTermChange(e.target.value)}
            className="w-full text-lg rounded-md border border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Popover open={regionPopOpen} onOpenChange={setRegionPopOpen}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                role="combobox"
                aria-expanded={regionPopOpen}
                className=" justify-between "
              >
                {(region as string) || "Województwo"}
                <ChevronsUpDown className="opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className=" p-0 pointer-events-auto">
              <Command>
                <CommandInput
                  placeholder="Wybierz województwo..."
                  className="h-9"
                />
                <CommandList className="h-50">
                  <CommandEmpty>Brak województwa</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value={"Wszystko"}
                      onSelect={() => {
                        handleRegionChange("");
                      }}
                    >
                      {"Wszystko"}
                    </CommandItem>
                    {[...regions].sort().map(
                      (val) =>
                        val && (
                          <CommandItem
                            key={val}
                            value={val}
                            onSelect={(currentValue) => {
                              handleRegionChange(currentValue);
                            }}
                          >
                            {val}
                            <Check
                              className={cn(
                                "ml-auto",
                                region === val ? "opacity-100" : "opacity-0",
                              )}
                            />
                          </CommandItem>
                        ),
                    )}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Popover open={cityPopOpen} onOpenChange={setCityPopOpen}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                role="combobox"
                aria-expanded={cityPopOpen}
                className=" justify-between "
              >
                {(city as string) || "Miejscowość"}
                <ChevronsUpDown className="opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className=" p-0 pointer-events-auto">
              <Command>
                <CommandInput
                  placeholder="Wybierz miejscowość..."
                  className="h-9"
                />
                <CommandList className="h-50">
                  <CommandEmpty>Brak miasta</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value={"Wszystko"}
                      onSelect={() => {
                        handleCityChange("");
                      }}
                    >
                      {"Wszystko"}
                    </CommandItem>
                    {[...cities].sort().map((val) => (
                      <CommandItem
                        key={val}
                        value={val}
                        onSelect={(currentValue) => {
                          handleCityChange(currentValue);
                        }}
                      >
                        {val}
                        <Check
                          className={cn(
                            "ml-auto",
                            city === val ? "opacity-100" : "opacity-0",
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Popover open={locationPopOpen} onOpenChange={setLocationPopOpen}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                role="combobox"
                aria-expanded={locationPopOpen}
                className=" justify-between "
              >
                {(location as string) || "Miejsce"}
                <ChevronsUpDown className="opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className=" p-0 pointer-events-auto">
              <Command>
                <CommandInput
                  placeholder="Wybierz miejsce..."
                  className="h-9"
                />
                <CommandList className="h-50">
                  <CommandEmpty>Brak miejsca</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value={"Wszystko"}
                      onSelect={() => {
                        handleLocationChange("");
                      }}
                    >
                      {"Wszystko"}
                    </CommandItem>
                    {[...locations].sort().map((val) => (
                      <CommandItem
                        key={val}
                        value={val}
                        onSelect={(currentValue) => {
                          handleLocationChange(currentValue);
                        }}
                      >
                        {val}
                        <Check
                          className={cn(
                            "ml-auto",
                            location === val ? "opacity-100" : "opacity-0",
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Popover open={typePopOpen} onOpenChange={setTypePopOpen}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                role="combobox"
                aria-expanded={typePopOpen}
                className=" justify-between "
              >
                {(type as string) || "Typ"}
                <ChevronsUpDown className="opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className=" p-0 pointer-events-auto">
              <Command>
                <CommandInput
                  placeholder="Wybierz miejsce..."
                  className="h-9"
                />
                <CommandList className="h-50">
                  <CommandEmpty>Brak typu</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value={"Wszystko"}
                      onSelect={() => {
                        handleTypeChange("");
                      }}
                    >
                      {"Wszystko"}
                    </CommandItem>
                    {[...types].sort().map((val) => (
                      <CommandItem
                        key={val}
                        value={val}
                        onSelect={(currentValue) => {
                          handleTypeChange(currentValue);
                        }}
                      >
                        {val}
                        <Check
                          className={cn(
                            "ml-auto",
                            type === val ? "opacity-100" : "opacity-0",
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
        <Button
          variant={"reversed"}
          className="w-full text-sm py-4 mt-6 uppercase"
          onClick={handleReset}
        >
          Reset
        </Button>
      </div>
    );
  };

  const filterTitle = city
    ? `Nadchodzące wydarzenia: ${city}`
    : location
      ? `Nadchodzące wydarzenia: ${location}`
      : region
        ? `Nadchodzące wydarzenia: ${region}`
        : "Nadchodzące wydarzenia:";

  return (
    <Section ariaLabel="calendar">
      <div className="mb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">
                  <Home />
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>KALENDARZ</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="grid lg:grid-cols-[30%_60%] lg:justify-between lg:items-start">
        {isLg && (
          <div className="sticky top-[112px] border border-black/10 bg-white dark:border-white/5 dark:bg-card rounded-sm shadow-md p-4">
            {renderFilterForm()}
          </div>
        )}

        {!isLg && (
          <Drawer
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
            direction="left"
          >
            <DrawerTrigger asChild>
              <Button
                variant="reversed"
                className="w-full cursor-pointer py-4 uppercase"
              >
                Filtry
              </Button>
            </DrawerTrigger>
            <DrawerContent className="mx-auto border-none flex flex-col justify-start items-start !w-[320px] p-4 overflow-y-scroll">
              <DrawerHeader className="sr-only">
                <DrawerTitle className="sr-only">Filtry</DrawerTitle>
                <DrawerDescription className="sr-only">
                  Dostosuj wyniki wyszukiwania
                </DrawerDescription>
              </DrawerHeader>
              <div className="overflow-y-auto">{renderFilterForm()}</div>
            </DrawerContent>
          </Drawer>
        )}

        <div aria-label="results" className="flex flex-col">
          {events.length > 0 ? (
            <div>
              <h1 className="p-4 pl-0 text-xl font-bold uppercase">
                {filterTitle}
              </h1>
              {events.map((event, index) => (
                <div
                  key={event.documentId}
                  className="group scale-100 hover:scale-105 transition-all duration-300 custom-backdrop relative custom-backdrop p-4 my-8"
                >
                  <EventComponent index={index} event={event} />
                </div>
              ))}
            </div>
          ) : (
            <h1 className="p-4 pl-0 text-xl">Brak wydarzeń</h1>
          )}
        </div>
      </div>
    </Section>
  );
}
