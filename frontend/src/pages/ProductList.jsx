import { useEffect, useState } from "react";
import { deleteProduct, fetchProducts } from "../services/api";
import "./ProductList.css";

const ProductList = ({ onLogout }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
    hasNext: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    loadProducts();
  }, [search, category, page]);

  useEffect(() => {
    setPage(1);
  }, [search, category]);

  const loadProducts = async () => {
    setIsLoading(true);

    try {
      const { data } = await fetchProducts({ page, limit: 6, search, category });
      const productData = Array.isArray(data?.data) ? data.data : [];

      setProducts(productData);
      setPagination({
        total: Number.isFinite(data?.pagination?.total)
          ? data.pagination.total
          : 0,
        page: Number.isFinite(data?.pagination?.page)
          ? data.pagination.page
          : page,
        pages: Number.isFinite(data?.pagination?.pages)
          ? data.pagination.pages
          : 1,
        hasNext: Boolean(data?.pagination?.hasNext),
      });
    } catch (error) {
      console.error("Failed to load products", error);
      setProducts([]);
      setPagination({
        total: 0,
        page,
        pages: 1,
        hasNext: false,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product._id !== id)
      );
      setStatusMessage("Product deleted successfully.");
    } catch (error) {
      console.error("Failed to delete product", error);
      setStatusMessage(
        error.response?.data?.message || "Failed to delete product"
      );
    }
  };

  const formatPrice = (price) => {
    const numericPrice = Number(price);

    if (Number.isNaN(numericPrice)) {
      return price;
    }

    return numericPrice.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    });
  };

  return (
    <section className="products-page">
      <header className="products-header">
        <h1>Products</h1>
        <p>Browse the current catalog at a glance.</p>
      </header>

      {onLogout && (
        <div className="auth-controls">
          <span className="pagination-page">Authenticated</span>
          <button
            type="button"
            className="pagination-button"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      )}

      <input
        className="products-search"
        type="text"
        placeholder="Search by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        className="products-search"
        type="text"
        placeholder="Filter by category..."
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      {statusMessage && <p className="products-state">{statusMessage}</p>}

      {isLoading && <p className="products-state">Loading products...</p>}

      {!isLoading && products.length === 0 && (
        <p className="products-state">No products found.</p>
      )}

      {!isLoading && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product._id}>
              <h2 className="product-name">{product.name}</h2>
              <p className="product-price">{formatPrice(product.price)}</p>
              <button
                type="button"
                className="product-delete"
                onClick={() => handleDelete(product._id)}
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      )}

      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-button"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>
        <span className="pagination-page">
          Page {pagination.page} of {pagination.pages}
        </span>
        <button
          type="button"
          className="pagination-button"
          onClick={() => setPage(page + 1)}
          disabled={!pagination.hasNext}
        >
          Next
        </button>
      </div>
    </section>
  );
};

export default ProductList;