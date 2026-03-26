package in.prins.restaurantservice.kafka;

import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class OrderKafkaConsumer {

    @KafkaListener(
        topics = "click_basket_orders",
        groupId = "restaurant-service-group"
    )
    public void consumeOrderEvent(OrderEvent event) {
        log.info("=== NEW ORDER RECEIVED via Kafka ===");
        log.info("Order ID    : {}", event.getOrderId());
        log.info("RestaurantID: {}", event.getRestaurantId());
        log.info("Rest. Name  : {}", event.getRestaurantName());
        log.info("Order Date  : {}", event.getOrderDate());
        log.info("Customer    : {}", event.getEmail());
        log.info("Amount      : ₹{}", event.getAmount());
        log.info("Address     : {}", event.getUserAddress());
        log.info("Items       : {}", event.getOrderedItems());
        log.info("Status      : {}", event.getOrderStatus());
        log.info("===================================");

        // TODO: In future, send push notification to restaurant owner
        // TODO: Update restaurant's order queue
    }
}
