-- Use your specific database
USE apexauto_db;

-- Insert initial product data
INSERT INTO Products (partName, description, price, stockQuantity, imageUrl, createdAt, updatedAt) VALUES
('Radiator Assembly', 'High-quality cooling radiator assembly for optimal engine temperature regulation.', 145.99, 12, 'http://www.saicmgautoparts.com/uploads/10080591-Radiator-Assembly-MT350MG51.5L.jpg', NOW(), NOW()),

('Water Pump', 'Durable water pump to ensure proper coolant circulation.', 55.50, 20, 'https://media.istockphoto.com/id/479108864/photo/water-pump.jpg?s=612x612&w=0&k=20&c=MWsE7nyEpnYFbEGdXXFgIFc5yrbRIo9pXjCs4nV6-N0=', NOW(), NOW()),

('Front Brake Disc', 'Vented front brake rotor/disc for high-performance stopping power.', 89.99, 30, 'https://image.made-in-china.com/202f0j00qtocBmVzfukF/Car-Spare-Parts-Front-Rear-Brake-Rotor-Brake-Disc-Disk-for-BMW-E90-Mini-Cooper.webp', NOW(), NOW()),

('Complete Engine Assembly', 'New and used gas engine assembly replacement.', 2500.00, 3, 'https://s.alicdn.com/@sc04/kf/Hc67bc109952e47718daec604b1e16069C/Complete-New-and-Used-Gas-Engine-Assembly-OEM-N57-N20-N55-B58-S55-S63-N52-N54-for-BMW.jpg', NOW(), NOW()),

('Left Rear View Mirror', 'Side accessory assembly rear view mirror with primer.', 120.00, 15, 'https://image.made-in-china.com/2f0j00ogQkKFqGASps/Chery-Jetour-Auto-Spare-Parts-Accessory-Assy-Rear-View-Mirror-OTR-Lh-Primer.webp', NOW(), NOW()),

('Motorcycle/Carburetor', 'High-flow carburetor for efficient air-fuel mixture.', 75.25, 25, 'https://media.istockphoto.com/id/2150595275/photo/new-motorcycle-carburetor-isolated-on-white.jpg?s=612x612&w=0&k=20&c=8sG4PPJDzCYRuiqb3zqRCT9Xo7Oy4_I9if5ml6XSAOA=', NOW(), NOW()),

('Engine Block', 'Heavy-duty cast iron engine block support.', 850.00, 5, 'https://s19528.pcdn.co/wp-content/uploads/2020/12/Engine-Blocks.jpg', NOW(), NOW()),

('Crankshaft', 'Precision-machined crankshaft for three-cylinder power engines.', 320.00, 8, 'https://s19528.pcdn.co/wp-content/uploads/2023/03/Crankshafts.jpg', NOW(), NOW()),

('Timing Belt', 'Heavy-duty rubber timing belt for synchronized engine rotation.', 45.00, 40, 'https://media.rs-online.com/F4750692-01.jpg', NOW(), NOW()),

('Spark Plug Set', 'Premium iridium spark plugs for reliable ignition.', 24.99, 100, 'https://www.boschautoparts.com/o/commerce-media/accounts/-1/images/2220866', NOW(), NOW()),

('Oil Filter', 'Standard engine oil filter to remove contaminants.', 12.50, 85, 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Kfz-oelfilter-muenze.jpg', NOW(), NOW()),

('Fuel Pump', 'High-pressure electric fuel pump assembly.', 110.00, 14, 'https://wuling.id/wp-content/uploads/2022/04/COVER-Apa-Itu-Fuel-Pump-Mobil-Kenali-Fungsi-dan-Jenisnya.jpg', NOW(), NOW());