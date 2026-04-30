-- Stayhome seed data with numeric primary keys
USE stayhome;
SET NAMES utf8mb4;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE property_status_history;
TRUNCATE TABLE property_amenities;
TRUNCATE TABLE property_images;
TRUNCATE TABLE inquiries;
TRUNCATE TABLE properties;
TRUNCATE TABLE testimonials;
TRUNCATE TABLE blog_posts;
TRUNCATE TABLE workflow_steps;
TRUNCATE TABLE services;
TRUNCATE TABLE amenities;
TRUNCATE TABLE property_types;
TRUNCATE TABLE cities;
TRUNCATE TABLE vendor_profiles;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO users (id, role, account_status, full_name, email, phone, password_hash, avatar_url) VALUES
(1, 'admin', 'active', 'Aarav Khanna', 'admin@stayhome.com', '+1 202 555 0190', 'pbkdf2$sha512$210000$201bade723d7ad90031185a73ad42e42$b2acb6d5b38f74ef155a83db83edb6260c8a01c5efacad3f0988a584f72c6744371b867cd0c4426e25a1fac1a35e0678ccf547eeb3168d75730610fb0df8b063', NULL),
(2, 'vendor', 'active', 'James Stallon', 'james@stayhome.com', '+1 202 555 0101', 'pbkdf2$sha512$210000$201bade723d7ad90031185a73ad42e42$b2acb6d5b38f74ef155a83db83edb6260c8a01c5efacad3f0988a584f72c6744371b867cd0c4426e25a1fac1a35e0678ccf547eeb3168d75730610fb0df8b063', '/images/team-1.jpg'),
(3, 'vendor', 'active', 'Sophia Carter', 'sophia@stayhome.com', '+1 202 555 0102', 'pbkdf2$sha512$210000$201bade723d7ad90031185a73ad42e42$b2acb6d5b38f74ef155a83db83edb6260c8a01c5efacad3f0988a584f72c6744371b867cd0c4426e25a1fac1a35e0678ccf547eeb3168d75730610fb0df8b063', '/images/team-2.jpg'),
(4, 'vendor', 'pending', 'Noah Bennett', 'noah@stayhome.com', '+1 202 555 0103', 'pbkdf2$sha512$210000$201bade723d7ad90031185a73ad42e42$b2acb6d5b38f74ef155a83db83edb6260c8a01c5efacad3f0988a584f72c6744371b867cd0c4426e25a1fac1a35e0678ccf547eeb3168d75730610fb0df8b063', '/images/team-3.jpg'),
(5, 'vendor', 'inactive', 'Emma Brooks', 'emma@stayhome.com', '+1 202 555 0104', 'pbkdf2$sha512$210000$201bade723d7ad90031185a73ad42e42$b2acb6d5b38f74ef155a83db83edb6260c8a01c5efacad3f0988a584f72c6744371b867cd0c4426e25a1fac1a35e0678ccf547eeb3168d75730610fb0df8b063', '/images/team-4.jpg'),
(6, 'user', 'active', 'Mia Johnson', 'user@stayhome.com', '+1 202 555 0188', 'pbkdf2$sha512$210000$201bade723d7ad90031185a73ad42e42$b2acb6d5b38f74ef155a83db83edb6260c8a01c5efacad3f0988a584f72c6744371b867cd0c4426e25a1fac1a35e0678ccf547eeb3168d75730610fb0df8b063', NULL),
(7, 'user', 'active', 'Liam Miller', 'liam@example.com', '+1 202 555 0175', 'pbkdf2$sha512$210000$201bade723d7ad90031185a73ad42e42$b2acb6d5b38f74ef155a83db83edb6260c8a01c5efacad3f0988a584f72c6744371b867cd0c4426e25a1fac1a35e0678ccf547eeb3168d75730610fb0df8b063', NULL);

INSERT INTO vendor_profiles (user_id, company_name, slug, bio) VALUES
(2, 'Stallon Realty', 'stallon-realty', 'Luxury home specialist with a strong buyer network in Manhattan and Brooklyn.'),
(3, 'Carter Estates', 'carter-estates', 'Rental and relocation advisor helping families find ready-to-move homes.'),
(4, 'Bennett Property Hub', 'bennett-property-hub', 'Focused on suburban villas, gated communities, and premium plots.'),
(5, 'Brooks Living', 'brooks-living', 'Specialist in furnished apartments and investor-friendly homes.');

