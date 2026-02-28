package com.bms.bms_backend.controller;

import com.bms.bms_backend.dto.SeatStatusDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class SeatWebSocketController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/seat-update")
    @SendTo("/topic/seat-status")
    public SeatStatusDto handleSeatUpdate(SeatStatusDto seatStatus) {
        return seatStatus;
    }

    public void broadcastSeatUpdate(SeatStatusDto seatStatus) {
        messagingTemplate.convertAndSend("/topic/seat-status/" + seatStatus.getShowId(), seatStatus);
    }
}
