package in.bushansirgur.foodiesapi.repository;

import in.bushansirgur.foodiesapi.entity.AddressEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AddressRepository extends MongoRepository<AddressEntity, String> {

    List<AddressEntity> findByUserId(String userId);

    void deleteByUserId(String userId);
}