INSERT INTO cities (id, name, slug) VALUES
(1, 'New York', 'new-york'),
(2, 'Miami', 'miami'),
(3, 'Austin', 'austin'),
(4, 'Chicago', 'chicago'),
(5, 'Seattle', 'seattle'),
(6, 'Los Angeles', 'los-angeles'),
(7, 'San Diego', 'san-diego');

INSERT INTO property_types (id, name, slug) VALUES
(1, 'Flat', 'flat'),
(2, 'House', 'house'),
(3, 'Villa', 'villa'),
(4, 'Plot', 'plot'),
(5, 'Shop', 'shop');

INSERT INTO amenities (id, name, slug) VALUES
(1, 'Parking', 'parking'),
(2, 'Modular Kitchen', 'modular-kitchen'),
(3, 'Private Patio', 'private-patio'),
(4, 'Security', 'security'),
(5, 'Power Backup', 'power-backup'),
(6, 'Lift', 'lift'),
(7, 'Concierge', 'concierge'),
(8, 'Gym Access', 'gym-access'),
(9, 'Furnished', 'furnished'),
(10, 'High-Speed Internet', 'high-speed-internet'),
(11, 'Club House', 'club-house'),
(12, 'Private Lawn', 'private-lawn'),
(13, 'Balcony', 'balcony'),
(14, 'Solar Water Heating', 'solar-water-heating'),
(15, 'Covered Parking', 'covered-parking'),
(16, 'Study Nook', 'study-nook'),
(17, 'Community Garden', 'community-garden'),
(18, 'Kids Play Area', 'kids-play-area'),
(19, '24x7 Maintenance', '24x7-maintenance'),
(20, 'Laundry Area', 'laundry-area'),
(21, 'Deck', 'deck'),
(22, 'Store Room', 'store-room'),
(23, 'Guest Suite', 'guest-suite'),
(24, 'Gated Entry', 'gated-entry'),
(25, 'Private Parking', 'private-parking'),
(26, 'Visitor Parking', 'visitor-parking'),
(27, 'Garden Seating', 'garden-seating'),
(28, 'Utility Room', 'utility-room'),
(29, 'Renovated Bathrooms', 'renovated-bathrooms'),
(30, 'Security Cameras', 'security-cameras'),
(31, 'Pool Access', 'pool-access'),
(32, 'Gym', 'gym'),
(33, 'Furnished Option', 'furnished-option'),
(34, 'Sea View', 'sea-view');

