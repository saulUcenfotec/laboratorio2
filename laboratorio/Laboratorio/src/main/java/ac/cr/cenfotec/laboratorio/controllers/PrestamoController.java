package ac.cr.cenfotec.laboratorio.controllers;

import ac.cr.cenfotec.laboratorio.dto.PrestamoRequest;
import ac.cr.cenfotec.laboratorio.exceptions.BadRequestException;
import ac.cr.cenfotec.laboratorio.exceptions.NotFoundException;
import ac.cr.cenfotec.laboratorio.models.Prestamo;
import ac.cr.cenfotec.laboratorio.service.PrestamoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/prestamos")
public class PrestamoController {

    private final PrestamoService prestamoService;

    public PrestamoController(PrestamoService prestamoService) {
        this.prestamoService = prestamoService;
    }

    // GET /api/v1/prestamos
    @GetMapping
    public List<Prestamo> listarTodos() {
        return prestamoService.listarTodos();
    }

    // GET /api/v1/prestamos/usuario/{cedula}
    @GetMapping("/usuario/{cedula}")
    public List<Prestamo> prestamosActivos(@PathVariable String cedula) {
        return prestamoService.prestamosActivosPorUsuario(cedula);
    }

    // GET /api/v1/prestamos/libro/{id}
    @GetMapping("/libro/{id}")
    public List<Prestamo> prestamosActivosPorLibro(@PathVariable Long id) {
        return prestamoService.prestamosActivosPorLibro(id);
    }

    // POST /api/v1/prestamos
    @PostMapping
    public ResponseEntity<?> registrarPrestamo(@RequestBody PrestamoRequest request) {
        if (request == null || request.getCedula() == null || request.getCedula().isBlank()
                || request.getLibroId() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Cedula y libroId son requeridos");
        }

        try {
            Prestamo prestamo = prestamoService
                    .registrarPrestamo(request.getCedula(), request.getLibroId());
            return ResponseEntity.status(HttpStatus.CREATED).body(prestamo);
        } catch (NotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        } catch (BadRequestException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());
        }
    }

    // PATCH /api/v1/prestamos/{id}/devolver
    @PatchMapping("/{id}/devolver")
    public ResponseEntity<?> devolver(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(prestamoService.devolverPrestamo(id));
        } catch (NotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        } catch (BadRequestException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());
        }
    }
}
