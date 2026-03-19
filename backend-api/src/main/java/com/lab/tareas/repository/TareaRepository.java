package com.lab.tareas.repository; // <--- DEBE SER REPOSITORY

import com.lab.tareas.model.Tarea;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TareaRepository extends JpaRepository<Tarea, Long> {
}