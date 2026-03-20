package in.bushansirgur.foodiesapi;

import in.bushansirgur.foodiesapi.repository.RestaurantRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class FoodiesapiApplication {

	public static void main(String[] args) {
		SpringApplication.run(FoodiesapiApplication.class, args);
	}

	@Bean
	public CommandLineRunner setupDefaultPasswords(RestaurantRepository repository, PasswordEncoder passwordEncoder) {
		return args -> {
			String defaultPassword = passwordEncoder.encode("12345");
			repository.findAll().forEach(restaurant -> {
				// Only update if password is missing or we want to force all to 12345
				restaurant.setPassword(defaultPassword);
				repository.save(restaurant);
			});
			System.out.println("Default passwords set to '12345' for all restaurants.");
		};
	}

}
