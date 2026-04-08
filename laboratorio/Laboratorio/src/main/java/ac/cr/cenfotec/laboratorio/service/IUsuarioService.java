package ac.cr.cenfotec.laboratorio.service;

import ac.cr.cenfotec.laboratorio.models.Usuario;

public interface IUsuarioService {

    Usuario registrarUsuario(Usuario usuario);

    Usuario buscarPorCedula(String cedula);

    java.util.List<Usuario> listarTodos();
}
