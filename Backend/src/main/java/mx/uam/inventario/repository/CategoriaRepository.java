package mx.uam.inventario.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mx.uam.inventario.entity.Categoria;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
}
