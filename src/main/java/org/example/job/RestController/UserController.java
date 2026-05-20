package org.example.job.RestController;

import org.example.job.model.User;
import org.example.job.service.JwtService;
import org.example.job.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestControllerk
public class UserController {
    @Autowired
    private UserService userService;
    @Autowired
    JwtService jwtService;
    @Autowired
    AuthenticationManager authenticationManager ;

    @PostMapping("register")
    public User register(@RequestBody User user) {
        return userService.saveuser(user);

    }

//    @GetMapping("auth/check")
//    public Map<String, String> checkAuthentication(Authentication authentication) {
//        return Map.of("status", "ok", "username", authentication.getName());
//    }


    @PostMapping("login")
    public String login(@RequestBody User user){

        Authentication authentication = authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(user.getUsername(), user.getPassword()));

        if(authentication.isAuthenticated())
            return jwtService.generateToken(user.getUsername());
        else
            return "Login Failed";

    }
}
