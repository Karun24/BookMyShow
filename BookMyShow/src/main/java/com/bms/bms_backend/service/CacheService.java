package com.bms.bms_backend.service;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CacheService {

    @Cacheable(value = "movies", key = "#movieId")
    public Object getMovieCache(String movieId) {
        return null;
    }

    @Cacheable(value = "movies", key = "'all'")
    public List<Object> getAllMoviesCache() {
        return null;
    }

    @CacheEvict(value = "movies", allEntries = true)
    public void evictMovieCache() {
    }

    @Cacheable(value = "shows", key = "#movieId")
    public Object getShowsCache(String movieId) {
        return null;
    }

    @CacheEvict(value = "shows", allEntries = true)
    public void evictShowsCache() {
    }

    @Cacheable(value = "seatStatus", key = "#showId")
    public Object getSeatStatusCache(String showId) {
        return null;
    }

    @CacheEvict(value = "seatStatus", key = "#showId")
    public void evictSeatStatusCache(String showId) {
    }
}
