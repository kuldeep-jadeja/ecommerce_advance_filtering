import Link from "next/link";
import useProducts from "../hooks/useProducts";
import useCollections from "../hooks/useCollections";
import useTags from "../hooks/useTags";

export default function HomePage() {
  const { products } =
    useProducts();

  const { collections } =
    useCollections();

  const { tags } =
    useTags();

  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">
          Local catalog operations
        </p>

        <h1>
          E-Commerce Admin Dashboard
        </h1>

        <p>
          Manage products, group them into collections, attach tags, and filter the catalog with localStorage-backed data.
        </p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>
            {
              products.length
            }
          </h2>

          <p>
            Products
          </p>
        </div>

        <div className="stat-card">
          <h2>
            {
              collections.length
            }
          </h2>

          <p>
            Collections
          </p>
        </div>

        <div className="stat-card">
          <h2>
            {
              tags.length
            }
          </h2>

          <p>Tags</p>
        </div>
      </div>

      <div className="nav-grid">
        <Link
          href="/products"
          className="nav-card"
        >
          <span>Products</span>
          <small>Create, edit, and filter catalog items.</small>
        </Link>

        <Link
          href="/collections"
          className="nav-card"
        >
          <span>Collections</span>
          <small>Build merchandising groups.</small>
        </Link>

        <Link
          href="/tags"
          className="nav-card"
        >
          <span>Tags</span>
          <small>Maintain product metadata.</small>
        </Link>
      </div>
    </div>
  );
}
