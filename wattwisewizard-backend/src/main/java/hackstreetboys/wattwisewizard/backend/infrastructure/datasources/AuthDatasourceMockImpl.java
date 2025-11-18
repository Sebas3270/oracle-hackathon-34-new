package hackstreetboys.wattwisewizard.backend.infrastructure.datasources;

import java.util.ArrayList;
import java.util.List;

import hackstreetboys.wattwisewizard.backend.domain.datasources.AuthDatasource;
import hackstreetboys.wattwisewizard.backend.domain.dtos.CreateUserDto;
import hackstreetboys.wattwisewizard.backend.domain.dtos.LogInDto;
import hackstreetboys.wattwisewizard.backend.domain.entities.SolarResponse;
import hackstreetboys.wattwisewizard.backend.domain.entities.User;
import hackstreetboys.wattwisewizard.backend.infrastructure.models.MockRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

@ApplicationScoped
public class AuthDatasourceMockImpl extends AuthDatasource {

    @Inject
    private MockRepository mockRepository;

    @Override
    public User logIn(LogInDto logInDto) throws Exception {
        
        User user = mockRepository.getUserByEmail(logInDto.getEmail(), logInDto.getPassword());
        if(user == null){
            throw new Exception("Invalid credentials");
        }

        return user;
    }

    @Override
    public User register(CreateUserDto createUserDto) throws Exception {
        User newUser = new User();
        newUser.setEmail(createUserDto.getEmail());
        newUser.setFirstName(createUserDto.getFirstName());
        newUser.setLastName(createUserDto.getLastName());
        
        newUser = mockRepository.addUser(newUser, createUserDto.getPassword());

        return newUser;
    }

    @Override
    public List<SolarResponse> getSavedAdressesByUser(int userId) throws Exception {
        return mockRepository.getSolarResponsesByUserId(userId);
    }

}
