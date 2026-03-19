package com.lab.tareas.controller; // <--- DEBE SER CONTROLLER

import com.lab.tareas.model.Tarea;
import com.lab.tareas.repository.TareaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tareas")
@CrossOrigin(origins = "http://localhost:5173") // <-- Permite que tu React hable con Java
public class TareaController {
    @Autowired
    private TareaRepository tareaRepository;

    @GetMapping
    public List<Tarea> listar() { return tareaRepository.findAll(); }

    @PostMapping
    public Tarea crear(@RequestBody Tarea t) { return tareaRepository.save(t); }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        tareaRepository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Tarea actualizar(@PathVariable Long id) {
        Tarea tarea = tareaRepository.findById(id).orElseThrow();
        tarea.setCompletada(!tarea.isCompletada()); // Invierte el estado actual
        return tareaRepository.save(tarea);
    }
}