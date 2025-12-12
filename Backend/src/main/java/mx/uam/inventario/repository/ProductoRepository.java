package mx.uam.inventario.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mx.uam.inventario.entity.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Integer> {
}

