"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";

import { SearchBar } from "@/components/SearchBar";
import { properties } from "@/data/properties";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardLayoutClasses = [
  "md:[grid-area:1/1/3/3]",
  "md:[grid-area:1/3/2/6]",
  "md:[grid-area:2/3/4/5]",
  "md:[grid-area:2/5/4/6]",
  "md:[grid-area:3/1/5/3]",
  "md:[grid-area:4/3/5/5]",
  "md:[grid-area:4/5/6/6]",
  "md:[grid-area:5/1/6/3]",
  "md:[grid-area:5/3/6/4]",
  "md:[grid-area:5/4/6/5]",
];

export function StaycationShowcase() {
  const [selectedId, setSelectedId] = useState(properties[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProperties = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return properties;
    }

    return properties.filter((property) => {
      const searchableText = [
        property.name,
        property.location,
        property.description,
        ...property.popularAmenities,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [searchQuery]);

  const selectedProperty = filteredProperties.find((property) => property.id === selectedId) ?? filteredProperties[0];

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="mt-16 w-full"
    >
      <div className="mb-8 flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">Explore Properties</h2>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-600">
          Search by property name, location, or amenities to quickly find your preferred staycation.
        </p>
        <SearchBar
          placeholder="Search by name, location, or amenities"
          onSearch={setSearchQuery}
          className="max-w-xl"
        />
      </div>

      {!filteredProperties.length ? (
        <div className="grid min-h-56 place-items-center rounded-2xl bg-[var(--color-paper)]">
          <p className="text-base leading-relaxed text-zinc-600">
            No properties match your search. Try a different keyword.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3 md:h-[560px] md:grid-cols-5 md:grid-rows-5"
          >
            {filteredProperties.map((property, index) => {
              const isActive = property.id === selectedProperty?.id;

              return (
                <motion.button
                  key={property.id}
                  type="button"
                  onClick={() => setSelectedId(property.id)}
                  variants={fadeInUp}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`group relative overflow-hidden rounded-2xl border border-[var(--color-line)] text-left shadow-sm transition-all duration-200 ease-out hover:shadow-md focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] ${cardLayoutClasses[index] ?? "md:col-span-1 md:row-span-1"} ${isActive ? "ring-2 ring-[var(--color-brand)]" : ""}`}
                >
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 w-full p-3 text-[var(--color-paper)]">
                    <p className="font-semibold leading-tight">{property.name}</p>
                    <p className="text-xs opacity-90">From ${property.nightlyRate}/night</p>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          <div className="lg:sticky lg:top-8 lg:self-start">
            <AnimatePresence mode="wait">
              {selectedProperty ? (
                <motion.aside
                  key={selectedProperty.id}
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 36 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="rounded-3xl bg-[var(--color-paper)] p-6 shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-brand)]">
                    Property Details
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">
                    {selectedProperty.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-zinc-600">{selectedProperty.location}</p>
                  <p className="mt-4 text-base leading-relaxed text-zinc-600">{selectedProperty.description}</p>

                  <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-[var(--color-soft)] p-3">
                      <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">Rate starts</p>
                      <p className="mt-1 font-semibold text-[var(--color-ink)]">${selectedProperty.nightlyRate}/night</p>
                    </div>
                    <div className="rounded-xl bg-[var(--color-soft)] p-3">
                      <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">Hourly</p>
                      <p className="mt-1 font-semibold text-[var(--color-ink)]">${selectedProperty.hourlyRate}/hour</p>
                    </div>
                    <div className="rounded-xl bg-[var(--color-soft)] p-3">
                      <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">Min stay</p>
                      <p className="mt-1 font-semibold text-[var(--color-ink)]">{selectedProperty.minStayDays} days</p>
                    </div>
                    <div className="rounded-xl bg-[var(--color-soft)] p-3">
                      <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">Rating</p>
                      <p className="mt-1 font-semibold text-[var(--color-ink)]">
                        {selectedProperty.rating.toFixed(1)} stars ({selectedProperty.reviews})
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
                      Popular Amenities
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProperty.popularAmenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-xs font-medium text-[var(--color-ink)]"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.aside>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      )}
    </motion.section>
  );
}
