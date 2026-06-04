import "@/styles/globals.css";
import Link from "next/link";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  const navItems = [
    {
      href: "/",
      label: "Overview",
    },
    {
      href: "/products",
      label: "Products",
    },
    {
      href: "/collections",
      label: "Collections",
    },
    {
      href: "/tags",
      label: "Tags",
    },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <span className="brand-mark">
            GOD
          </span>

          <span>
            Lord of the Merch
          </span>
        </Link>

        <nav className="side-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${router.pathname ===
                item.href
                ? "active"
                : ""
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="app-main">
        <Component {...pageProps} />
      </main>
    </div>
  );
}
