package ac.cr.cenfotec.laboratorio.service;

import ac.cr.cenfotec.laboratorio.models.Libro;
import ac.cr.cenfotec.laboratorio.repositorios.LibroRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LibroService implements ILibroService {

    private final LibroRepository libroRepository;

    public LibroService(LibroRepository libroRepository) {
        this.libroRepository = libroRepository;
    }

    @Override
    public List<Libro> listarTodos() {
        return libroRepository.findAll();
    }

    @Override
    public Libro obtenerPorId(Long id) {
        return libroRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Libro no encontrado"));
    }

    @Override
    public Libro crear(Libro libro) {
        return libroRepository.save(libro);
    }

    @Override
    public Libro actualizar(Long id, Libro libroActualizado) {

        Libro libro = obtenerPorId(id);

        libro.setTitulo(libroActualizado.getTitulo());
        libro.setAutor(libroActualizado.getAutor());
        libro.setIsbn(libroActualizado.getIsbn());
        libro.setCantidadDisponible(libroActualizado.getCantidadDisponible());
        libro.setCategoria(libroActualizado.getCategoria());

        return libroRepository.save(libro);
    }

    @Override
    public Libro actualizarStock(Long id, Integer cantidad) {

        Libro libro = obtenerPorId(id);
        libro.setCantidadDisponible(cantidad);

        return libroRepository.save(libro);
    }

    @Override
    public List<Libro> buscarPorTitulo(String titulo) {
        return libroRepository.findByTituloContainingIgnoreCase(titulo);
    }
}
