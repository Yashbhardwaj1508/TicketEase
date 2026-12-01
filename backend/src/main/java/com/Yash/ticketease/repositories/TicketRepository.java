
package com.Yash.ticketease.repositories;

import com.Yash.ticketease.domain.entities.Ticket;
import com.Yash.ticketease.domain.entities.TicketStatusEnum;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, UUID> {

    int countByTicketTypeId(UUID ticketTypeId);

    Page<Ticket> findByPurchaserId(UUID purchaserId, Pageable pageable);

    Optional<Ticket> findByIdAndPurchaserId(UUID id, UUID purchaserId);

    @Query("""
      SELECT COUNT(t)
      FROM Ticket t
      WHERE t.ticketType.event.organizer.id = :organizerId
      AND t.status = com.Yash.ticketease.domain.entities.TicketStatusEnum.PURCHASED
      """)
    long countPurchasedTicketsByOrganizerId(UUID organizerId);

    @Query("""
      SELECT COALESCE(SUM(tt.price), 0)
      FROM Ticket t
      JOIN t.ticketType tt
      WHERE tt.event.organizer.id = :organizerId
      AND t.status = com.Yash.ticketease.domain.entities.TicketStatusEnum.PURCHASED
      """)
    double calculateRevenueByOrganizerId(UUID organizerId);
}
