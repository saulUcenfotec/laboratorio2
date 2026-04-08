package ac.cr.cenfotec.laboratorio.service;

import ac.cr.cenfotec.laboratorio.models.Rol;
import ac.cr.cenfotec.laboratorio.models.Usuario;
import ac.cr.cenfotec.laboratorio.repositorios.UsuarioRepository;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService implements IUsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public Usuario registrarUsuario(Usuario usuario) {

        if (usuarioRepository.findByCedula(usuario.getCedula()).isPresent()) {
            throw new RuntimeException("La cédula ya está registrada");
        }

        usuario.setRol(Rol.USER); // rol por defecto
        return usuarioRepository.save(usuario);
    }

    @Override
    public Usuario buscarPorCedula(String cedula) {
        return usuarioRepository.findByCedula(cedula)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    @Override
    public java.util.List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }
}
