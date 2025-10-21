import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav.jsx";

/* Pages */
import StreamList from "./pages/StreamList.jsx";
import Movies from "./pages/Movies.jsx";
import Cart from "./pages/Cart.jsx";
import About from "./pages/About.jsx";
import Auth from "./pages/Auth.jsx";
import Account from "./pages/Account.jsx";
import Checkout from "./pages/Checkout.jsx";
import Payment from "./pages/Payment.jsx";

/* Footer */
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Routes>
        <Route path="/" element={<StreamList />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/account" element={<Account />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="*" element={<StreamList />} />
      </Routes>
      <Footer />
    </div>
  );
}
