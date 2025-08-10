import { Container, Logo, LogoutBtn } from '../index';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
 
  const navigate = useNavigate();
  const { status, loading } = useSelector((state) => state.auth);

const navItem = [
  { name: "Home", slug: "/", active: true },
  { name: "Login", slug: "/login", active: !status && !loading },
  { name: "Signup", slug: "/signup", active: !status && !loading },
  { name: "All Posts", slug: "/all-posts", active: status },
  { name: "Add Posts", slug: "/add-post", active: status },
];
const authStatus = status && !loading;

  return (
    <header className="bg-white shadow-md py-4">
      <Container>
        <nav className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <Logo />
          </Link>

          {/* Navigation Items */}
          <ul className="flex items-center gap-6">
            {navItem.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}

            {/* Logout Button */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
