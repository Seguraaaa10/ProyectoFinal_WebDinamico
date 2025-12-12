package mx.uam.inventario.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import mx.uam.inventario.entity.Producto;
import mx.uam.inventario.services.ProductoServices;

@RestController
@RequestMapping("/producto")
@CrossOrigin("*")
@Tag(name = "Productos", description = "API para gestión de productos")
public class ProductoController {

    private final ProductoServices productoServices;

    public ProductoController(ProductoServices productoServices) {
        this.productoServices = productoServices;
    }

    @GetMapping
    @Operation(summary = "Listar todos los productos")
    public List<Producto> getAll() {
        return productoServices.findAll();
    }

    @PostMapping
    @Operation(summary = "Crear nuevo producto")
    public Producto save(@RequestBody Producto producto) {
        return productoServices.save(producto);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar producto por ID")
    public Producto getById(@PathVariable int id) {
        return productoServices.findById(id);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar producto existente")
    public ResponseEntity<Producto> update(@PathVariable int id, @RequestBody Producto producto) {
        Producto actualizado = productoServices.update(id, producto);
        if (actualizado == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(actualizado);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar producto")
    public void delete(@PathVariable int id) {
        productoServices.delete(id);
    }
}