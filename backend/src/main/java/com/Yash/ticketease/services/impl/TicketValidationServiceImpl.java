package com.Yash.ticketease.services.impl;

import com.Yash.ticketease.domain.entities.QrCode;
import com.Yash.ticketease.domain.entities.QrCodeStatusEnum;
import com.Yash.ticketease.domain.entities.Ticket;
import com.Yash.ticketease.domain.entities.TicketValidation;
import com.Yash.ticketease.domain.entities.TicketValidationMethod;
import com.Yash.ticketease.domain.entities.TicketValidationStatusEnum;
import com.Yash.ticketease.exceptions.QrCodeNotFoundException;
import com.Yash.ticketease.exceptions.TicketNotFoundException;
import com.Yash.ticketease.repositories.QrCodeRepository;
import com.Yash.ticketease.repositories.TicketRepository;
import com.Yash.ticketease.repositories.TicketValidationRepository;
import com.Yash.ticketease.services.TicketValidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class TicketValidationServiceImpl implements TicketValidationService {

    private final QrCodeRepository qrCodeRepository;
    private final TicketValidationRepository ticketValidationRepository;
    private final TicketRepository ticketRepository;

    @Override
    public TicketValidation validateTicketByQrCode(UUID qrCodeId) {
        QrCode qrCode = qrCodeRepository
                .findByIdAndStatus(qrCodeId, QrCodeStatusEnum.ACTIVE)
                .orElseThrow(() -> new QrCodeNotFoundException("QR Code not found"));

        Ticket ticket = qrCode.getTicket();

        return validateTicket(ticket, TicketValidationMethod.QR_SCAN);
    }

    private TicketValidation validateTicket(
            Ticket ticket, TicketValidationMethod method) {

        TicketValidation ticketValidation = new TicketValidation();
        ticketValidation.setTicket(ticket);
        ticketValidation.setValidationMethod(method);

        TicketValidationStatusEnum status = ticket.getValidations()
                .stream()
                .filter(v -> TicketValidationStatusEnum.VALID.equals(v.getStatus()))
                .findFirst()
                .map(v -> TicketValidationStatusEnum.INVALID)
                .orElse(TicketValidationStatusEnum.VALID);

        ticketValidation.setStatus(status);

        return ticketValidationRepository.save(ticketValidation);
    }

    @Override
    public TicketValidation validateTicketManually(UUID ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(TicketNotFoundException::new);

        return validateTicket(ticket, TicketValidationMethod.MANUAL);
    }
}