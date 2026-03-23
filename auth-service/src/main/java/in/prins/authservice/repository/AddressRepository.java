package in.prins.authservice.repository;

import in.prins.authservice.entity.AddressEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AddressRepository extends MongoRepository<AddressEntity, String> {
    List<AddressEntity> findByUserId(String userId);
}
