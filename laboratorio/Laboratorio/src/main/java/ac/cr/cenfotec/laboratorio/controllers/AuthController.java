package ac.cr.cenfotec.laboratorio.controllers;

import ac.cr.cenfotec.laboratorio.models.Usuario;
import ac.cr.cenfotec.laboratorio.service.UsuarioService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UsuarioService usuarioService;

    public AuthController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @PostMapping("/registro")
    public ResponseEntity<?> registrar(@RequestBody Usuario usuario) {
        System.out.println("Entra a la funcion");
        try {
            Usuario nuevo = usuarioService.registrarUsuario(usuario);
            System.out.println("ENTRÓ AL REGISTER");
            System.out.println(nuevo.getNombre());
            return ResponseEntity.status(HttpStatus.CREATED).body(nuevo);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(e.getMessage());
        }
    }
}
