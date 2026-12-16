"use client";
import React, { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import RelatedArticles from "@/components/ui/custom/related-articles";
import { formatDateToLocal } from "@/lib/utils";
import Link from "next/link";
import { Article } from "@/lib/interfaces";
import SmallGalleryDialog from "../ui/custom/small-gallery-dialog";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Home } from "lucide-react";

import Image from "strapi-next-image";
import Section from "../ui/custom/section";

type Props = {
  article: Article;
  categorySlug: string;
};

export default function SlugPageComponent({ article, categorySlug }: Props) {
  useEffect(() => {
    const figures = document.querySelectorAll(".image");
    figures?.forEach((figure) => {
      const image = figure.querySelector("img");
      const imageSrc = image?.getAttribute("src");
      const newImageSrc = `${process.env.NEXT_PUBLIC_STRAPI}${imageSrc}`;
      image?.setAttribute("src", newImageSrc);
    });
  }, []);
  return (
    <main className="bg-foreground/3 dark:bg-foreground/8">
      <Section ariaLabel={`Artykuł ${article.title}`}>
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
                <BreadcrumbLink asChild>
                  <Link href={`/${categorySlug}`}>
                    {categorySlug.toUpperCase()}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{article.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <div className="inline-table">
          {article.categories?.map((category) => (
            <Link key={category.documentId} href={`/${category.slug}`}>
              <Badge
                className="custom-backdrop mr-2 p-2 rounded-sm uppercase"
                variant="default"
              >
                {category.name}
              </Badge>
            </Link>
          ))}
          {article.isFestival && article.festival?.slug && (
            <Link href={`/festiwalowa-mapa?festival=${article.festival?.name}`}>
              <Badge
                className="my-6 sm:my-0 custom-backdrop mr-2 p-2 rounded-sm uppercase"
                variant="default"
              >
                Pokaż na mapie
              </Badge>
            </Link>
          )}
          {article.authors?.map((author) => (
            <Badge
              key={author.documentId}
              className=" mr-2 p-2 uppercase border-none"
              variant="outline"
            >
              {author.name}
            </Badge>
          ))}
          <Badge variant="outline" className=" mr-2 p-2 border-none ">
            {formatDateToLocal(article.createdAt!.toLocaleString())}
          </Badge>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[50%_45%] xl:justify-between">
          <article aria-label="left-column">
            <h1 className="my-6" aria-label="article-title">
              {article.title}
            </h1>

            <div className="relative " aria-label="image-wrapper">
              <Image
                src={article.cover}
                alt={article.cover.alternativeText}
                sizes="(min-width: 1280px) 750px, (min-width: 1024px) 950px, (min-width: 768px) 688px, (min-width: 640px) 560px, calc(94.17vw - 62px)"
                priority
                style={{ objectFit: "cover" }}
                className="rounded-sm aspect-[3/2] w-full"
              />
              <div className="absolute bottom-0 left-0 translate-0 bg-[rgba(0,0,0,0.8)] rounded-sm rounded-tl-none rounded-br-none">
                <p
                  aria-label="article-image-caption"
                  className="font-bold text-[#fff]! my-0 px-4 text-xs"
                >
                  {article.cover.caption}
                </p>
              </div>
            </div>
            <p className="text-foreground/70 font-bold">{article.excerpt}</p>
            <div
              dangerouslySetInnerHTML={{
                __html: article.content,
              }}
              aria-label="article-content"
              className="embeded-iframe my-6"
            />
            {article.gallery && (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ">
                  <SmallGalleryDialog images={article.gallery.images} />
                </div>
              </>
            )}

            <p className="m-0 font-bold text-[contrast-color(var(--color-background))]">
              Tagi:
            </p>
            <div className="inline-table mt-4">
              {article.tags?.map((tag) => (
                <Link key={tag.documentId} href={`/tags/${tag.slug}`}>
                  <Badge
                    className="uppercase ml-0 mr-6 p-0
                    border-none scale-100 hover:underline hover:scale-105 transition-all duration-300 text-foreground/70 "
                    variant="outline"
                  >
                    {tag.name}
                  </Badge>
                </Link>
              ))}
            </div>
          </article>
          <aside className="p-0" aria-label="right-column">
            {article.relatedArticles && (
              <RelatedArticles articles={article.relatedArticles.articles} />
            )}
          </aside>
        </div>
      </Section>
    </main>
  );
}