INSERT INTO properties (id, vendor_id, title, slug, purpose, property_type_id, city_id, full_address, price, bedrooms, bathrooms, area_value, area_unit, short_description, description, featured_image_url, contact_phone, contact_email, status, is_featured, featured_sort_order, meta_title, meta_description, og_image_url, published_at) VALUES
(1, 2, 'Fatima Subdivision', 'fatima-subdivision', 'sale', 2, 1, '198 West 21th Street, Suite 721, New York, NY 10016', 120000, 3, 2, 1850, 'sqft', 'A bright, family-friendly residence with airy interiors, landscaped frontage, and quick access to the city center.', 'Fatima Subdivision balances quiet neighborhood living with strong city access. The home includes a generous living hall, modular kitchen, dedicated dining zone, and a private outdoor patio suited for weekend hosting.', '/images/work-1.jpg', '+1 202 555 0101', 'james@stayhome.com', 'approved', 1, 1, 'Fatima Subdivision | Stayhome', 'A bright, family-friendly residence with airy interiors, landscaped frontage, and quick access to the city center.', '/images/work-1.jpg', '2026-03-01 09:00:00'),
(2, 3, 'Park View Residences', 'park-view-residences', 'rent', 1, 1, '9 Park Avenue, Midtown, New York, NY 10018', 1200, 2, 2, 1240, 'sqft', 'Fully serviced apartment with open views, furnished interiors, and premium maintenance support.', 'Park View Residences is designed for professionals seeking a polished city rental. Residents get lift access, concierge support, semi-furnished rooms, and immediate proximity to offices, transit, and retail.', '/images/work-2.jpg', '+1 202 555 0102', 'sophia@stayhome.com', 'approved', 1, 2, 'Park View Residences | Stayhome', 'Fully serviced apartment with open views, furnished interiors, and premium maintenance support.', '/images/work-2.jpg', '2026-03-02 09:00:00'),
(3, 4, 'Harbor Light Villa', 'harbor-light-villa', 'sale', 3, 2, '14 Ocean Crest Drive, Miami, FL 33139', 230000, 4, 3, 2640, 'sqft', 'A modern villa with private lawn, spacious family zones, and a calm coastal ambience.', 'Harbor Light Villa features a double-height foyer, sunlit lounge, balcony-facing bedrooms, and a flexible media room. It is positioned in a secured community that appeals to both end users and investors.', '/images/work-3.jpg', '+1 202 555 0103', 'noah@stayhome.com', 'approved', 1, 3, 'Harbor Light Villa | Stayhome', 'A modern villa with private lawn, spacious family zones, and a calm coastal ambience.', '/images/work-3.jpg', '2026-03-03 09:00:00'),
(4, 2, 'Cedar Lane Townhome', 'cedar-lane-townhome', 'sale', 2, 3, '67 Cedar Lane, Austin, TX 78701', 175000, 3, 3, 1980, 'sqft', 'Townhome with smart layout, work-from-home corners, and strong neighborhood amenities.', 'Cedar Lane Townhome is tailored for growing households that need a little more flexibility. It includes ensuite bedrooms, a study nook, covered parking, and a landscaped community street.', '/images/work-4.jpg', '+1 202 555 0101', 'james@stayhome.com', 'approved', 1, 4, 'Cedar Lane Townhome | Stayhome', 'Townhome with smart layout, work-from-home corners, and strong neighborhood amenities.', '/images/work-4.jpg', '2026-03-04 09:00:00'),
(5, 3, 'Metropolitan Heights', 'metropolitan-heights', 'rent', 1, 4, '241 North State Street, Chicago, IL 60601', 950, 1, 1, 780, 'sqft', 'Compact but polished apartment for short commute city living with managed services.', 'Metropolitan Heights offers efficient living with premium finishes. The apartment has an open-plan living room, smart storage, and a well-equipped building with round-the-clock support.', '/images/work-5.jpg', '+1 202 555 0102', 'sophia@stayhome.com', 'approved', 1, 5, 'Metropolitan Heights | Stayhome', 'Compact but polished apartment for short commute city living with managed services.', '/images/work-5.jpg', '2026-03-05 09:00:00'),
(6, 5, 'Greenwood Villas', 'greenwood-villas', 'sale', 3, 7, '88 Greenwood Heights, San Diego, CA 92101', 340000, 5, 4, 3180, 'sqft', 'Premium gated-villa inventory for luxury buyers seeking privacy and spaciousness.', 'Greenwood Villas stands out with landscaped setbacks, a private deck, large family room, guest suite, and dedicated storage. Ideal for premium buyers looking for long-term value in a gated community.', '/images/work-6.jpg', '+1 202 555 0104', 'emma@stayhome.com', 'approved', 0, 0, 'Greenwood Villas | Stayhome', 'Premium gated-villa inventory for luxury buyers seeking privacy and spaciousness.', '/images/work-6.jpg', '2026-03-06 09:00:00'),
(7, 3, 'Skyline Studio', 'skyline-studio', 'rent', 1, 5, '44 Lakeview Block, Seattle, WA 98101', 780, 1, 1, 640, 'sqft', 'Efficient studio apartment with skyline views and easy access to daily essentials.', 'Skyline Studio is a functional urban rental with a bright sleeping area, compact kitchen, and a building that caters well to first-time renters, solo professionals, and students.', '/images/work-7.jpg', '+1 202 555 0102', 'sophia@stayhome.com', 'approved', 0, 0, 'Skyline Studio | Stayhome', 'Efficient studio apartment with skyline views and easy access to daily essentials.', '/images/work-7.jpg', '2026-03-07 09:00:00'),
(8, 2, 'Sunset Garden House', 'sunset-garden-house', 'sale', 2, 6, '75 Melrose Grove, Los Angeles, CA 90001', 210000, 4, 3, 2280, 'sqft', 'A well-balanced resale house with upgraded interiors and shaded outdoor seating.', 'Sunset Garden House combines classic curb appeal with modern comfort. Inside, the residence includes open dining space, renovated baths, a garden-facing lounge, and a utility room.', '/images/work-8.jpg', '+1 202 555 0101', 'james@stayhome.com', 'pending', 0, 0, 'Sunset Garden House | Stayhome', 'A well-balanced resale house with upgraded interiors and shaded outdoor seating.', '/images/work-8.jpg', NULL),
(9, 5, 'Bluewater Rental Suites', 'bluewater-rental-suites', 'rent', 1, 2, '12 South Bay, Miami, FL 33131', 1450, 2, 2, 1180, 'sqft', 'Serviced waterfront rental suites with community amenities and furnished options.', 'Bluewater Rental Suites is aimed at tenants who value access, service, and premium location. The building includes leisure amenities, furnished inventory, and managed entry.', '/images/work-9.jpg', '+1 202 555 0104', 'emma@stayhome.com', 'rejected', 0, 0, 'Bluewater Rental Suites | Stayhome', 'Serviced waterfront rental suites with community amenities and furnished options.', '/images/work-9.jpg', NULL);

