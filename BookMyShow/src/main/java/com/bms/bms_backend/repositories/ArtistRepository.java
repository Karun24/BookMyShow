package com.bms.bms_backend.repositories;

import com.bms.bms_backend.models.Artist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ArtistRepository extends JpaRepository<Artist, UUID> {

    // Select * from artist where name = xyz
    public Artist findByName(String name);
}
