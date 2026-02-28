package com.bms.bms_backend.controllers;

import com.bms.bms_backend.dto.RegisterSeatBookingDto;
import com.bms.bms_backend.dto.RegisterShowDto;
import com.bms.bms_backend.dto.RegisterShowPriceMappingDto;
import com.bms.bms_backend.dto.SeatStatusDto;
import com.bms.bms_backend.exceptions.UnAuthorizedException;
import com.bms.bms_backend.exceptions.UserNotFoundException;
import com.bms.bms_backend.models.Bill;
import com.bms.bms_backend.models.Show;
import com.bms.bms_backend.models.ShowPriceMapping;
import com.bms.bms_backend.services.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

//@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/v1/show")
public class ShowController {

    ShowService showService;

    @Autowired
    public ShowController(ShowService showService){
        this.showService = showService;
    }

    // When you want to create show we need to know the requestBody
    // In that show what movie we are displaying in which hall and which user is basically creating that show
    @PostMapping("/register")
    public ResponseEntity createShow(
            @RequestBody RegisterShowDto registerShowDto,
            @RequestParam UUID movieId,
            @RequestParam UUID hallId,
            @RequestParam UUID userId
            ){
        try {
            Show show = showService.createShow(movieId, hallId, userId, registerShowDto);
            return new ResponseEntity<>(show, HttpStatus.CREATED);
        }catch (IllegalArgumentException e){
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return new ResponseEntity(response, HttpStatus.BAD_REQUEST); // 4XX
        }catch (UnAuthorizedException e){
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return new ResponseEntity(response, HttpStatus.UNAUTHORIZED); // 401
        }catch (Exception e){
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return new ResponseEntity(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }


    @PostMapping("/create-price-mapping")
    public ResponseEntity createShowPriceMapping(
            @RequestBody List<RegisterShowPriceMappingDto> mappingDtos,
            @RequestParam UUID userId
    ){
        try{
            List<ShowPriceMapping> priceMappings = showService.createPriceMappings(userId, mappingDtos);
            return new ResponseEntity(priceMappings, HttpStatus.CREATED);
        }catch (UserNotFoundException e){
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return new ResponseEntity(response, HttpStatus.BAD_REQUEST); // 4XX
        }catch (IllegalArgumentException e){
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return new ResponseEntity(response, HttpStatus.BAD_REQUEST); // 4XX
        }catch (UnAuthorizedException e){
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return new ResponseEntity(response, HttpStatus.UNAUTHORIZED); // 401
        }catch (Exception e){
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return new ResponseEntity(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }


    @GetMapping("/show-seat-status/{showId}")
    public List<SeatStatusDto> fetchShowSeatStatus(
            @PathVariable UUID showId
    ){
        return showService.fetchAllSeatStatus(showId);
    }

    @PostMapping("/book-seat/{userId}/{showId}")
    public Bill createSeatBooking(
            @PathVariable UUID userId,
            @PathVariable UUID showId,
            @RequestBody RegisterSeatBookingDto seatBookingDto
            ){

        return showService.bookSeatForShow(showId, userId, seatBookingDto);


    }

    @GetMapping("/movie/{movieId}")
    public ResponseEntity<?> getShowsByMovie(@PathVariable UUID movieId) {
        return ResponseEntity.ok(showService.getShowsByMovie(movieId));
    }

}
