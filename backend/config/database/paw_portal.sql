CREATE DATABASE IF NOT EXISTS paw_portal
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE paw_portal;

-- 1. Tabla de Usuarios
CREATE TABLE IF NOT EXISTS Usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol VARCHAR(40) NOT NULL DEFAULT 'veterinario',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla de Mascotas
CREATE TABLE IF NOT EXISTS Mascotas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  nombre VARCHAR(80) NOT NULL,
  especie VARCHAR(50) NOT NULL DEFAULT 'Canino',
  raza VARCHAR(80) NOT NULL DEFAULT 'Mestizo',
  edad VARCHAR(40) NOT NULL DEFAULT '1 año',
  peso VARCHAR(30) NOT NULL DEFAULT '10.0 kg',
  alergias VARCHAR(255) NOT NULL DEFAULT 'Ninguna conocida',
  proxima_vacuna VARCHAR(100) NOT NULL DEFAULT 'Al día',
  CONSTRAINT fk_mascotas_usuario
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- 3. Tabla de Citas
CREATE TABLE IF NOT EXISTS Citas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mascota VARCHAR(80) NOT NULL,
  responsable VARCHAR(100) NOT NULL,
  telefono_principal VARCHAR(20) NOT NULL,
  telefono_secundario VARCHAR(20) NULL,
  fecha DATE NOT NULL,
  hora VARCHAR(15) NOT NULL,
  servicio VARCHAR(100) NOT NULL,
  empleado_asignado VARCHAR(100) NULL,
  dejo_ine TINYINT(1) NOT NULL DEFAULT 0,
  servicio_pagado TINYINT(1) NOT NULL DEFAULT 0,
  estado ENUM('confirmada', 'pendiente', 'completada', 'cancelada') NOT NULL DEFAULT 'confirmada',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabla de Productos (Inventario)
CREATE TABLE IF NOT EXISTS Productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  categoria VARCHAR(80) NOT NULL,
  precio_venta DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  CONSTRAINT chk_producto_precio CHECK (precio_venta > 0),
  CONSTRAINT chk_producto_stock CHECK (stock >= 0)
);

-- 5. Tabla de Ventas
CREATE TABLE IF NOT EXISTS Ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  total DECIMAL(10, 2) NOT NULL,
  metodo_pago VARCHAR(40) NOT NULL DEFAULT 'efectivo',
  fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_venta_total CHECK (total > 0)
);

-- 6. Tabla de Detalle de Ventas
CREATE TABLE IF NOT EXISTS Detalle_Ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_venta INT NOT NULL,
  id_producto INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  CONSTRAINT chk_detalle_cantidad CHECK (cantidad > 0),
  CONSTRAINT fk_detalle_venta
    FOREIGN KEY (id_venta) REFERENCES Ventas(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_detalle_producto
    FOREIGN KEY (id_producto) REFERENCES Productos(id)
    ON DELETE RESTRICT
);

-- ==========================================
-- DATOS DE PRUEBA (SEED)
-- ==========================================

INSERT INTO Usuarios (nombre, email, password_hash, rol) VALUES
('Melina Gálvez', 'melina@pawportal.com', '123456', 'veterinario'),
('Carlos Méndez', 'carlos@pawportal.com', '123456', 'recepcion');

INSERT INTO Mascotas (id_usuario, nombre, especie, raza, edad, peso, alergias, proxima_vacuna) VALUES
(1, 'Max', 'Canino', 'Golden Retriever', '3 años', '28.5 kg', 'Ninguna conocida', '2026-12-20'),
(1, 'Luna', 'Felino', 'Siamés', '2 años', '4.2 kg', 'Pollo', '2027-01-15');

INSERT INTO Citas (mascota, responsable, telefono_principal, telefono_secundario, fecha, hora, servicio, empleado_asignado, dejo_ine, servicio_pagado, estado) VALUES
('Max', 'Melina Gálvez', '9981234567', '9987654321', '2026-12-05', '10:00', 'Consulta General', 'Dra. Sofía Ruiz', 1, 1, 'confirmada'),
('Luna', 'Melina Gálvez', '9981234567', NULL, '2026-12-05', '11:30', 'Vacunación', 'Dr. Luis Torres', 0, 0, 'pendiente');

INSERT INTO Productos (nombre, categoria, precio_venta, stock) VALUES
('Croquetas Adulto Premium 5kg', 'Alimento', 580.00, 15),
('Pipeta Antipulgas Perro Mediano', 'Medicamento', 240.00, 20),
('Shampoo Hipoalergénico Avena', 'Higiene', 185.00, 10),
('Juguete Cuerda Dental', 'Accesorios', 95.00, 8);