package com.Yash.ticketease.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class OrganizerStatsResponseDto {

    private long totalEvents;
    private long ticketsSold;
    private double totalRevenue;
}