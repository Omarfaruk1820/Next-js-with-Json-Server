import { notFound } from "next/navigation";

const ProductsDetails = async ({ params }) => {
  const { productsId } = await params;

  // Fetch single product from JSON Server
  const res = await fetch(`http://localhost:5000/products/${productsId}`, {
    cache: "no-store",
  });

  // Handle API errors
  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Failed to fetch product details");
  }

  const product = await res.json();

  if (!product || !product.id) {
    notFound();
  }

  // Product information
  const {
    name,
    category,
    brand,
    price,
    discount,
    stock,
    rating,
    description,
    isAvailable,
    image,
    imageUrl,
    thumbnail,
  } = product;

  // Support multiple possible image property names
  const productImage = image || imageUrl || thumbnail;

  // Calculate discounted price when price and discount exist
  const numericPrice = Number(price);
  const numericDiscount = Number(discount);

  const hasPrice = Number.isFinite(numericPrice);
  const hasDiscount =
    Number.isFinite(numericDiscount) &&
    numericDiscount > 0 &&
    numericDiscount <= 100;

  const discountedPrice =
    hasPrice && hasDiscount
      ? numericPrice - (numericPrice * numericDiscount) / 100
      : numericPrice;

  const formatPrice = (value) =>
    new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <section className="min-h-screen bg-base-200 py-10 md:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="breadcrumbs mb-8 text-sm">
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/products">Products</a>
            </li>
            <li className="font-semibold text-base-content">Product Details</li>
          </ul>
        </div>

        {/* Product Details Card */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-base-300 bg-base-100 p-5 shadow-xl md:grid-cols-2 md:gap-10 md:p-8 lg:p-12">
          {/* Product Image */}
          <div className="flex min-h-[280px] items-center justify-center overflow-hidden rounded-xl bg-base-200 p-4 sm:min-h-[380px]">
            {productImage ? (
              <img
                src={productImage}
                alt={name || "Product image"}
                className="h-full max-h-[450px] w-full object-contain transition-transform duration-500 hover:scale-105"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-base-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-base-content/50"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 7.5A1.5 1.5 0 014.5 6h15A1.5 1.5 0 0121 7.5v9a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 16.5v-9z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M8 10h.01M21 15l-5-5-9 9"
                    />
                  </svg>
                </div>
                <p className="text-sm text-base-content/60">
                  Product image not available
                </p>
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            {/* Category and Discount */}
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {category && (
                <span className="badge badge-primary badge-outline px-3 py-3">
                  {category}
                </span>
              )}

              {hasDiscount && (
                <span className="badge badge-error px-3 py-3 text-white">
                  {numericDiscount}% OFF
                </span>
              )}
            </div>

            {/* Product Name */}
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
              {name || "Unnamed Product"}
            </h1>

            {/* Brand */}
            {brand && (
              <p className="mb-4 text-sm text-base-content/60">
                Brand:{" "}
                <span className="font-semibold text-base-content">{brand}</span>
              </p>
            )}

            {/* Rating */}
            {rating !== undefined && rating !== null && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 text-warning">
                  <span className="text-lg">★</span>
                  <span className="font-semibold">{rating}</span>
                </div>

                <span className="text-sm text-base-content/50">
                  Product Rating
                </span>
              </div>
            )}

            <div className="divider my-2" />

            {/* Price */}
            <div className="mb-6">
              <p className="mb-2 text-sm font-medium text-base-content/60">
                Price
              </p>

              {hasPrice ? (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-3xl font-bold text-primary sm:text-4xl">
                    {formatPrice(discountedPrice)}
                  </span>

                  {hasDiscount && (
                    <span className="text-lg text-base-content/40 line-through">
                      {formatPrice(numericPrice)}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-2xl font-bold">Price not available</span>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="mb-2 text-lg font-semibold">
                Product Description
              </h2>

              <p className="text-sm leading-7 text-base-content/70 sm:text-base">
                {description || "No description available for this product."}
              </p>
            </div>

            {/* Product Information */}
            <div className="mb-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-base-200 p-4">
                <p className="mb-1 text-xs text-base-content/50">
                  Available Stock
                </p>
                <p className="text-lg font-bold">{stock ?? "N/A"}</p>
              </div>

              <div className="rounded-xl bg-base-200 p-4">
                <p className="mb-1 text-xs text-base-content/50">
                  Availability
                </p>

                <p
                  className={`text-sm font-bold ${
                    isAvailable ? "text-success" : "text-error"
                  }`}
                >
                  {isAvailable ? "In Stock" : "Unavailable"}
                </p>
              </div>
            </div>

            {/* Availability Status */}
            <div className="mb-6">
              {isAvailable ? (
                <div className="flex items-center gap-2 text-sm text-success">
                  <span className="h-2.5 w-2.5 rounded-full bg-success" />
                  This product is available for purchase.
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm text-error">
                  <span className="h-2.5 w-2.5 rounded-full bg-error" />
                  This product is currently unavailable.
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={!isAvailable || stock <= 0}
                className="btn btn-primary flex-1"
              >
                Add to Cart
              </button>

              <button type="button" className="btn btn-outline flex-1">
                Back to Products
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Information */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-base-300 bg-base-100 p-5 text-center">
            <h3 className="mb-2 font-semibold">Quality Products</h3>
            <p className="text-sm text-base-content/60">
              Explore our product collection.
            </p>
          </div>

          <div className="rounded-xl border border-base-300 bg-base-100 p-5 text-center">
            <h3 className="mb-2 font-semibold">Secure Shopping</h3>
            <p className="text-sm text-base-content/60">
              Enjoy a smooth shopping experience.
            </p>
          </div>

          <div className="rounded-xl border border-base-300 bg-base-100 p-5 text-center">
            <h3 className="mb-2 font-semibold">Customer Support</h3>
            <p className="text-sm text-base-content/60">
              We are here to help you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsDetails;
