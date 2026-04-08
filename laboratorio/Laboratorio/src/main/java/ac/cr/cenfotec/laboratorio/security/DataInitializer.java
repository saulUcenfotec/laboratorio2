package ac.cr.cenfotec.laboratorio.security;

import ac.cr.cenfotec.laboratorio.models.Rol;
import ac.cr.cenfotec.laboratorio.models.Usuario;
import ac.cr.cenfotec.laboratorio.repositorios.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;

    public DataInitializer(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public void run(String... args) {

        if (usuarioRepository.findByCedula("0000000000").isEmpty()) {

            Usuario admin = new Usuario();
            admin.setNombre("Administrador");
            admin.setCedula("0000000000");
            admin.setEmail("admin@biblioteca.com");
            admin.setPassword("admin123");
            admin.setRol(Rol.ADMIN);

            usuarioRepository.save(admin);
        }
    }
}
