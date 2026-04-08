package ac.cr.cenfotec.laboratorio.repositorios;

import ac.cr.cenfotec.laboratorio.models.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByCedula(String cedula);
}
