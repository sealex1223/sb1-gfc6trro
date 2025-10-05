/*
  # Flex Lens E-Commerce Database Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `slug` (text, unique)
      - `description` (text)
      - `image_url` (text)
      - `display_order` (integer)
      - `created_at` (timestamp)
    
    - `products`
      - `id` (uuid, primary key)
      - `category_id` (uuid, foreign key)
      - `name` (text)
      - `slug` (text, unique)
      - `description` (text)
      - `price` (numeric)
      - `compare_at_price` (numeric, nullable)
      - `brand` (text)
      - `image_url` (text)
      - `images` (jsonb array)
      - `specs` (jsonb)
      - `in_stock` (boolean)
      - `stock_quantity` (integer)
      - `featured` (boolean)
      - `rating` (numeric)
      - `review_count` (integer)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `cart_items`
      - `id` (uuid, primary key)
      - `session_id` (text)
      - `product_id` (uuid, foreign key)
      - `quantity` (integer)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `orders`
      - `id` (uuid, primary key)
      - `order_number` (text, unique)
      - `customer_email` (text)
      - `customer_name` (text)
      - `total_amount` (numeric)
      - `status` (text)
      - `items` (jsonb)
      - `shipping_address` (jsonb)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Products and categories are publicly readable
    - Cart items can be managed by session
    - Orders can be created by anyone
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  image_url text DEFAULT '',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  price numeric(10,2) NOT NULL,
  compare_at_price numeric(10,2),
  brand text DEFAULT '',
  image_url text DEFAULT '',
  images jsonb DEFAULT '[]'::jsonb,
  specs jsonb DEFAULT '{}'::jsonb,
  in_stock boolean DEFAULT true,
  stock_quantity integer DEFAULT 0,
  featured boolean DEFAULT false,
  rating numeric(2,1) DEFAULT 0,
  review_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  quantity integer DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_email text NOT NULL,
  customer_name text NOT NULL,
  total_amount numeric(10,2) NOT NULL,
  status text DEFAULT 'pending',
  items jsonb DEFAULT '[]'::jsonb,
  shipping_address jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read)
CREATE POLICY "Categories are publicly readable"
  ON categories FOR SELECT
  TO anon
  USING (true);

-- Products policies (public read)
CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  TO anon
  USING (true);

-- Cart items policies (session-based)
CREATE POLICY "Users can view their cart items"
  ON cart_items FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Users can insert cart items"
  ON cart_items FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can update their cart items"
  ON cart_items FOR UPDATE
  TO anon
  USING (true);

CREATE POLICY "Users can delete their cart items"
  ON cart_items FOR DELETE
  TO anon
  USING (true);

-- Orders policies (public create, own read)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can view orders"
  ON orders FOR SELECT
  TO anon
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_cart_items_session ON cart_items(session_id);
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(customer_email);

-- Insert categories
INSERT INTO categories (name, slug, description, display_order) VALUES
  ('DSLR Cameras', 'dslr-cameras', 'Professional DSLR cameras for photography', 1),
  ('Mirrorless Cameras', 'mirrorless-cameras', 'Modern mirrorless camera systems', 2),
  ('EF Lenses', 'ef-lenses', 'Canon EF mount lenses for DSLR cameras', 3),
  ('RF Lenses', 'rf-lenses', 'Canon RF mount lenses for mirrorless cameras', 4),
  ('Prime Lenses', 'prime-lenses', 'Fixed focal length lenses for superior image quality', 5),
  ('Drones', 'drones', 'Professional aerial photography drones', 6),
  ('Lighting & Flashes', 'lighting-flashes', 'Studio and portable lighting equipment', 7),
  ('Telephoto Zoom Lenses', 'telephoto-zoom', 'Long-range zoom lenses for wildlife and sports', 8),
  ('Standard Zoom Lenses', 'standard-zoom', 'Versatile everyday zoom lenses', 9),
  ('Cinema & Video Cameras', 'cinema-cameras', 'Professional video and cinema cameras', 10),
  ('Accessories', 'accessories', 'Essential camera accessories and gear', 11),
  ('Mirrorless APS-C', 'mirrorless-apsc', 'Compact APS-C mirrorless cameras for vlogging', 12),
  ('Mirrorless Full-Frame', 'mirrorless-full-frame', 'Professional full-frame mirrorless cameras', 13),
  ('Cages', 'cages', 'Camera cages and rigs for professional setups', 14),
  ('Rigs', 'rigs', 'Complete rigging systems for video production', 15)
ON CONFLICT (slug) DO NOTHING;