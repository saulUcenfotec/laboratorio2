package ac.cr.cenfotec.laboratorio.service;

import ac.cr.cenfotec.laboratorio.models.Prestamo;

import java.util.List;

public interface IPrestamoService {

    Prestamo registrarPrestamo(String cedula, Long libroId);

    Prestamo devolverPrestamo(Long prestamoId);

    List<Prestamo> listarTodos();

    List<Prestamo> prestamosActivosPorUsuario(String cedula);

    List<Prestamo> prestamosActivosPorLibro(Long libroId);
}
