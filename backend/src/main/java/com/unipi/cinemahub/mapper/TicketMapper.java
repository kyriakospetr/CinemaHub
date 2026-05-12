package com.unipi.cinemahub.mapper;

import com.unipi.cinemahub.dto.ticket.CashierTicketRequest;
import com.unipi.cinemahub.dto.ticket.TicketRequest;
import com.unipi.cinemahub.dto.ticket.TicketResponse;
import com.unipi.cinemahub.entity.Screening;
import com.unipi.cinemahub.entity.Ticket;
import com.unipi.cinemahub.entity.User;
import org.springframework.stereotype.Component;

@Component
public class TicketMapper {
    private final UserMapper userMapper;
    private final ScreeningMapper screeningMapper;

    public TicketMapper(UserMapper userMapper, ScreeningMapper screeningMapper) {
        this.userMapper = userMapper;
        this.screeningMapper = screeningMapper;
    }

    public TicketResponse toResponse(Ticket ticket) {
        return new TicketResponse(
                ticket.getId(),
                userMapper.toResponse(ticket.getUser()),
                screeningMapper.toResponse(ticket.getScreening()),
                ticket.getSeatNumber(),
                ticket.getReservationNumber(),
                ticket.getStatus(),
                ticket.getCreatedAt(),
                ticket.getUpdatedAt()

        );
    }

    public Ticket toEntity(TicketRequest request, User user, Screening screening) {
        return Ticket.builder()
                .user(user)
                .screening(screening)
                .seatNumber(request.seatNumber())
                .build();
    }

    public Ticket toEntity(CashierTicketRequest request, User user, Screening screening) {
        return Ticket.builder()
                .user(user)
                .screening(screening)
                .seatNumber(request.seatNumber())
                .build();
    }
}
