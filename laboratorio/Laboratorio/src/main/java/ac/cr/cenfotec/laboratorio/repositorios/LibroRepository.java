package ac.cr.cenfotec.laboratorio.repositorios;

import ac.cr.cenfotec.laboratorio.models.Categoria;
import ac.cr.cenfotec.laboratorio.models.Libro;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LibroRepository extends JpaRepository<Libro, Long> {

    List<Libro> findByCategoria(Categoria categoria);

    List<Libro> findByTituloContainingIgnoreCase(String titulo);
}
