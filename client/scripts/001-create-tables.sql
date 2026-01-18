-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  company TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  order_number TEXT UNIQUE NOT NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'in_production', 'completed', 'rejected')),
  delivery_date DATE,
  notes TEXT,
  
  -- Embroidery details
  has_embroidery BOOLEAN DEFAULT FALSE,
  embroidery_positions INTEGER DEFAULT 0,
  embroidery_stitches INTEGER DEFAULT 0,
  embroidery_colors INTEGER DEFAULT 0,
  embroidery_cost DECIMAL(10,2) DEFAULT 0,
  
  -- Printing details
  has_printing BOOLEAN DEFAULT FALSE,
  printing_type TEXT,
  printing_colors INTEGER DEFAULT 0,
  printing_positions INTEGER DEFAULT 0,
  printing_cost DECIMAL(10,2) DEFAULT 0,
  
  -- Laser details
  has_laser BOOLEAN DEFAULT FALSE,
  laser_area DECIMAL(10,2) DEFAULT 0,
  laser_cost DECIMAL(10,2) DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create production_lines table
CREATE TABLE IF NOT EXISTS production_lines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  efficiency DECIMAL(5,2) DEFAULT 85.00,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'maintenance', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create machines table
CREATE TABLE IF NOT EXISTS machines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  production_line_id UUID REFERENCES production_lines(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'operational' CHECK (status IN ('operational', 'maintenance', 'broken')),
  last_maintenance DATE,
  next_maintenance DATE,
  health_score INTEGER DEFAULT 100 CHECK (health_score >= 0 AND health_score <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create workers table
CREATE TABLE IF NOT EXISTS workers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  employee_id TEXT UNIQUE NOT NULL,
  department TEXT NOT NULL,
  skill_level TEXT DEFAULT 'intermediate' CHECK (skill_level IN ('beginner', 'intermediate', 'advanced', 'expert')),
  efficiency_rating DECIMAL(5,2) DEFAULT 100.00,
  production_line_id UUID REFERENCES production_lines(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create inventory table
CREATE TABLE IF NOT EXISTS inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_name TEXT NOT NULL,
  item_code TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0,
  unit TEXT NOT NULL,
  min_stock INTEGER DEFAULT 10,
  max_stock INTEGER DEFAULT 1000,
  unit_cost DECIMAL(10,2),
  supplier TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create smv_records table (Standard Minute Value)
CREATE TABLE IF NOT EXISTS smv_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  operation_name TEXT NOT NULL,
  product_type TEXT NOT NULL,
  base_time DECIMAL(10,4) NOT NULL,
  allowance_percentage DECIMAL(5,2) DEFAULT 15.00,
  smv_value DECIMAL(10,4) NOT NULL,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create quality_checks table
CREATE TABLE IF NOT EXISTS quality_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  check_type TEXT NOT NULL,
  passed BOOLEAN NOT NULL,
  defects_found INTEGER DEFAULT 0,
  notes TEXT,
  checked_by TEXT,
  checked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create maintenance_logs table
CREATE TABLE IF NOT EXISTS maintenance_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  machine_id UUID REFERENCES machines(id) ON DELETE CASCADE,
  maintenance_type TEXT NOT NULL CHECK (maintenance_type IN ('preventive', 'corrective', 'predictive')),
  description TEXT,
  cost DECIMAL(10,2),
  performed_by TEXT,
  performed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'owner', 'manager', 'supervisor')),
  department TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Enable Row Level Security
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE production_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE machines ENABLE ROW LEVEL SECURITY;
ALTER TABLE workers ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE smv_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE quality_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (for demo purposes)
-- In production, you would restrict these based on user roles

CREATE POLICY "Allow public read access to clients" ON clients FOR SELECT USING (true);
CREATE POLICY "Allow public insert to clients" ON clients FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to clients" ON clients FOR UPDATE USING (true);

CREATE POLICY "Allow public read access to orders" ON orders FOR SELECT USING (true);
CREATE POLICY "Allow public insert to orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to orders" ON orders FOR UPDATE USING (true);

CREATE POLICY "Allow public read access to production_lines" ON production_lines FOR SELECT USING (true);
CREATE POLICY "Allow public insert to production_lines" ON production_lines FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to production_lines" ON production_lines FOR UPDATE USING (true);

CREATE POLICY "Allow public read access to machines" ON machines FOR SELECT USING (true);
CREATE POLICY "Allow public insert to machines" ON machines FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to machines" ON machines FOR UPDATE USING (true);

CREATE POLICY "Allow public read access to workers" ON workers FOR SELECT USING (true);
CREATE POLICY "Allow public insert to workers" ON workers FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to workers" ON workers FOR UPDATE USING (true);

CREATE POLICY "Allow public read access to inventory" ON inventory FOR SELECT USING (true);
CREATE POLICY "Allow public insert to inventory" ON inventory FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to inventory" ON inventory FOR UPDATE USING (true);

CREATE POLICY "Allow public read access to smv_records" ON smv_records FOR SELECT USING (true);
CREATE POLICY "Allow public insert to smv_records" ON smv_records FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read access to quality_checks" ON quality_checks FOR SELECT USING (true);
CREATE POLICY "Allow public insert to quality_checks" ON quality_checks FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read access to maintenance_logs" ON maintenance_logs FOR SELECT USING (true);
CREATE POLICY "Allow public insert to maintenance_logs" ON maintenance_logs FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read access to admin_users" ON admin_users FOR SELECT USING (true);
CREATE POLICY "Allow public insert to admin_users" ON admin_users FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to admin_users" ON admin_users FOR UPDATE USING (true);

-- Create indexes for better performance
CREATE INDEX idx_orders_client_id ON orders(client_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_machines_production_line ON machines(production_line_id);
CREATE INDEX idx_workers_production_line ON workers(production_line_id);
CREATE INDEX idx_inventory_category ON inventory(category);
CREATE INDEX idx_quality_checks_order ON quality_checks(order_id);
CREATE INDEX idx_maintenance_logs_machine ON maintenance_logs(machine_id);
