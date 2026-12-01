import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import App from './App.jsx'
import About from './routes/About.jsx'
import Cart from './routes/Cart.jsx'
import Chat from './routes/Chat.jsx'
import Home from './routes/Home.jsx'
import Newsletter from './routes/Newsletter.jsx'
import Newsletters from './routes/Newsletters.jsx'
import NotFound from './routes/NotFound.jsx'
import OrderPlaced from './routes/OrderPlaced.jsx'
import Podcasts from './routes/Podcasts.jsx'
import Shop from './routes/Shop.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="cart" element={<Cart />} />
          <Route path="chat" element={<Chat />} />
          <Route path="newsletters" element={<Newsletters />} />
          <Route path="newsletters/:id" element={<Newsletter />} />
          <Route path="order-placed" element={<OrderPlaced />} />
          <Route path="podcasts" element={<Podcasts />} />
          <Route path="shop" element={<Shop />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
