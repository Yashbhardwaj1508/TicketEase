package com.Yash.ticketease.mappers;

import com.Yash.ticketease.domain.CreateEventRequest;
import com.Yash.ticketease.domain.CreateTicketTypeRequest;
import com.Yash.ticketease.domain.UpdateEventRequest;
import com.Yash.ticketease.domain.UpdateTicketTypeRequest;
import com.Yash.ticketease.domain.dtos.CreateEventRequestDto;
import com.Yash.ticketease.domain.dtos.CreateEventResponseDto;
import com.Yash.ticketease.domain.dtos.CreateTicketTypeRequestDto;
import com.Yash.ticketease.domain.dtos.GetEventDetailsResponseDto;
import com.Yash.ticketease.domain.dtos.GetEventDetailsTicketTypesResponseDto;
import com.Yash.ticketease.domain.dtos.GetPublishedEventDetailsResponseDto;
import com.Yash.ticketease.domain.dtos.GetPublishedEventDetailsTicketTypesResponseDto;
import com.Yash.ticketease.domain.dtos.ListEventResponseDto;
import com.Yash.ticketease.domain.dtos.ListEventTicketTypeResponseDto;
import com.Yash.ticketease.domain.dtos.ListPublishedEventResponseDto;
import com.Yash.ticketease.domain.dtos.UpdateEventRequestDto;
import com.Yash.ticketease.domain.dtos.UpdateEventResponseDto;
import com.Yash.ticketease.domain.dtos.UpdateTicketTypeRequestDto;
import com.Yash.ticketease.domain.dtos.UpdateTicketTypeResponseDto;
import com.Yash.ticketease.domain.entities.Event;
import com.Yash.ticketease.domain.entities.TicketType;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface EventMapper {

  CreateTicketTypeRequest fromDto(CreateTicketTypeRequestDto dto);

  CreateEventRequest fromDto(CreateEventRequestDto dto);

  CreateEventResponseDto toDto(Event event);

  ListEventTicketTypeResponseDto toDto(TicketType ticketType);

  ListEventResponseDto toListEventResponseDto(Event event);

  GetEventDetailsTicketTypesResponseDto toGetEventDetailsTicketTypesResponseDto(
      TicketType ticketType);

  GetEventDetailsResponseDto toGetEventDetailsResponseDto(Event event);

  UpdateTicketTypeRequest fromDto(UpdateTicketTypeRequestDto dto);

  UpdateEventRequest fromDto(UpdateEventRequestDto dto);

  UpdateTicketTypeResponseDto toUpdateTicketTypeResponseDto(TicketType ticketType);

  UpdateEventResponseDto toUpdateEventResponseDto(Event event);

  ListPublishedEventResponseDto toListPublishedEventResponseDto(Event event);

  GetPublishedEventDetailsTicketTypesResponseDto toGetPublishedEventDetailsTicketTypesResponseDto(
      TicketType ticketType);

  GetPublishedEventDetailsResponseDto toGetPublishedEventDetailsResponseDto(Event event);
}
