package com.bms.bms_backend.repositories;

import com.bms.bms_backend.models.Hall;
import com.bms.bms_backend.models.Theater;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface HallRepository extends JpaRepository<Hall, UUID> {
    List<Hall> findByTheater(Theater theater);
}
