import { useState, useEffect } from 'react';
import { supabase, Category, Product, CartItem } from './lib/supabase';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import FeaturedProducts from './components/FeaturedProducts';
import AllProducts from './components/AllProducts';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import Cart from './components/Cart';

function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<(CartItem & { product: Product })[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [sessionId] = useState(() => {
    let id = localStorage.getItem('sessionId');
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem('sessionId', id);
    }
    return id;
  });

  useEffect(() => {
    loadCategories();
    loadFeaturedProducts();
    loadCart();
  }, []);

  const loadCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('display_order');

    if (data && !error) {
      setCategories(data);
    }
  };

  const loadFeaturedProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('featured', true)
      .limit(8);

    if (data && !error) {
      setFeaturedProducts(data);
    }
  };

  const loadCart = async () => {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        product:products(*)
      `)
      .eq('session_id', sessionId);

    if (data && !error) {
      setCartItems(data as any);
    }
  };

  const addToCart = async (product: Product) => {
    const existingItem = cartItems.find(item => item.product_id === product.id);

    if (existingItem) {
      await updateCartQuantity(existingItem.id, existingItem.quantity + 1);
    } else {
      const { data, error } = await supabase
        .from('cart_items')
        .insert({
          session_id: sessionId,
          product_id: product.id,
          quantity: 1
        })
        .select(`
          *,
          product:products(*)
        `)
        .single();

      if (data && !error) {
        setCartItems([...cartItems, data as any]);
        setCartOpen(true);
      }
    }
  };

  const updateCartQuantity = async (itemId: string, quantity: number) => {
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity, updated_at: new Date().toISOString() })
      .eq('id', itemId);

    if (!error) {
      setCartItems(cartItems.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = async (itemId: string) => {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId);

    if (!error) {
      setCartItems(cartItems.filter(item => item.id !== itemId));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
      />
      <Hero />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={featuredProducts} onAddToCart={addToCart} />
      <AllProducts onAddToCart={addToCart} />
      <Newsletter />
      <Footer />
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}

export default App;
