package in.prins.orderservice.kafka;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderKafkaProducer {

    private final KafkaTemplate<String, OrderEvent> kafkaTemplate;

    public void publishOrderEvent(OrderEvent event) {
        log.info("Publishing order event to Kafka: orderId={}, userId={}",
                event.getOrderId(), event.getUserId());
        kafkaTemplate.send(KafkaTopicConfig.ORDER_TOPIC, event.getOrderId(), event);
        log.info("Order event published successfully to topic: {}", KafkaTopicConfig.ORDER_TOPIC);
    }
}
