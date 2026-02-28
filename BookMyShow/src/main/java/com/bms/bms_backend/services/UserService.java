package com.bms.bms_backend.services;

import com.bms.bms_backend.dto.RegisterUserDto;
import com.bms.bms_backend.exceptions.UnAuthorizedException;
import com.bms.bms_backend.exceptions.UserNotFoundException;
import com.bms.bms_backend.models.User;
import com.bms.bms_backend.repositories.UserRepository;
import com.bms.bms_backend.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class UserService {

    @Autowired
    private JwtUtil jwtUtil;

    UserRepository userRepository;

    @Autowired
    public UserService(UserRepository userRepository){
        this.userRepository = userRepository;
    }

    public User registerUser(RegisterUserDto registerUserDto){
        // We got the object of registerUserDto we need to map it to User Object
        // After mapping it to userObject we will be calling userRepository to save that user object in the user table.
        User user = new User();
        user.setUserName(registerUserDto.getUserName());
        user.setUserType(registerUserDto.getUserType());
        user.setCity(registerUserDto.getCity());
        user.setEmail(registerUserDto.getEmail());
        user.setPassword(registerUserDto.getPassword());
        user.setCountry(registerUserDto.getCountry());
        user.setAddress(registerUserDto.getAddress());
        user.setPincode(registerUserDto.getPincode());
        user.setPhoneNumber(registerUserDto.getPhoneNumber());
        user.setState(registerUserDto.getState());
        // We need to take this user object and save it inside the user table.
        return userRepository.save(user);
    }

    public User isUserIdExists(UUID userId){
        return userRepository.findById(userId).orElse(null);
    }

    public String login(String email, String password) {

        User user = (User) userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        if (!user.getPassword().equals(password)) {
            throw new UnAuthorizedException("Invalid credentials");
        }
        return jwtUtil.generateToken(user.getEmail());
    }

}