INSERT INTO property_images (property_id, image_url, alt_text, image_type, sort_order) VALUES
(1, '/images/work-1.jpg', 'Fatima Subdivision', 'gallery', 1),
(1, '/images/work-2.jpg', 'Fatima Subdivision', 'gallery', 2),
(1, '/images/work-3.jpg', 'Fatima Subdivision', 'gallery', 3),
(2, '/images/work-2.jpg', 'Park View Residences', 'gallery', 1),
(2, '/images/work-4.jpg', 'Park View Residences', 'gallery', 2),
(2, '/images/work-6.jpg', 'Park View Residences', 'gallery', 3),
(3, '/images/work-3.jpg', 'Harbor Light Villa', 'gallery', 1),
(3, '/images/work-5.jpg', 'Harbor Light Villa', 'gallery', 2),
(3, '/images/work-7.jpg', 'Harbor Light Villa', 'gallery', 3),
(4, '/images/work-4.jpg', 'Cedar Lane Townhome', 'gallery', 1),
(4, '/images/work-1.jpg', 'Cedar Lane Townhome', 'gallery', 2),
(4, '/images/work-8.jpg', 'Cedar Lane Townhome', 'gallery', 3),
(5, '/images/work-5.jpg', 'Metropolitan Heights', 'gallery', 1),
(5, '/images/work-2.jpg', 'Metropolitan Heights', 'gallery', 2),
(5, '/images/work-9.jpg', 'Metropolitan Heights', 'gallery', 3),
(6, '/images/work-6.jpg', 'Greenwood Villas', 'gallery', 1),
(6, '/images/work-3.jpg', 'Greenwood Villas', 'gallery', 2),
(6, '/images/work-7.jpg', 'Greenwood Villas', 'gallery', 3),
(7, '/images/work-7.jpg', 'Skyline Studio', 'gallery', 1),
(7, '/images/work-2.jpg', 'Skyline Studio', 'gallery', 2),
(7, '/images/work-5.jpg', 'Skyline Studio', 'gallery', 3),
(8, '/images/work-8.jpg', 'Sunset Garden House', 'gallery', 1),
(8, '/images/work-1.jpg', 'Sunset Garden House', 'gallery', 2),
(8, '/images/work-4.jpg', 'Sunset Garden House', 'gallery', 3),
(9, '/images/work-9.jpg', 'Bluewater Rental Suites', 'gallery', 1),
(9, '/images/work-5.jpg', 'Bluewater Rental Suites', 'gallery', 2),
(9, '/images/work-6.jpg', 'Bluewater Rental Suites', 'gallery', 3);

INSERT INTO property_amenities (property_id, amenity_id) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(1, 5),
(2, 6),
(2, 7),
(2, 8),
(2, 9),
(2, 10),
(3, 11),
(3, 12),
(3, 13),
(3, 4),
(3, 14),
(4, 15),
(4, 16),
(4, 17),
(4, 18),
(5, 19),
(5, 6),
(5, 4),
(5, 20),
(6, 21),
(6, 22),
(6, 23),
(6, 24),
(6, 25),
(7, 5),
(7, 4),
(7, 6),
(7, 26),
(8, 27),
(8, 28),
(8, 29),
(8, 30),
(9, 31),
(9, 32),
(9, 33),
(9, 4),
(9, 34);

INSERT INTO inquiries (id, property_id, vendor_id, inquiry_type, status, name, email, phone, message, created_at) VALUES
(1, 1, 2, 'property', 'new', 'Olivia Brown', 'olivia@example.com', '+1 202 555 0160', 'I would like to schedule a weekend viewing for this property.', '2026-03-08 10:00:00'),
(2, 2, 3, 'property', 'contacted', 'Daniel Lee', 'daniel@example.com', '+1 202 555 0147', 'Can you share the monthly maintenance and move-in costs?', '2026-03-10 10:00:00'),
(3, 3, 4, 'property', 'new', 'Charlotte Hall', 'charlotte@example.com', '+1 202 555 0172', 'Please send the floor plan and community charges.', '2026-03-11 10:00:00'),
(4, 4, 2, 'property', 'qualified', 'Ethan White', 'ethan@example.com', '+1 202 555 0119', 'Is there room for negotiation on the listed price?', '2026-03-12 10:00:00'),
(5, 5, 3, 'property', 'new', 'Ava Thompson', 'ava@example.com', '+1 202 555 0125', 'I need a rental from next month. Is this still available?', '2026-03-13 10:00:00'),
(6, 6, 5, 'property', 'closed', 'Benjamin Young', 'ben@example.com', '+1 202 555 0131', 'Can you arrange a virtual walk-through?', '2026-03-15 10:00:00');

