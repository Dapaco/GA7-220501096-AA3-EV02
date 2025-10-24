package com.sena.gestionusuarios.service;

import com.sena.gestionusuarios.model.User;
import com.sena.gestionusuarios.util.JsonStorage;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuthService {

    public String registerUser(User newUser) {
        if (newUser == null || newUser.getUsername() == null || newUser.getPassword() == null) {
            return "Datos incompletos.";
        }
        List<User> users = JsonStorage.loadUsers();
        for (User user : users) {
            if (user.getUsername().equalsIgnoreCase(newUser.getUsername())) {
                return "El usuario ya existe.";
            }
        }
        users.add(newUser);
        JsonStorage.saveUsers(users);
        return "Registro exitoso.";
    }

    public String loginUser(User loginUser) {
        if (loginUser == null || loginUser.getUsername() == null || loginUser.getPassword() == null) {
            return "Datos incompletos.";
        }
        List<User> users = JsonStorage.loadUsers();
        for (User user : users) {
            if (user.getUsername().equalsIgnoreCase(loginUser.getUsername()) &&
                user.getPassword().equals(loginUser.getPassword())) {
                return "Autenticación satisfactoria.";
            }
        }
        return "Error en la autenticación.";
    }

    public List<User> getAllUsers() {
        return JsonStorage.loadUsers();
    }
}