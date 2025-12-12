package mx.uam.inventario.services;

import java.util.List;

import org.springframework.stereotype.Service;

import mx.uam.inventario.entity.Producto;
import mx.uam.inventario.repository.ProductoRepository;

@Service
public class ProductoServices {

    private final ProductoRepository productoRepository;

    public ProductoServices(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public List<Producto> findAll() {
        return productoRepository.findAll();
    }

    public Producto save(Producto producto) {
        return productoRepository.save(producto);
    }

    public Producto findById(int id) {
        return productoRepository.findById(id).orElse(null);
    }

    public void delete(int id) {
        productoRepository.deleteById(id);
    }
    
    public Producto update(int id, Producto producto) {
    Producto existente = findById(id);
    if (existente != null) {
        existente.setNombre(producto.getNombre());
        existente.setDescripcion(producto.getDescripcion());
        existente.setPrecio(producto.getPrecio());
        existente.setStockActual(producto.getStockActual());
        existente.setCategoria(producto.getCategoria());
        return productoRepository.save(existente);
    }
    return null;
}
}
