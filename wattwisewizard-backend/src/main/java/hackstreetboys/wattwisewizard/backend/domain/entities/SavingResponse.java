package hackstreetboys.wattwisewizard.backend.domain.entities;

public class SavingResponse {
    
    private int id;
    private String portentialSavings;
    private String carbonEmissionImpact;
    private String address;
    private String creationDate;

    public String getPortentialSavings() {
        return portentialSavings;
    }
    public void setPortentialSavings(String portentialSavings) {
        this.portentialSavings = portentialSavings;
    }
    public String getCarbonEmissionImpact() {
        return carbonEmissionImpact;
    }
    public void setCarbonEmissionImpact(String carbonEmissionImpact) {
        this.carbonEmissionImpact = carbonEmissionImpact;
    }
    public String getAddress() {
        return address;
    }
    public void setAddress(String address) {
        this.address = address;
    }
    public String getCreationDate() {
        return creationDate;
    }
    public void setCreationDate(String creationDate) {
        this.creationDate = creationDate;
    }
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    
    
}
