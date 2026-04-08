package ac.cr.cenfotec.laboratorio.dto;

public class PrestamoRequest {

    private String cedula;
    private Long libroId;

    public String getCedula() {
        return cedula;
    }

    public void setCedula(String cedula) {
        this.cedula = cedula;
    }

    public Long getLibroId() {
        return libroId;
    }

    public void setLibroId(Long libroId) {
        this.libroId = libroId;
    }
}
