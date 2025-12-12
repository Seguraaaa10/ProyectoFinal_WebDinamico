package mx.uam.inventario.controllers;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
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
import mx.uam.inventario.entity.Categoria;
import mx.uam.inventario.services.CategoriaServices;

@RestController
@RequestMapping("/categoria")
@CrossOrigin("*")
@Tag(name = "Categorías", description = "API para gestión de categorías")
public class CategoriaController {

    private final CategoriaServices categoriaServices;

    public CategoriaController(CategoriaServices categoriaServices) {
        this.categoriaServices = categoriaServices;
    }

    @GetMapping
    @Operation(summary = "Listar todas las categorías")
    public ResponseEntity<List<Categoria>> getAll() {
        return ResponseEntity.ok(categoriaServices.findAll());
    }

    @GetMapping("/page")
    @Operation(summary = "Listar categorías con paginación")
    public ResponseEntity<Page<Categoria>> getPage(Pageable pageable) {
        return ResponseEntity.ok(categoriaServices.findAllPage(pageable));
    }

    @PostMapping
    @Operation(summary = "Crear nueva categoría")
    public ResponseEntity<Categoria> save(@RequestBody Categoria categoria) {
        return ResponseEntity.ok(categoriaServices.save(categoria));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar categoría por ID")
    public ResponseEntity<Categoria> getById(@PathVariable long id) {
        Categoria categoria = categoriaServices.findById(id);
        if (categoria == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(categoria);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar categoría existente")
    public ResponseEntity<Categoria> update(@PathVariable long id, @RequestBody Categoria categoria) {
        Categoria actualizado = categoriaServices.update(id, categoria);
        if (actualizado == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(actualizado);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar categoría")
    public ResponseEntity<Void> delete(@PathVariable long id) {
        categoriaServices.delete(id);
        return ResponseEntity.noContent().build();
    }
}
