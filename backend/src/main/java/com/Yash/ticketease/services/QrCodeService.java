package com.Yash.ticketease.services;

import com.Yash.ticketease.domain.entities.QrCode;
import com.Yash.ticketease.domain.entities.Ticket;
import java.util.UUID;

public interface QrCodeService {

  QrCode generateQrCode(Ticket ticket);

  byte[] getQrCodeImageForUserAndTicket(UUID userId, UUID ticketId);
}
