package com.klef.fsad.exam.service;

import com.klef.fsad.exam.model.Delivery;
import com.klef.fsad.exam.repository.DeliveryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class DeliveryService {

    @Autowired
    private DeliveryRepository deliveryRepository;

    public Delivery addDelivery(Delivery delivery) {
        if (delivery.getDeliveryId() == null) {
            throw new IllegalArgumentException("Delivery ID must be provided manually and must not be null.");
        }
        
        Optional<Delivery> existingDelivery = deliveryRepository.findById(delivery.getDeliveryId());
        if (existingDelivery.isPresent()) {
            throw new IllegalArgumentException("Delivery with ID " + delivery.getDeliveryId() + " already exists.");
        }
        
        return deliveryRepository.save(delivery);
    }

    public void deleteDelivery(Long deliveryId) {
        if (!deliveryRepository.existsById(deliveryId)) {
            throw new IllegalArgumentException("Delivery with ID " + deliveryId + " does not exist.");
        }
        deliveryRepository.deleteById(deliveryId);
    }

    public java.util.List<Delivery> getAllDeliveries() {
        return deliveryRepository.findAll();
    }
}
