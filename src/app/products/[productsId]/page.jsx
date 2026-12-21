import { Suspense } from "react";
import ProductsDetails from "./ProductsDetails";

const ProductsById = ({ params }) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
          <p className="ml-3 text-base-content/70">Product is loading...</p>
        </div>
      }
    >
      <ProductsDetails params={params} />
    </Suspense>
  );
};

export default ProductsById;
