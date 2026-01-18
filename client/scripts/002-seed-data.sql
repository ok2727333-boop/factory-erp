-- Seed production lines
INSERT INTO production_lines (name, capacity, efficiency, status) VALUES
('خط الإنتاج 1', 500, 92.50, 'active'),
('خط الإنتاج 2', 450, 88.00, 'active'),
('خط الإنتاج 3', 400, 85.50, 'maintenance'),
('خط الإنتاج 4', 550, 94.00, 'active');

-- Seed machines
INSERT INTO machines (name, type, status, health_score, last_maintenance, next_maintenance) VALUES
('ماكينة خياطة 001', 'خياطة', 'operational', 95, '2025-12-01', '2026-02-01'),
('ماكينة خياطة 002', 'خياطة', 'operational', 88, '2025-11-15', '2026-01-15'),
('ماكينة قص 001', 'قص', 'operational', 92, '2025-12-10', '2026-02-10'),
('ماكينة تطريز 001', 'تطريز', 'maintenance', 65, '2025-10-01', '2026-01-01'),
('ماكينة كي 001', 'كي', 'operational', 97, '2025-12-20', '2026-02-20'),
('ماكينة طباعة 001', 'طباعة', 'operational', 90, '2025-11-25', '2026-01-25');

-- Seed workers
INSERT INTO workers (name, employee_id, department, skill_level, efficiency_rating) VALUES
('أحمد محمد', 'EMP001', 'إنتاج', 'expert', 115.00),
('فاطمة علي', 'EMP002', 'إنتاج', 'advanced', 108.50),
('محمود حسن', 'EMP003', 'قص', 'intermediate', 95.00),
('سارة أحمد', 'EMP004', 'تطريز', 'expert', 112.00),
('خالد عمر', 'EMP005', 'جودة', 'advanced', 105.00),
('نور الدين', 'EMP006', 'إنتاج', 'beginner', 85.00),
('مريم يوسف', 'EMP007', 'تعبئة', 'intermediate', 98.00),
('عبدالله سعيد', 'EMP008', 'مخازن', 'advanced', 102.00);

-- Seed inventory
INSERT INTO inventory (item_name, item_code, category, quantity, unit, min_stock, max_stock, unit_cost, supplier, location) VALUES
('قماش قطني أبيض', 'FAB001', 'أقمشة', 1500, 'متر', 200, 3000, 25.00, 'مصنع النسيج الوطني', 'مخزن A1'),
('قماش بوليستر أسود', 'FAB002', 'أقمشة', 800, 'متر', 150, 2000, 18.00, 'مصنع النسيج الوطني', 'مخزن A1'),
('خيط خياطة أبيض', 'THR001', 'خيوط', 500, 'بكرة', 100, 1000, 5.00, 'موردين الخيوط', 'مخزن B2'),
('خيط تطريز ذهبي', 'THR002', 'خيوط', 150, 'بكرة', 50, 500, 12.00, 'موردين الخيوط', 'مخزن B2'),
('أزرار بلاستيك', 'BTN001', 'إكسسوارات', 5000, 'قطعة', 1000, 10000, 0.50, 'مصنع الأزرار', 'مخزن C3'),
('سحاب معدني', 'ZIP001', 'إكسسوارات', 2000, 'قطعة', 500, 5000, 2.00, 'موردين السحابات', 'مخزن C3'),
('كرتون تعبئة كبير', 'PKG001', 'تعبئة', 300, 'قطعة', 100, 500, 8.00, 'مصنع الكرتون', 'مخزن D4'),
('أكياس بلاستيك', 'PKG002', 'تعبئة', 2000, 'قطعة', 500, 5000, 0.25, 'مصنع البلاستيك', 'مخزن D4');

-- Seed SMV records
INSERT INTO smv_records (operation_name, product_type, base_time, allowance_percentage, smv_value) VALUES
('تركيب الياقة', 'قميص', 1.2500, 15.00, 1.4375),
('خياطة الأكمام', 'قميص', 2.0000, 15.00, 2.3000),
('تركيب الأزرار', 'قميص', 0.8000, 15.00, 0.9200),
('خياطة الجيوب', 'بنطلون', 1.5000, 15.00, 1.7250),
('تركيب السحاب', 'بنطلون', 1.0000, 15.00, 1.1500),
('تطريز الشعار', 'تي شيرت', 3.5000, 20.00, 4.2000),
('طباعة التصميم', 'تي شيرت', 2.0000, 15.00, 2.3000);

-- Seed a demo admin user (password: admin123 - hashed with bcrypt)
INSERT INTO admin_users (email, password_hash, name, role, department) VALUES
('admin@factory.com', '$2a$10$rQnM1.G0HO8fGv1U6o5j5.QxYQ8Wm5h4Yw5m5h4Yw5m5h4Yw5m5h4', 'مدير النظام', 'owner', 'إدارة');
