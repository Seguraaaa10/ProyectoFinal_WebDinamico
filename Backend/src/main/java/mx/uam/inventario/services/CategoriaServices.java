package mx.uam.inventario.services;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import mx.uam.inventario.entity.Categoria;
import mx.uam.inventario.repository.CategoriaRepository;

@Service
public class CategoriaServices {

    private final CategoriaRepository categoriaRepository;

    public CategoriaServices(CategoriaRepository categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    @Transactional(readOnly = true)
    public List<Categoria> findAll() {
        return categoriaRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Page<Categoria> findAllPage(Pageable pageable) {
        return categoriaRepository.findAll(pageable);
    }

    @Transactional
    public Categoria save(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    @Transactional(readOnly = true)
    public Categoria findById(long id) {
        return categoriaRepository.findById(id).orElse(null);
    }

    @Transactional
    public Categoria update(long id, Categoria categoria) {
        Categoria existente = findById(id);
        if (existente == null) {
            return null;
        }

        existente.setNombre(categoria.getNombre());
        existente.setDescripcion(categoria.getDescripcion());

        return categoriaRepository.save(existente);
    }

    @Transactional
    public void delete(long id) {
        categoriaRepository.deleteById(id);
    }
}