INSERT INTO services (id, icon, title, description, is_offset, sort_order) VALUES
(1, 'flaticon-pin', 'Find Places Anywhere in the World', 'A small river named Duden flows by their place and supplies it with the necessary regelialia.', 0, 1),
(2, 'flaticon-detective', 'We have agents', 'A small river named Duden flows by their place and supplies it with the necessary regelialia.', 1, 2),
(3, 'flaticon-house', 'Buy & Rent Modern Properties', 'A small river named Duden flows by their place and supplies it with the necessary regelialia.', 0, 3),
(4, 'flaticon-purse', 'Making Money', 'A small river named Duden flows by their place and supplies it with the necessary regelialia.', 1, 4);

INSERT INTO workflow_steps (id, step_number, title, description, is_offset) VALUES
(1, 1, 'Evaluate Your Property', 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.', 0),
(2, 2, 'Meet Your Agent', 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.', 1),
(3, 3, 'Close the Deal', 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.', 0);

INSERT INTO blog_posts (id, slug, title, image_url, post_day, post_year, post_month, status, sort_order) VALUES
(1, 'why-lead-generation-is-key-for-business-growth', 'Why Lead Generation is Key for Business Growth', '/images/image_1.jpg', '12', '2019', 'april', 'published', 1),
(2, '7-home-buying-signals-serious-buyers-watch-closely', '7 Home Buying Signals Serious Buyers Watch Closely', '/images/image_2.jpg', '18', '2019', 'april', 'published', 2),
(3, 'how-location-and-community-shape-long-term-property-value', 'How Location and Community Shape Long-Term Property Value', '/images/image_3.jpg', '22', '2019', 'april', 'published', 3),
(4, 'design-tips-for-preparing-a-house-before-listing', 'Design Tips for Preparing a House Before Listing', '/images/image_4.jpg', '26', '2019', 'april', 'published', 4),
(5, 'renting-vs-buying-choosing-the-right-timing-for-you', 'Renting vs Buying: Choosing the Right Timing for You', '/images/image_5.jpg', '30', '2019', 'april', 'published', 5),
(6, 'what-first-time-sellers-should-prepare-before-launch-day', 'What First-Time Sellers Should Prepare Before Launch Day', '/images/image_6.jpg', '07', '2019', 'may', 'published', 6);

INSERT INTO testimonials (id, image_url, name, position, sort_order, is_active) VALUES
(1, '/images/person_1.jpg', 'Jeff Freshman', 'Artist', 1, 1),
(2, '/images/person_2.jpg', 'Martha Cole', 'Architect', 2, 1),
(3, '/images/person_3.jpg', 'Richard Mills', 'Entrepreneur', 3, 1),
(4, '/images/person_1.jpg', 'Jasmine Scott', 'Designer', 4, 1),
(5, '/images/person_3.jpg', 'Paul Evans', 'Investor', 5, 1);

INSERT INTO property_status_history (property_id, from_status, to_status, changed_by, notes, changed_at) VALUES
(1, NULL, 'approved', 1, 'Seed import status', '2026-03-02 09:00:00'),
(2, NULL, 'approved', 1, 'Seed import status', '2026-03-03 09:00:00'),
(3, NULL, 'approved', 1, 'Seed import status', '2026-03-04 09:00:00'),
(4, NULL, 'approved', 1, 'Seed import status', '2026-03-05 09:00:00'),
(5, NULL, 'approved', 1, 'Seed import status', '2026-03-06 09:00:00'),
(6, NULL, 'approved', 1, 'Seed import status', '2026-03-07 09:00:00'),
(7, NULL, 'approved', 1, 'Seed import status', '2026-03-08 09:00:00'),
(8, NULL, 'pending', 1, 'Seed import status', '2026-03-09 09:00:00'),
(9, NULL, 'rejected', 1, 'Seed import status', '2026-03-10 09:00:00');
