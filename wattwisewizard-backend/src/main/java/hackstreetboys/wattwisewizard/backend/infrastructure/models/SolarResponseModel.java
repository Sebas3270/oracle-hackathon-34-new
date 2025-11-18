package hackstreetboys.wattwisewizard.backend.infrastructure.models;

public class SolarResponseModel {
    
    private int id;
    private double temperature;
    private double solarPotentialKwhYear;
    private double estimatedSavingsUsdYear;
    private double co2ReductionTonsYear;
    private String creationDate;
    private String address;
    public String getAddress() {
        return address;
    }
    public void setAddress(String address) {
        this.address = address;
    }
    private int userId;
    
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public double getTemperature() {
        return temperature;
    }
    public void setTemperature(double temperature) {
        this.temperature = temperature;
    }
    public double getSolarPotentialKwhYear() {
        return solarPotentialKwhYear;
    }
    public void setSolarPotentialKwhYear(double solarPotentialKwhYear) {
        this.solarPotentialKwhYear = solarPotentialKwhYear;
    }
    public double getEstimatedSavingsUsdYear() {
        return estimatedSavingsUsdYear;
    }
    public void setEstimatedSavingsUsdYear(double estimatedSavingsUsdYear) {
        this.estimatedSavingsUsdYear = estimatedSavingsUsdYear;
    }
    public double getCo2ReductionTonsYear() {
        return co2ReductionTonsYear;
    }
    public void setCo2ReductionTonsYear(double co2ReductionTonsYear) {
        this.co2ReductionTonsYear = co2ReductionTonsYear;
    }
    public String getCreationDate() {
        return creationDate;
    }
    public void setCreationDate(String creationDate) {
        this.creationDate = creationDate;
    }
    public int getUserId() {
        return userId;
    }
    public void setUserId(int userId) {
        this.userId = userId;
    }

    

    

}
