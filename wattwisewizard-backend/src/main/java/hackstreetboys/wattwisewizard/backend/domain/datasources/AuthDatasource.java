package hackstreetboys.wattwisewizard.backend.domain.datasources;

import java.util.List;

import hackstreetboys.wattwisewizard.backend.domain.dtos.CreateUserDto;
import hackstreetboys.wattwisewizard.backend.domain.dtos.LogInDto;
import hackstreetboys.wattwisewizard.backend.domain.entities.SolarResponse;
import hackstreetboys.wattwisewizard.backend.domain.entities.User;

public abstract class AuthDatasource {
    public abstract User logIn(LogInDto logInDto) throws Exception;
    public abstract User register(CreateUserDto createUserDto) throws Exception;
    public abstract List<SolarResponse> getSavedAdressesByUser(int userId) throws Exception;
}
