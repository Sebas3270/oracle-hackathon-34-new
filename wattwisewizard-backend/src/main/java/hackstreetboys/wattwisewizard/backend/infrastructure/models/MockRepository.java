package hackstreetboys.wattwisewizard.backend.infrastructure.models;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import hackstreetboys.wattwisewizard.backend.domain.entities.SolarResponse;
import hackstreetboys.wattwisewizard.backend.domain.entities.User;
import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class MockRepository {
    private static int userId = 0;
    private List<UserModel> users = new ArrayList<>();

    private static int savingResponseId = 0;
    private List<SolarResponseModel> solarResponses = new ArrayList<>();

    public MockRepository(){
        User user = new User();
        user.setFirstName("John");
        user.setLastName("Doe");
        user.setEmail("test@oracle.com");
        
        addUser(user, "password");
    }

    public User addUser(User user, String password){
        UserModel userModel = new UserModel();
        userModel.setId(++userId);
        userModel.setFirstName(user.getFirstName());
        userModel.setLastName(user.getLastName());
        userModel.setEmail(user.getEmail());
        userModel.setPassword(password);
        users.add(userModel);

        user.setId(userModel.getId());
        return user;
    };

    public User getUserByEmail(String email, String password){
        return users.stream()
            .filter(t -> t.getEmail().equalsIgnoreCase(email) && t.getPassword().equals(password))
            .map(t -> userModelToEntity(t))
            .findFirst()
            .orElse(null);
    }

    public SolarResponse getSolarResponseById(int solarResponseId){
        return solarResponses.stream()
            .filter(t -> t.getId() == solarResponseId)
            .map(t -> solarResponseModelToEntity(t))
            .findFirst()
            .orElse(null);
    }

    public SolarResponse addSolarResponse(SolarResponse solarResponse, int userId){
        SolarResponseModel solarResponseModel = new SolarResponseModel();
        solarResponseModel.setId(++savingResponseId);
        solarResponseModel.setCo2ReductionTonsYear(solarResponse.getCo2ReductionTonsYear());
        solarResponseModel.setEstimatedSavingsUsdYear(solarResponse.getEstimatedSavingsUsdYear());
        solarResponseModel.setSolarPotentialKwhYear(solarResponse.getSolarPotentialKwhYear());
        solarResponseModel.setTemperature(solarResponse.getTemperature());
        solarResponseModel.setAddress(solarResponse.getAddress());
        
        solarResponseModel.setUserId(userId);
        solarResponseModel.setCreationDate(getFormattedCurrentDate());
        solarResponses.add(solarResponseModel);

        solarResponse.setId(solarResponseModel.getId());
        solarResponse.setCreationDate(solarResponseModel.getCreationDate());
        return solarResponse;
    }

    public boolean deleteSavedResponse(int solarRepsonseId){
        return solarResponses.removeIf(t -> t.getId() == solarRepsonseId);
    }

    public List<SolarResponse> getSolarResponsesByUserId(int userId){
        return solarResponses.stream()
            .filter(t -> t.getUserId() == userId)
            .map(t -> solarResponseModelToEntity(t))
            .toList();
    }

    private SolarResponse solarResponseModelToEntity(SolarResponseModel solarResponseModel){
        SolarResponse solarResponse = new SolarResponse();
        solarResponse.setCo2ReductionTonsYear(solarResponseModel.getCo2ReductionTonsYear());
        solarResponse.setEstimatedSavingsUsdYear(solarResponseModel.getEstimatedSavingsUsdYear());
        solarResponse.setCreationDate(solarResponseModel.getCreationDate());
        solarResponse.setSolarPotentialKwhYear(solarResponseModel.getSolarPotentialKwhYear());
        solarResponse.setTemperature(solarResponseModel.getTemperature());
        solarResponse.setAddress(solarResponseModel.getAddress());
        solarResponse.setId(solarResponseModel.getId());
        return solarResponse;
    }

    private User userModelToEntity(UserModel userModel){
        User user = new User();
        user.setId(userModel.getId());
        user.setFirstName(userModel.getFirstName());
        user.setLastName(userModel.getLastName());
        user.setEmail(userModel.getEmail());
        return user;
    }

    private String getFormattedCurrentDate(){
        LocalDate currentDate = LocalDate.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        return currentDate.format(formatter);
    }
}
