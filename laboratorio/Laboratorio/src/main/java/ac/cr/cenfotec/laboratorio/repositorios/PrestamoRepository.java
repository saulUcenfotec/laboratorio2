package ac.cr.cenfotec.laboratorio.repositorios;

import ac.cr.cenfotec.laboratorio.models.Prestamo;
import ac.cr.cenfotec.laboratorio.models.EstadoPrestamo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PrestamoRepository extends JpaRepository<Prestamo, Long> {

    List<Prestamo> findByUsuarioCedulaAndEstado(String cedula, EstadoPrestamo estado);

    List<Prestamo> findByLibroIdAndEstado(Long libroId, EstadoPrestamo estado);
}