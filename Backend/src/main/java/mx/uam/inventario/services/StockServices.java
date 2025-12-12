package mx.uam.inventario.services;

import java.util.List;

import org.springframework.stereotype.Service;

import mx.uam.inventario.entity.Producto;
import mx.uam.inventario.entity.Stock;
import mx.uam.inventario.repository.ProductoRepository;
import mx.uam.inventario.repository.StockRepository;

@Service
public class StockServices {

    private final StockRepository stockRepository;
    private final ProductoRepository productoRepository;

    public StockServices(StockRepository stockRepository, ProductoRepository productoRepository) {
        this.stockRepository = stockRepository;
        this.productoRepository = productoRepository;
    }

    public List<Stock> findAll() {
        return stockRepository.findAll();
    }

    public Stock save(Stock stock) {
        Producto producto = stock.getProducto();
        
        if (producto != null && producto.getId() != null) {
            Producto productoExistente = productoRepository.findById(producto.getId().intValue()).orElse(null);
            
            if (productoExistente != null) {
                if ("COMPRA".equals(stock.getTipo())) {
                    productoExistente.setStockActual(productoExistente.getStockActual() + stock.getCantidad());
                } else if ("VENTA".equals(stock.getTipo())) {
                    productoExistente.setStockActual(productoExistente.getStockActual() - stock.getCantidad());
                }
                productoRepository.save(productoExistente);
            }
        }
        
        return stockRepository.save(stock);
    }

    public Stock findById(int id) {
        return stockRepository.findById(id).orElse(null);
    }

    public void delete(int id) {
        stockRepository.deleteById(id);
    }
}