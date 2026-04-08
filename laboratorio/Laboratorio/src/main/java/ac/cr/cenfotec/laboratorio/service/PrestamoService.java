package ac.cr.cenfotec.laboratorio.service;

import ac.cr.cenfotec.laboratorio.exceptions.BadRequestException;
import ac.cr.cenfotec.laboratorio.exceptions.NotFoundException;
import ac.cr.cenfotec.laboratorio.models.EstadoPrestamo;
import ac.cr.cenfotec.laboratorio.models.Libro;
import ac.cr.cenfotec.laboratorio.models.Prestamo;
import ac.cr.cenfotec.laboratorio.models.Usuario;
import ac.cr.cenfotec.laboratorio.repositorios.LibroRepository;
import ac.cr.cenfotec.laboratorio.repositorios.PrestamoRepository;
import ac.cr.cenfotec.laboratorio.repositorios.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class PrestamoService implements IPrestamoService {

    private final PrestamoRepository prestamoRepository;
    private final UsuarioRepository usuarioRepository;
    private final LibroRepository libroRepository;

    // Inyeccion cruzada necesaria porque el prestamo
    // necesita validar usuario y libro antes de crearse.
    public PrestamoService(PrestamoRepository prestamoRepository,
                           UsuarioRepository usuarioRepository,
                           LibroRepository libroRepository) {
        this.prestamoRepository = prestamoRepository;
        this.usuarioRepository = usuarioRepository;
        this.libroRepository = libroRepository;
    }

    @Override
    public Prestamo registrarPrestamo(String cedula, Long libroId) {

        Usuario usuario = usuarioRepository.findByCedula(cedula)
                .orElseThrow(() -> new NotFoundException("Usuario no encontrado"));

        Libro libro = libroRepository.findById(libroId)
                .orElseThrow(() -> new NotFoundException("Libro no encontrado"));

        // Regla 1: stock disponible
        if (libro.getCantidadDisponible() <= 0) {
            throw new BadRequestException("No hay stock disponible");
        }

        // Regla 2: maximo 3 prestamos activos
        List<Prestamo> activos = prestamoRepository
                .findByUsuarioCedulaAndEstado(cedula, EstadoPrestamo.ACTIVO);

        if (activos.size() >= 3) {
            throw new BadRequestException("El usuario ya tiene 3 prestamos activos");
        }

        // Crear prestamo
        Prestamo prestamo = new Prestamo();
        prestamo.setUsuario(usuario);
        prestamo.setLibro(libro);
        prestamo.setFechaPrestamo(LocalDate.now());
        prestamo.setEstado(EstadoPrestamo.ACTIVO);

        // Decrementar stock
        libro.setCantidadDisponible(libro.getCantidadDisponible() - 1);
        libroRepository.save(libro);

        return prestamoRepository.save(prestamo);
    }

    @Override
    public Prestamo devolverPrestamo(Long prestamoId) {

        Prestamo prestamo = prestamoRepository.findById(prestamoId)
                .orElseThrow(() -> new NotFoundException("Prestamo no encontrado"));

        if (prestamo.getEstado() == EstadoPrestamo.DEVUELTO) {
            throw new BadRequestException("El prestamo ya fue devuelto");
        }

        prestamo.setEstado(EstadoPrestamo.DEVUELTO);
        prestamo.setFechaDevolucion(LocalDate.now());

        Libro libro = prestamo.getLibro();
        libro.setCantidadDisponible(libro.getCantidadDisponible() + 1);

        libroRepository.save(libro);

        return prestamoRepository.save(prestamo);
    }

    @Override
    public List<Prestamo> listarTodos() {
        return prestamoRepository.findAll();
    }

    @Override
    public List<Prestamo> prestamosActivosPorUsuario(String cedula) {
        return prestamoRepository
                .findByUsuarioCedulaAndEstado(cedula, EstadoPrestamo.ACTIVO);
    }

    @Override
    public List<Prestamo> prestamosActivosPorLibro(Long libroId) {
        return prestamoRepository
                .findByLibroIdAndEstado(libroId, EstadoPrestamo.ACTIVO);
    }
}
