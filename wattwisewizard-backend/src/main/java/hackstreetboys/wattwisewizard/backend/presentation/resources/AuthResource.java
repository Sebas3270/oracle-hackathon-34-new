package hackstreetboys.wattwisewizard.backend.presentation.resources;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.List;

import javax.sql.DataSource;

import hackstreetboys.wattwisewizard.backend.domain.datasources.AuthDatasource;
import hackstreetboys.wattwisewizard.backend.domain.dtos.CreateUserDto;
import hackstreetboys.wattwisewizard.backend.domain.dtos.LogInDto;
import hackstreetboys.wattwisewizard.backend.domain.entities.SolarResponse;
import hackstreetboys.wattwisewizard.backend.domain.entities.User;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/auth")
public class AuthResource {

    @Inject
    DataSource main;

    private final AuthDatasource authDatasource;

    @Inject
    public AuthResource(AuthDatasource authDatasource){
        this.authDatasource = authDatasource;
    }
    
    @POST
    @Path("/login")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response login(LogInDto logInDto){
        try {
            User user = authDatasource.logIn(logInDto);
            return Response.ok(user).build();
        } catch (Exception e) {
            return Response.serverError()
                    .entity("Error logging user: " + e.getMessage())
                    .build();
        }
    }

    @POST
    @Path("/register")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response register(CreateUserDto createUserDto){
        try {
            User user = authDatasource.register(createUserDto);
            return Response.ok(user).build();
        } catch (Exception e) {
            return Response.serverError()
                    .entity("Error logging user: " + e.getMessage())
                    .build();
        }
    }

    @GET
    @Path("get-user-addresses/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response register(@PathParam("id") String id){
        try {
            List<SolarResponse> user = authDatasource.getSavedAdressesByUser(Integer.parseInt(id));
            return Response.ok(user).build();
        } catch (Exception e) {
            return Response.serverError()
                    .entity("Error logging user: " + e.getMessage())
                    .build();
        }
    }


    // @GET
    // @Path("/test-db")
    // @Produces(MediaType.TEXT_PLAIN)
    // public String testDB(){
    //     try (Connection conn = main.getConnection()) {
    //         System.out.println("Conexión OK: " + conn.getMetaData().getDatabaseProductName());
    //         return "Funciono";
    //     } catch (Exception e) {
    //         e.printStackTrace();
    //         return "No Funciono";
    //     }

    // }

}
