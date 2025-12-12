package mx.uam.inventario.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mx.uam.inventario.entity.Stock;

public interface StockRepository extends JpaRepository<Stock, Integer> {
}
