-- Seed sample data for LocalConnect platform

-- Insert service categories
INSERT INTO service_categories (id, name, description, icon) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Home Maintenance', 'Plumbing, electrical, HVAC, and general repairs', 'wrench'),
('550e8400-e29b-41d4-a716-446655440002', 'Cleaning Services', 'House cleaning, deep cleaning, and specialized cleaning', 'sparkles'),
('550e8400-e29b-41d4-a716-446655440003', 'Education & Tutoring', 'Academic tutoring, music lessons, and skill development', 'book'),
('550e8400-e29b-41d4-a716-446655440004', 'Beauty & Wellness', 'Personal care, fitness, and wellness services', 'heart'),
('550e8400-e29b-41d4-a716-446655440005', 'Outdoor Services', 'Landscaping, gardening, and outdoor maintenance', 'tree'),
('550e8400-e29b-41d4-a716-446655440006', 'Technology Support', 'Computer repair, setup, and tech support', 'laptop');

-- Insert subcategories
INSERT INTO service_categories (name, description, parent_id) VALUES
('Plumbing', 'Pipe repairs, installations, and maintenance', '550e8400-e29b-41d4-a716-446655440001'),
('Electrical', 'Wiring, installations, and electrical repairs', '550e8400-e29b-41d4-a716-446655440001'),
('HVAC', 'Heating, ventilation, and air conditioning', '550e8400-e29b-41d4-a716-446655440001'),
('House Cleaning', 'Regular home cleaning services', '550e8400-e29b-41d4-a716-446655440002'),
('Deep Cleaning', 'Thorough cleaning for move-ins/outs', '550e8400-e29b-41d4-a716-446655440002'),
('Math Tutoring', 'Mathematics education and support', '550e8400-e29b-41d4-a716-446655440003'),
('Language Learning', 'Foreign language instruction', '550e8400-e29b-41d4-a716-446655440003'),
('Landscaping', 'Garden design and maintenance', '550e8400-e29b-41d4-a716-446655440005'),
('Lawn Care', 'Grass cutting and lawn maintenance', '550e8400-e29b-41d4-a716-446655440005');

-- Insert sample customers
INSERT INTO users (id, email, password_hash, name, phone, address, latitude, longitude, role) VALUES
('550e8400-e29b-41d4-a716-446655440101', 'john.doe@email.com', '$2b$10$example_hash_1', 'John Doe', '+1234567890', '123 Main St, Anytown, USA', 40.7128, -74.0060, 'customer'),
('550e8400-e29b-41d4-a716-446655440102', 'jane.smith@email.com', '$2b$10$example_hash_2', 'Jane Smith', '+1234567891', '456 Oak Ave, Anytown, USA', 40.7589, -73.9851, 'customer'),
('550e8400-e29b-41d4-a716-446655440103', 'bob.wilson@email.com', '$2b$10$example_hash_3', 'Bob Wilson', '+1234567892', '789 Pine St, Anytown, USA', 40.7505, -73.9934, 'customer');

-- Insert sample service providers
INSERT INTO users (id, email, password_hash, name, phone, address, latitude, longitude, role) VALUES
('550e8400-e29b-41d4-a716-446655440201', 'mike.plumber@email.com', '$2b$10$example_hash_4', 'Mike Johnson', '+1234567893', '321 Service Rd, Anytown, USA', 40.7282, -74.0776, 'provider'),
('550e8400-e29b-41d4-a716-446655440202', 'sarah.tutor@email.com', '$2b$10$example_hash_5', 'Sarah Davis', '+1234567894', '654 Education Blvd, Anytown, USA', 40.7614, -73.9776, 'provider'),
('550e8400-e29b-41d4-a716-446655440203', 'clean.team@email.com', '$2b$10$example_hash_6', 'Clean & Shine Team', '+1234567895', '987 Clean St, Anytown, USA', 40.7831, -73.9712, 'provider');

-- Insert service provider details
INSERT INTO service_providers (id, business_name, description, hourly_rate, rating, review_count, verified) VALUES
('550e8400-e29b-41d4-a716-446655440201', 'Mike''s Plumbing', 'Professional plumbing services with 15+ years experience', 75.00, 4.9, 127, true),
('550e8400-e29b-41d4-a716-446655440202', 'Sarah''s Tutoring', 'Math and science tutoring for all grade levels', 45.00, 5.0, 89, true),
('550e8400-e29b-41d4-a716-446655440203', 'Clean & Shine', 'Professional cleaning services for homes and offices', 35.00, 4.8, 203, true);

-- Link providers to their services
INSERT INTO provider_services (provider_id, category_id) VALUES
('550e8400-e29b-41d4-a716-446655440201', (SELECT id FROM service_categories WHERE name = 'Plumbing')),
('550e8400-e29b-41d4-a716-446655440202', (SELECT id FROM service_categories WHERE name = 'Math Tutoring')),
('550e8400-e29b-41d4-a716-446655440203', (SELECT id FROM service_categories WHERE name = 'House Cleaning')),
('550e8400-e29b-41d4-a716-446655440203', (SELECT id FROM service_categories WHERE name = 'Deep Cleaning'));

-- Insert sample bookings
INSERT INTO bookings (id, customer_id, provider_id, category_id, title, description, scheduled_date, status, service_address, estimated_price) VALUES
('550e8400-e29b-41d4-a716-446655440301', 
 '550e8400-e29b-41d4-a716-446655440101', 
 '550e8400-e29b-41d4-a716-446655440201', 
 (SELECT id FROM service_categories WHERE name = 'Plumbing'),
 'Kitchen Sink Repair', 
 'Kitchen sink is leaking and needs immediate attention', 
 '2024-01-15 10:00:00', 
 'confirmed', 
 '123 Main St, Anytown, USA', 
 150.00),
('550e8400-e29b-41d4-a716-446655440302', 
 '550e8400-e29b-41d4-a716-446655440102', 
 '550e8400-e29b-41d4-a716-446655440202', 
 (SELECT id FROM service_categories WHERE name = 'Math Tutoring'),
 'Algebra Tutoring Session', 
 'Need help with algebra homework and test preparation', 
 '2024-01-16 15:00:00', 
 'pending', 
 '456 Oak Ave, Anytown, USA', 
 45.00);

-- Insert sample reviews
INSERT INTO reviews (booking_id, customer_id, provider_id, rating, comment) VALUES
('550e8400-e29b-41d4-a716-446655440301', 
 '550e8400-e29b-41d4-a716-446655440101', 
 '550e8400-e29b-41d4-a716-446655440201', 
 5, 
 'Mike did an excellent job fixing our kitchen sink. Very professional and cleaned up after himself!');

-- Insert sample messages
INSERT INTO messages (booking_id, sender_id, receiver_id, content) VALUES
('550e8400-e29b-41d4-a716-446655440301', 
 '550e8400-e29b-41d4-a716-446655440201', 
 '550e8400-e29b-41d4-a716-446655440101', 
 'Hi John, I''ll be arriving at 10 AM as scheduled. I have all the necessary parts for your sink repair.');

-- Insert admin user
INSERT INTO users (id, email, password_hash, name, role) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'admin@localconnect.com', '$2b$10$example_admin_hash', 'System Administrator', 'admin');
