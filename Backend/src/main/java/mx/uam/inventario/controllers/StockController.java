package mx.uam.inventario.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import mx.uam.inventario.entity.Stock;
import mx.uam.inventario.services.StockServices;

@RestController
@RequestMapping("/stock")
@CrossOrigin("*")
@Tag(name = "Stock", description = "API para gestión de movimientos de stock")
public class StockController {

    private final StockServices stockServices;

    public StockController(StockServices stockServices) {
        this.stockServices = stockServices;
    }

    @GetMapping
    @Operation(summary = "Listar todos los movimientos de stock")
    public List<Stock> getAll() {
        return stockServices.findAll();
    }

    @PostMapping
    @Operation(summary = "Registrar nuevo movimiento de stock (actualiza automáticamente el stock del producto)")
    public Stock save(@RequestBody Stock stock) {
        return stockServices.save(stock);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar movimiento de stock por ID")
    public Stock getById(@PathVariable int id) {
        return stockServices.findById(id);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar movimiento de stock")
    public void delete(@PathVariable int id) {
        stockServices.delete(id);
    }
}
