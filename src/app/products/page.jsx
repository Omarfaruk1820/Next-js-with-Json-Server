import Link from "next/link";
const Products = async () => {
  const res = await fetch("http://localhost:5000/products", {
    cache: "force-cache",
  });
  if (!res.ok) {
    throw new Error("Failed to fatch api data");
  }
  const products = await res.json();
  console.log("here show the product data");
  return (
    <div>
      <h1 className="text-3xl">Here show the product details{products.length}</h1>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
        {products.map((item) => (
          <div key={item.id}>
            <div className="card bg-base-100 w-96 shadow-sm">
              <figure>
                <img
                  src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                  alt="Shoes"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{item.name}</h2>
                <p>{item.category}</p>
                <p>{item.description}</p>
                <div className="card-actions justify-end">
                  <Link
                    href={`/products/${item.id}`}
                    className=" btn btn-secondary"
                  >
                    Show Products Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
