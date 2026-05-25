"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Trash2,
  Pencil,
  Plus,
  Save,
  ImageIcon,
} from "lucide-react";

export default function AdminPage() {
  const [products, setProducts] =
    useState<any[]>([]);

  const [editingId,
    setEditingId] =
    useState<number | null>(
      null
    );

  const [hero, setHero] =
    useState({
      title:
        "PREMIUM FASHION",
      subtitle:
        "Premium fashion for men.",
      image: "",
    });

  const [categories,
    setCategories] =
    useState<any>({
      Shirts: [
        "All",
        "Checks",
        "Stripes",
        "Plain",
        "Printed",
      ],

      Jeans: ["All"],

      Trousers: [
        "All",
        "Cargo",
        "Formals",
        "Baggy",
        "Linen",
        "Pleated Trousers",
        "Gurkha Trousers",
        "Korean Trousers",
      ],

      Shorts: ["All"],

      "T-Shirts": [
        "All",
        "Polo",
        "Plain",
        "Printed T-Shirt",
        "Sweatshirts & Layers",
        "Activewear",
      ],

      "Hoodies & Sweatshirts":
        ["All"],

      Accessories: [
        "Belts",
        "Bags",
        "Wallets",
        "Shades",
        "Caps",
      ],
    });

  const [newCategory,
    setNewCategory] =
    useState("");

  const [selectedCategory,
    setSelectedCategory] =
    useState("");

  const [newSubCategory,
    setNewSubCategory] =
    useState("");

  const [product,
    setProduct] =
    useState({
      name: "",
      price: "",
      category: "",
      subCategory: "",
      affiliateLink: "",
      image: "",
    });

  /* Load MongoDB data */
  useEffect(() => {
    async function loadData() {
      try {
        const response =
          await fetch(
            "/api/get"
          );

        const data =
          await response.json();

        if (
          data.products
        ) {
          setProducts(
            data.products
          );
        }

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
        }
      } catch (error) {
        console.log(error);
      }
    }

    loadData();
  }, []);

  /* Save MongoDB */
  useEffect(() => {
    async function saveData() {
      try {
        await fetch(
          "/api/save",
          {
            method:
              "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify({
                products,
                hero,
                categories,
              }),
          }
        );
      } catch (error) {
        console.log(error);
      }
    }

    saveData();
  }, [
    products,
    hero,
    categories,
  ]);

  /* Upload Image */
  function handleImage(
    e: React.ChangeEvent<HTMLInputElement>,
    type: string
  ) {
    const file =
      e.target.files?.[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend =
      () => {
        if (
          type ===
          "hero"
        ) {
          setHero({
            ...hero,
            image:
              reader.result as string,
          });
        }

        if (
          type ===
          "product"
        ) {
          setProduct({
            ...product,
            image:
              reader.result as string,
          });
        }
      };

    reader.readAsDataURL(
      file
    );
  }
    /* Categories */

  function addCategory() {
    if (!newCategory)
      return;

    if (
      categories[
        newCategory
      ]
    ) {
      alert(
        "Category already exists"
      );
      return;
    }

    setCategories({
      ...categories,
      [newCategory]:
        ["All"],
    });

    setNewCategory("");
  }

  function deleteCategory(
    category: string
  ) {
    const updated = {
      ...categories,
    };

    delete updated[
      category
    ];

    setCategories(
      updated
    );
  }

  /* Sub Categories */

  function addSubCategory() {
    if (
      !selectedCategory ||
      !newSubCategory
    )
      return;

    const current =
      Array.isArray(
        categories[
          selectedCategory
        ]
      )
        ? categories[
            selectedCategory
          ]
        : [];

    if (
      current.includes(
        newSubCategory
      )
    ) {
      alert(
        "Sub category already exists"
      );
      return;
    }

    setCategories({
      ...categories,
      [selectedCategory]:
        [
          ...current,
          newSubCategory,
        ],
    });

    setNewSubCategory(
      ""
    );
  }

  function deleteSubCategory(
    category: string,
    sub: string
  ) {
    setCategories({
      ...categories,
      [category]:
        categories[
          category
        ].filter(
          (
            item: string
          ) =>
            item !==
            sub
        ),
    });
  }

  /* Products */

  function addProduct() {
    if (
      !product.name ||
      !product.price ||
      !product.category ||
      !product.subCategory ||
      !product.affiliateLink ||
      !product.image
    ) {
      alert(
        "Fill all fields"
      );
      return;
    }

    const duplicate =
      products.find(
        (item) =>
          item.name
            .toLowerCase()
            .trim() ===
            product.name
              .toLowerCase()
              .trim() &&
          item.id !==
            editingId
      );

    if (duplicate) {
      alert(
        "Product already exists"
      );
      return;
    }

    if (
      editingId
    ) {
      setProducts(
        products.map(
          (item) =>
            item.id ===
            editingId
              ? {
                  ...product,
                  id:
                    editingId,
                }
              : item
        )
      );

      setEditingId(
        null
      );
    } else {
      setProducts([
        ...products,
        {
          ...product,
          id: Date.now(),
        },
      ]);
    }

    setProduct({
      name: "",
      price: "",
      category: "",
      subCategory:
        "",
      affiliateLink:
        "",
      image: "",
    });
  }

  function editProduct(
    item: any
  ) {
    setEditingId(
      item.id
    );

    setProduct(item);

    window.scrollTo({
      top: 0,
      behavior:
        "smooth",
    });
  }

  function deleteProduct(
    id: number
  ) {
    setProducts(
      products.filter(
        (item) =>
          item.id !==
          id
      )
    );
  }

  return (
    <main className="bg-black text-white min-h-screen">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black border-b border-zinc-800">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

          <h1 className="text-3xl font-bold">
            FITCLUB ADMIN
          </h1>

          <Link href="/">
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold">
              Homepage
            </button>
          </Link>

        </div>

      </nav>
            {/* Hero Settings */}
      <section className="max-w-7xl mx-auto p-6">

        <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-8 mb-10">

          <div className="flex items-center gap-3 mb-8">

            <ImageIcon size={28} />

            <h2 className="text-3xl font-bold">
              Hero Section
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-5">

            <input
              value={
                hero.title
              }
              placeholder="Hero Title"
              className="bg-zinc-800 p-4 rounded-2xl outline-none"
              onChange={(e) =>
                setHero({
                  ...hero,
                  title:
                    e.target
                      .value,
                })
              }
            />

            <input
              value={
                hero.subtitle
              }
              placeholder="Hero Subtitle"
              className="bg-zinc-800 p-4 rounded-2xl outline-none"
              onChange={(e) =>
                setHero({
                  ...hero,
                  subtitle:
                    e.target
                      .value,
                })
              }
            />

            <input
              type="file"
              accept="image/*"
              className="bg-zinc-800 p-4 rounded-2xl md:col-span-2"
              onChange={(e) =>
                handleImage(
                  e,
                  "hero"
                )
              }
            />

          </div>

          {hero.image && (
            <img
              src={
                hero.image
              }
              className="mt-6 rounded-[30px] w-full h-[350px] object-cover"
            />
          )}

        </div>

      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 pb-10">

        <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-8">

          <h2 className="text-3xl font-bold mb-8">
            Categories
          </h2>

          <div className="grid md:grid-cols-2 gap-5 mb-8">

            <input
              value={
                newCategory
              }
              placeholder="New Category"
              className="bg-zinc-800 p-4 rounded-2xl outline-none"
              onChange={(e) =>
                setNewCategory(
                  e.target
                    .value
                )
              }
            />

            <button
              onClick={
                addCategory
              }
              className="bg-white text-black rounded-2xl font-semibold"
            >
              Add Category
            </button>

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            {Object.keys(
              categories
            ).map(
              (
                category
              ) => (
                <div
                  key={
                    category
                  }
                  className="bg-zinc-800 rounded-[30px] p-6"
                >

                  <div className="flex justify-between items-center mb-5">

                    <h3 className="text-xl font-bold">
                      {
                        category
                      }
                    </h3>

                    <button
                      onClick={() =>
                        deleteCategory(
                          category
                        )
                      }
                    >
                      <Trash2 className="text-red-500" />
                    </button>

                  </div>

                  <div className="space-y-3 mb-5">

                    {(Array.isArray(
                      categories[
                        category
                      ]
                    )
                      ? categories[
                          category
                        ]
                      : []
                    ).map(
                      (
                        sub: string
                      ) => (
                        <div
                          key={
                            sub
                          }
                          className="flex justify-between bg-zinc-900 p-3 rounded-xl"
                        >
                          {sub}

                          {sub !==
                            "All" && (
                            <button
                              onClick={() =>
                                deleteSubCategory(
                                  category,
                                  sub
                                )
                              }
                            >
                              <Trash2
                                size={
                                  18
                                }
                                className="text-red-500"
                              />
                            </button>
                          )}

                        </div>
                      )
                    )}

                  </div>

                  <div className="flex gap-3">

                    <input
                      placeholder="Sub Category"
                      className="flex-1 bg-zinc-900 p-3 rounded-xl outline-none"
                      onChange={(e) => {
                        setSelectedCategory(
                          category
                        );

                        setNewSubCategory(
                          e.target
                            .value
                        );
                      }}
                    />

                    <button
                      onClick={
                        addSubCategory
                      }
                      className="bg-white text-black px-5 rounded-xl"
                    >
                      <Plus />
                    </button>

                  </div>

                </div>
              )
            )}

          </div>

        </div>

      </section>
            {/* Add / Edit Product */}
      <section className="max-w-7xl mx-auto px-6 pb-10">

        <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-8">

          <div className="flex items-center gap-3 mb-8">

            <Save size={28} />

            <h2 className="text-3xl font-bold">
              {editingId
                ? "Edit Product"
                : "Add Product"}
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-5">

            <input
              value={
                product.name
              }
              placeholder="Product Name"
              className="bg-zinc-800 p-4 rounded-2xl outline-none"
              onChange={(e) =>
                setProduct({
                  ...product,
                  name:
                    e.target
                      .value,
                })
              }
            />

            <input
              value={
                product.price
              }
              type="number"
              placeholder="Price"
              className="bg-zinc-800 p-4 rounded-2xl outline-none"
              onChange={(e) =>
                setProduct({
                  ...product,
                  price:
                    e.target
                      .value,
                })
              }
            />

            <select
              value={
                product.category
              }
              className="bg-zinc-800 p-4 rounded-2xl"
              onChange={(e) =>
                setProduct({
                  ...product,
                  category:
                    e.target
                      .value,
                  subCategory:
                    "",
                })
              }
            >
              <option>
                Category
              </option>

              {Object.keys(
                categories
              ).map(
                (
                  category
                ) => (
                  <option
                    key={
                      category
                    }
                  >
                    {
                      category
                    }
                  </option>
                )
              )}
            </select>

            <select
              value={
                product.subCategory
              }
              className="bg-zinc-800 p-4 rounded-2xl"
              onChange={(e) =>
                setProduct({
                  ...product,
                  subCategory:
                    e.target
                      .value,
                })
              }
            >
              <option>
                Sub Category
              </option>

              {(Array.isArray(
                categories[
                  product
                    .category
                ]
              )
                ? categories[
                    product
                      .category
                  ]
                : []
              ).map(
                (
                  sub: string
                ) => (
                  <option
                    key={sub}
                  >
                    {sub}
                  </option>
                )
              )}
            </select>

            <input
              value={
                product.affiliateLink
              }
              placeholder="Affiliate Link"
              className="bg-zinc-800 p-4 rounded-2xl outline-none md:col-span-2"
              onChange={(e) =>
                setProduct({
                  ...product,
                  affiliateLink:
                    e.target
                      .value,
                })
              }
            />

            <input
              type="file"
              accept="image/*"
              className="bg-zinc-800 p-4 rounded-2xl md:col-span-2"
              onChange={(e) =>
                handleImage(
                  e,
                  "product"
                )
              }
            />

          </div>

          {product.image && (
            <img
              src={
                product.image
              }
              className="mt-6 w-full h-[350px] rounded-[30px] object-cover"
            />
          )}

          <button
            onClick={
              addProduct
            }
            className="mt-8 bg-white text-black px-10 py-4 rounded-full font-semibold flex items-center gap-2"
          >
            <Plus size={20} />

            {editingId
              ? "Update Product"
              : "Add Product"}
          </button>

        </div>

      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-4xl font-bold mb-8">
          Products
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map(
            (item) => (
              <div
                key={
                  item.id
                }
                className="bg-zinc-900 border border-zinc-800 rounded-[30px] overflow-hidden"
              >

                <img
                  src={
                    item.image
                  }
                  className="w-full h-[320px] object-cover"
                />

                <div className="p-5">

                  <p className="text-zinc-500 text-sm mb-2">
                    {
                      item.category
                    }
                  </p>

                  <h3 className="font-semibold text-lg">
                    {
                      item.name
                    }
                  </h3>

                  <p className="text-zinc-400 mt-2">
                    ₹
                    {
                      item.price
                    }
                  </p>

                  <div className="flex gap-3 mt-5">

                    <button
                      onClick={() =>
                        editProduct(
                          item
                        )
                      }
                      className="flex-1 bg-blue-500 py-3 rounded-full flex justify-center"
                    >
                      <Pencil
                        size={18}
                      />
                    </button>

                    <button
                      onClick={() =>
                        deleteProduct(
                          item.id
                        )
                      }
                      className="flex-1 bg-red-500 py-3 rounded-full flex justify-center"
                    >
                      <Trash2
                        size={18}
                      />
                    </button>

                  </div>

                </div>

              </div>
            )
          )}

        </div>

      </section>

    </main>
  );
}