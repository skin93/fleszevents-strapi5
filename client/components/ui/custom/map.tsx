/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import L, { Icon, LatLngExpression } from "leaflet";
import { useState, useRef, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-markercluster";
import { Dialog, DialogContent, DialogTrigger } from "../dialog";
import { Button } from "../button";
import Link from "next/link";
import { cn, formatDateToLocal } from "@/lib/utils";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { Marker as MarkerType } from "@/lib/interfaces";

import Image from "strapi-next-image";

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
import { MapLibreTileLayer } from "./map-libre-tile-layer";
import { Check, ChevronsUpDown } from "lucide-react";
import isValidUrl from "@/lib/isValidUrl";
import { useRouter } from "next/navigation";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../drawer";
import { useMapFilters } from "@/hooks/use-filters";

export default function Map({ markers }: { markers: MarkerType[] }) {
  const router = useRouter();
  const center = [51.974077, 19.451946];
  const zoom = 6;

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (markers.length === 1) {
      map.setView(markers[0].position, 8, { animate: true });
    } else {
      map.setView([51.974077, 19.451946], zoom, { animate: true });
    }
  }, [markers]);
  const {
    filters: { region, city, fest, genre, location },
    setRegion,
    setCity,
    setFest,
    setGenre,
    setLocation,
  } = useMapFilters();

  const [regionPopOpen, setRegionPopOpen] = useState<boolean>(false);
  const [cityPopOpen, setCityPopOpen] = useState<boolean>(false);
  const [locationPopOpen, setLocationPopOpen] = useState<boolean>(false);
  const [festPopOpen, setFestPopOpen] = useState<boolean>(false);
  const [genrePopOpen, setGenrePopOpen] = useState<boolean>(false);

  const mapRef = useRef<L.Map>(null);

  const regions = new Set(markers.map((marker) => marker.region));
  const cities = new Set(markers.map((marker) => marker.city));
  const locations = new Set(markers.map((marker) => marker.location));
  const names = new Set(markers.map((marker) => marker.alt));
  const genres = new Set(
    markers.flatMap((marker) => marker.music_types?.map((type) => type.name)),
  );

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

  const handleFestChange = async function (val: string) {
    setFest(val);
    setFestPopOpen(false);
  };

  const handleGenreChange = async function (val: string) {
    setGenre(val);
    setGenrePopOpen(false);
  };

  const handleReset = async function () {
    setRegion("");
    setCity("");
    setLocation("");
    setFest("");
    setGenre("");
    router.push("/festival-map");
  };

  const customIcon = new Icon({
    iconUrl: "/icons8-stage-64.png",
    iconSize: [30, 30], // size of the icon
  });

  const createClusterCustomIcon = function (cluster: any) {
    return L.divIcon({
      html: `<div>${cluster.getChildCount()}</dvi>`,
      className:
        "!flex !justify-center !items-center !bg-black rounded-full text-white w-full h-full",
      iconSize: L.point(30, 30, true),
    });
  };

  return (
    <section className="relative">
      <MapContainer
        ref={mapRef}
        preferCanvas={true}
        center={center as LatLngExpression}
        maxZoom={14}
        zoom={zoom}
        minZoom={zoom}
        scrollWheelZoom={true}
        className="w-[100svw] min-h-custom"
      >
        <MapLibreTileLayer
          attribution='&copy; <a href="https://openfreemap.org/" target="_blank">OpenFreeMap</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>'
          url="https://tiles.openfreemap.org/styles/positron"
        />
        <MarkerClusterGroup
          maxClusterRadius={50}
          chunkedLoading
          iconCreateFunction={createClusterCustomIcon}
        >
          {markers.map((marker) => (
            <Dialog key={marker.id}>
              <Marker
                alt={marker.alt}
                position={marker.position}
                icon={customIcon}
              >
                <Popup closeButton={false} closeOnEscapeKey offset={[0, 5]}>
                  <div className="flex flex-col justify-between items-center gap-2">
                    <h4 className="font-bold text-md m-0 text-black">
                      {marker.popup}
                    </h4>
                    <DialogTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="cursor-pointer hover:bg-muted text-foreground"
                      >
                        Szczegóły
                      </Button>
                    </DialogTrigger>
                  </div>
                </Popup>
              </Marker>
              <DialogContent className="border-none flex flex-col justify-between items-start max-w-3xl max-h-full overflow-y-auto custom-backdrop">
                <Image
                  src={marker.imageSrc}
                  alt={marker.imageAlt}
                  blurDataURL={marker.imageBlurDataURL}
                  width={marker.imageWidth}
                  height={marker.imageHeight}
                  sizes="(min-width: 768px) 720px, 100vw"
                  priority
                  style={{ objectFit: "cover" }}
                  className="rounded-sm aspect-[3/2] w-full"
                />
                <DialogTitle className="my-0 text-3xl kalam text-white">
                  {marker.festName ? marker.festName : marker.alt}
                </DialogTitle>

                <div className="flex flex-col items-start justify-center">
                  {marker.date && marker.endDate ? (
                    <div className="flex flex-row items-center gap-2">
                      <h4 className="my-2 text-white">Data: </h4>
                      <p className="my-2 text-muted-foreground2 dark:text-muted-foreground">
                        {formatDateToLocal(marker.date.toString())} -{" "}
                        {formatDateToLocal(marker.endDate.toString())}
                      </p>
                    </div>
                  ) : marker.date && !marker.endDate ? (
                    <div className="flex flex-row items-center gap-2">
                      <h4 className="my-2 text-white">Data: </h4>
                      <p className="my-2 text-muted-foreground2 dark:text-muted-foreground">
                        {formatDateToLocal(marker.date.toString())}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-row items-center gap-2">
                      <p className="my-2 text-muted-foreground2 dark:text-muted-foreground">
                        Brak daty
                      </p>
                    </div>
                  )}
                  <div className="flex flex-row items-center gap-2">
                    <h4 className="my-2 text-white">Miejscowość: </h4>
                    <p className="my-2 text-muted-foreground2 dark:text-muted-foreground">
                      {marker.city}
                    </p>
                  </div>
                  <div className="flex flex-row items-center gap-2">
                    <h4 className="my-2 text-white">Miejsce: </h4>
                    <p className="my-2 text-muted-foreground2 dark:text-muted-foreground">
                      {marker.location}
                    </p>
                  </div>

                  {!isValidUrl(marker.tickets as string) && (
                    <p
                      className={cn(
                        "text-white",
                        marker.tickets === null ? "hidden" : "block",
                      )}
                    >
                      {marker.tickets}
                    </p>
                  )}
                </div>
                <div className="flex flex-row items-center gap-4">
                  <Button
                    variant={"outline"}
                    className="hover:bg-muted text-black dark:text-white"
                  >
                    <Link
                      target="_blank"
                      className="font-bold"
                      href={
                        marker.articleSlug === undefined
                          ? `/tagi/${marker.slug}`
                          : `/festiwale/${marker.articleSlug}`
                      }
                    >
                      Czytaj więcej
                    </Link>
                  </Button>
                  {marker.date && isValidUrl(marker.tickets as string) && (
                    <Button
                      variant={"outline"}
                      className="hover:bg-muted text-black dark:text-white"
                    >
                      <Link
                        target="_blank"
                        className="font-bold"
                        href={`${marker.tickets}`}
                        rel="noopener noreferrer"
                      >
                        Bilety
                      </Link>
                    </Button>
                  )}
                  <Button
                    variant={"outline"}
                    className="hover:bg-muted text-black dark:text-white"
                  >
                    <Link
                      href={`https://www.google.com/maps?q=${marker.position[0]},${marker.position[1]}`}
                      className="font-bold"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Nawiguj
                    </Link>
                  </Button>
                </div>
                <DialogDescription className="text-white text-start">
                  {marker.description}
                </DialogDescription>
              </DialogContent>
            </Dialog>
          ))}
        </MarkerClusterGroup>
        <Drawer direction="left">
          <DrawerTrigger asChild>
            <Button
              variant={"outline"}
              className="cursor-pointer z-800 absolute left-[50%] translate-x-[-50%] top-10  w-[200px] hover:bg-muted text-black dark:text-white"
            >
              Filtruj
            </Button>
          </DrawerTrigger>
          <DrawerContent className="mx-auto z-900 border-none flex flex-col justify-center items-start w-[300px]">
            <DrawerHeader className="mt-0">
              <DrawerTitle className=" py-0 my-0 ">Filtry</DrawerTitle>
            </DrawerHeader>
            <DrawerDescription className="m-4">
              Wybierz jeden z poniszych filtrów
            </DrawerDescription>
            <div className="flex flex-col gap-4 m-4 w-[300px]">
              <Popover open={regionPopOpen} onOpenChange={setRegionPopOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    role="combobox"
                    aria-expanded={regionPopOpen}
                    className="w-full justify-between hover:bg-muted"
                  >
                    {region || "Województwo"}
                    <ChevronsUpDown className="opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0 pointer-events-auto">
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
                                    region === val
                                      ? "opacity-100"
                                      : "opacity-0",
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
                    className="w-full justify-between hover:bg-muted"
                  >
                    {city || "Miejscowość"}
                    <ChevronsUpDown className="opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0 pointer-events-auto">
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
                    className="w-full justify-between hover:bg-muted"
                  >
                    {location || "Miejsce"}
                    <ChevronsUpDown className="opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0 pointer-events-auto">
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
              <Popover open={festPopOpen} onOpenChange={setFestPopOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    role="combobox"
                    aria-expanded={festPopOpen}
                    className="w-full justify-between hover:bg-muted"
                  >
                    {fest || "Festiwal"}
                    <ChevronsUpDown className="opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0 pointer-events-auto">
                  <Command>
                    <CommandInput
                      placeholder="Wybierz festiwal..."
                      className="h-9 "
                    />
                    <CommandList className="h-50 ">
                      <CommandEmpty>Brak festiwalu</CommandEmpty>
                      <CommandGroup>
                        <CommandItem
                          value={"Wszystko"}
                          onSelect={() => {
                            handleFestChange("");
                          }}
                        >
                          {"Wszystko"}
                        </CommandItem>
                        {[...names].sort().map((val) => (
                          <CommandItem
                            key={val}
                            value={val}
                            onSelect={(currentValue) => {
                              handleFestChange(currentValue);
                            }}
                          >
                            {val}
                            <Check
                              className={cn(
                                "ml-auto",
                                fest === val ? "opacity-100" : "opacity-0",
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <Popover open={genrePopOpen} onOpenChange={setGenrePopOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    role="combobox"
                    aria-expanded={genrePopOpen}
                    className="w-full justify-between hover:bg-muted"
                  >
                    {genre || "Gatunek"}
                    <ChevronsUpDown className="opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0 pointer-events-auto">
                  <Command>
                    <CommandInput
                      placeholder="Wybierz gatunek..."
                      className="h-9"
                    />
                    <CommandList className="h-50">
                      <CommandEmpty>Brak gatunku</CommandEmpty>
                      <CommandGroup>
                        <CommandItem
                          value={"Wszystko"}
                          onSelect={() => {
                            handleGenreChange("");
                          }}
                        >
                          {"Wszystko"}
                        </CommandItem>
                        {[...genres].sort().map((val) => (
                          <CommandItem
                            key={val}
                            value={val}
                            onSelect={(currentValue) => {
                              handleGenreChange(currentValue);
                            }}
                          >
                            {val}
                            <Check
                              className={cn(
                                "ml-auto",
                                genre === val ? "opacity-100" : "opacity-0",
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <Button
                variant={"default"}
                className="dark:text-white"
                onClick={() => {
                  handleReset();
                }}
              >
                Resetuj filtry
              </Button>
            </div>
          </DrawerContent>
        </Drawer>
      </MapContainer>

      <div className="absolute bottom-8 right-0 sm:bottom-0 sm:left-0 z-500 text-neutral-700 bg-neutral-100 font-normal px-[5px] text-[12px] w-fit">
        <a
          className="text-blue-500"
          target="_blank"
          href="https://icons8.com/icon/hWDCzzX8jyhy/stage"
        >
          Stage
        </a>{" "}
        icon by{" "}
        <a className="text-blue-500" target="_blank" href="https://icons8.com">
          Icons8
        </a>
      </div>
    </section>
  );
}
