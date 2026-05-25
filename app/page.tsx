"use client";

import Image from "next/image";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

/* SEO */
export const metadata = {
  title:
    "FitClub | Premium Men's Fashion",
  description:
    "Premium men's fashion including Korean trousers, pleated pants, shirts and accessories.",
  keywords: [
    "mens fashion india",
    "korean trousers men",
    "pleated trousers",
    "baggy pants",
    "fitclub",
  ],
};

export default function Home() {
  const [menuOpen,
    setMenuOpen] =
    useState(false);

  const [search,
    setSearch] =
    useState("");

  const [products,
    setProducts] =
    useState<any[]>([]);

  const [hero,
    setHero] =
    useState({
      title:
        "PREMIUM FASHION",
      subtitle:
        "Premium fashion for men.",
      image: "",
    });

  const [categories,
    setCategories] =
    useState<any>({});

  const [selectedCategory,
    setSelectedCategory] =
    useState("All");

  const [openSections,
    setOpenSections] =
    useState<any>({});

  /* Load MongoDB Data */
  useEffect(() => {

    async function getData() {

      try {

        const response =
          await fetch(
            "/api/get"
          );

        const data =
          await response.json();

        setProducts(
          data.products ||
            []
        );

        if (
          data.hero
        ) {
          setHero(
            data.hero
          );
        }

        if (
          data.categories
        ) {
          setCategories(
            data.categories
          );

          const sectionState:
            any = {};

          Object.keys(
            data.categories
          ).forEach(
            (cat) => {
              sectionState[
                cat
              ] = false;
            }
          );

          setOpenSections(
            sectionState
          );
        }

      } catch (error) {
        console.log(
          error
        );
      }

    }

    getData();

  }, []);

  const latestProduct =
    products[
      products.length -
        1
    ];

  const filteredProducts =
    products.filter(
      (
        product
      ) => {

        const categoryMatch =
          selectedCategory ===
          "All"
            ? true
            : product.subCategory ===
              selectedCategory;

        const searchMatch =
          product.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        return (
          categoryMatch &&
          searchMatch
        );
      }
    );

  function toggleSection(
    name: string
  ) {
    setOpenSections({
      ...openSections,
      [name]:
        !openSections[
          name
        ],
    });
  }

  return (
    <main className="bg-black text-white min-h-screen">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black border-b border-zinc-800">

        <div className="relative h-[90px]">

          {/* Menu */}
          <button
            onClick={() =>
              setMenuOpen(
                true
              )
            }
            className="absolute left-8 top-1/2 -translate-y-1/2"
          >
            <Menu
              size={36}
            />
          </button>

          {/* Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3">

            <Image
              src="/logo.jpeg"
              alt="FitClub"
              width={55}
              height={55}
              className="rounded-full"
            />

            <h1 className="text-4xl font-bold tracking-widest">
              FITCLUB
            </h1>

          </div>

          {/* Search */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2">

            <div className="relative">

              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                type="text"
                placeholder="Search..."
                value={
                  search
                }
                onChange={(
                  e
                ) =>
                  setSearch(
                    e.target
                      .value
                  )
                }
                className="bg-zinc-900 border border-zinc-700 rounded-full px-5 pr-12 py-3 w-[220px] outline-none"
              />

            </div>

          </div>

        </div>

      </nav>
            {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[340px] bg-black z-[100] transition-transform duration-300 border-r border-zinc-800 overflow-y-auto ${
          menuOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* Sidebar Header */}
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center">

          <h2 className="text-xl font-bold">
            MENU
          </h2>

          <button
            onClick={() =>
              setMenuOpen(
                false
              )
            }
          >
            <X
              size={30}
            />
          </button>

        </div>

        {/* Categories */}
        {Object.entries(
          categories
        ).map(
          ([
            category,
            subCategories,
          ]) => (
            <div
              key={category}
              className="border-b border-zinc-800"
            >

              <button
                onClick={() =>
                  toggleSection(
                    category
                  )
                }
                className="w-full flex justify-between items-center px-8 py-5 hover:bg-zinc-900 transition"
              >

                <span className="text-lg">
                  {category}
                </span>

                {Array.isArray(
                  subCategories
                ) &&
                  subCategories.length >
                    0 &&
                  (openSections[
                    category
                  ] ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  ))}

              </button>

              {openSections[
                category
              ] &&
                Array.isArray(
                  subCategories
                ) && (

                  <div>

                    {subCategories.map(
                      (
                        item: any
                      ) => (
                        <button
                          key={
                            item
                          }
                          onClick={() => {
                            setSelectedCategory(
                              item
                            );

                            setMenuOpen(
                              false
                            );
                          }}
                          className="w-full text-left px-10 py-4 text-zinc-400 hover:bg-zinc-900 transition"
                        >
                          {item}
                        </button>
                      )
                    )}

                  </div>
                )}

            </div>
          )
        )}

      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="bg-zinc-900 rounded-[40px] overflow-hidden grid md:grid-cols-2 border border-zinc-800">

          <div className="p-10 flex flex-col justify-center">

            <p className="text-zinc-400 mb-3 text-lg">
              Premium Fashion
            </p>

            <h1 className="text-5xl md:text-7xl font-bold mb-5">
              {
                hero.title
              }
            </h1>

            <p className="text-zinc-500 text-xl">
              {
                hero.subtitle
              }
            </p>

          </div>

          <img
            src={
              hero.image ||
              "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
            }
            className="w-full h-[500px] object-cover"
          />

        </div>

      </section>
            {/* Recently Added */}
      {latestProduct && (
        <section className="max-w-7xl mx-auto px-6 pb-20">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-4xl font-bold">
              Recently Added
            </h2>

            <p className="text-zinc-500">
              Latest Product
            </p>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] overflow-hidden grid md:grid-cols-2">

            <img
              src={
                latestProduct.image
              }
              alt={
                latestProduct.name
              }
              className="w-full h-[500px] object-cover"
            />

            <div className="p-10 flex flex-col justify-center">

              <p className="text-zinc-500 mb-3">
                {
                  latestProduct.category
                }
              </p>

              <h2 className="text-5xl font-bold mb-5">
                {
                  latestProduct.name
                }
              </h2>

              <p className="text-2xl text-zinc-400 mb-8">
                ₹
                {
                  latestProduct.price
                }
              </p>

              <a
                href={
                  latestProduct.affiliateLink
                }
                target="_blank"
              >
                <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                  View Product
                </button>
              </a>

            </div>

          </div>

        </section>
      )}

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-4xl font-bold">
            New Arrivals
          </h2>

          <p className="text-zinc-500">
            {
              selectedCategory
            }
          </p>

        </div>

        {filteredProducts.length === 0 ? (

          <div className="text-center py-20">

            <p className="text-zinc-500 text-xl">
              No products found
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {filteredProducts.map(
              (
                product
              ) => (

                <div
                  key={
                    product.id
                  }
                  className="group"
                >

                  <div className="overflow-hidden rounded-[30px] bg-zinc-900 border border-zinc-800">

                    <img
                      src={
                        product.image
                      }
                      alt={
                        product.name
                      }
                      className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-500"
                    />

                  </div>

                  <div className="mt-5">

                    <p className="text-zinc-500 text-sm mb-2">
                      {
                        product.category
                      }
                    </p>

                    <h3 className="text-xl font-semibold">
                      {
                        product.name
                      }
                    </h3>

                    <p className="text-zinc-400 mt-2 mb-5">
                      ₹
                      {
                        product.price
                      }
                    </p>

                    <a
                      href={
                        product.affiliateLink
                      }
                      target="_blank"
                    >
                      <button className="w-full bg-white text-black py-3 rounded-full font-semibold hover:scale-105 transition">
                        View Product
                      </button>
                    </a>

                  </div>

                </div>
              )
            )}

          </div>

        )}

      </section>
            {/* Instagram */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-10">

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">

            <div>

              <h2 className="text-4xl font-bold">
                Follow FitClub
              </h2>

              <p className="text-zinc-500 mt-2">
                Latest fashion updates
              </p>

            </div>

            <a
              href="https://www.instagram.com/offi_fitclub?igsh=MTg1MXkwdXFtZGF3ag=="
              target="_blank"
            >
              <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                Follow Instagram
              </button>
            </a>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {[1, 2, 3].map(
              (item) => (
                <div
                  key={item}
                  className="bg-zinc-800 rounded-[30px] h-[320px] flex items-center justify-center text-zinc-500"
                >
                  Instagram Post
                </div>
              )
            )}

          </div>

        </div>

      </section>

    </main>
  );
}