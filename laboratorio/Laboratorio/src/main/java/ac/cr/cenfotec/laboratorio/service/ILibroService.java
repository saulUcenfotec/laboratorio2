package ac.cr.cenfotec.laboratorio.service;

import ac.cr.cenfotec.laboratorio.models.Libro;

import java.util.List;

public interface ILibroService {

    List<Libro> listarTodos();

    Libro obtenerPorId(Long id);

    Libro crear(Libro libro);

    Libro actualizar(Long id, Libro libro);

    Libro actualizarStock(Long id, Integer cantidad);

    List<Libro> buscarPorTitulo(String titulo);
}
