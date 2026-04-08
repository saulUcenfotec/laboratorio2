package ac.cr.cenfotec.laboratorio.controllers;

import ac.cr.cenfotec.laboratorio.models.Libro;
import ac.cr.cenfotec.laboratorio.service.LibroService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/libros")
public class LibroController {

    private final LibroService libroService;

    public LibroController(LibroService libroService) {
        this.libroService = libroService;
    }

    // GET /api/v1/libros
    @GetMapping
    public List<Libro> listarTodos() {
        return libroService.listarTodos();
    }

    // GET /api/v1/libros/{id}
    @GetMapping("/{id}")
    public Libro obtenerPorId(@PathVariable Long id) {
        return libroService.obtenerPorId(id);
    }

    // GET /api/v1/libros/buscar?titulo=xxx
    @GetMapping("/buscar")
    public List<Libro> buscarPorTitulo(@RequestParam String titulo) {
        return libroService.buscarPorTitulo(titulo);
    }

    // POST /api/v1/libros
    @PostMapping
    public ResponseEntity<Libro> crear(@RequestBody Libro libro) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(libroService.crear(libro));
    }

    // PUT /api/v1/libros/{id}
    @PutMapping("/{id}")
    public Libro actualizar(@PathVariable Long id,
                            @RequestBody Libro libro) {
        return libroService.actualizar(id, libro);
    }

    // PATCH /api/v1/libros/{id}/stock
    @PatchMapping("/{id}/stock")
    public Libro actualizarStock(@PathVariable Long id,
                                 @RequestParam Integer cantidad) {
        return libroService.actualizarStock(id, cantidad);
    }
}