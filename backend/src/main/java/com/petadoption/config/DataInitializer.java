package com.petadoption.config;

import com.petadoption.model.Pet;
import com.petadoption.repository.PetRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(PetRepository petRepository) {
        return args -> {
            // Check if we already have pets in the database
            if (petRepository.count() == 0) {
                // Create sample pets
                Pet dog1 = new Pet();
                dog1.setName("Max");
                dog1.setType("dog");
                dog1.setBreed("Golden Retriever");
                dog1.setAge(3);
                dog1.setGender("Male");
                dog1.setDescription("Max is a friendly and energetic Golden Retriever who loves to play fetch and go for long walks.");
                dog1.setImageUrls(Arrays.asList("https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"));
                dog1.setStatus("Available");

                Pet dog2 = new Pet();
                dog2.setName("Bella");
                dog2.setType("dog");
                dog2.setBreed("Labrador");
                dog2.setAge(2);
                dog2.setGender("Female");
                dog2.setDescription("Bella is a sweet and gentle Labrador who enjoys cuddling and playing with toys.");
                dog2.setImageUrls(Arrays.asList("https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"));
                dog2.setStatus("Available");

                Pet cat1 = new Pet();
                cat1.setName("Oliver");
                cat1.setType("cat");
                cat1.setBreed("Siamese");
                cat1.setAge(1);
                cat1.setGender("Male");
                cat1.setDescription("Oliver is a curious and playful Siamese cat who loves to explore and chase toys.");
                cat1.setImageUrls(Arrays.asList("https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"));
                cat1.setStatus("Available");

                Pet cat2 = new Pet();
                cat2.setName("Luna");
                cat2.setType("cat");
                cat2.setBreed("Maine Coon");
                cat2.setAge(4);
                cat2.setGender("Female");
                cat2.setDescription("Luna is a majestic Maine Coon with a fluffy coat and gentle personality. She enjoys lounging in sunny spots.");
                cat2.setImageUrls(Arrays.asList("https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"));
                cat2.setStatus("Available");

                // Save all pets to the database
                List<Pet> pets = Arrays.asList(dog1, dog2, cat1, cat2);
                petRepository.saveAll(pets);
                
                System.out.println("Sample pet data has been initialized!");
            }
        };
    }
}