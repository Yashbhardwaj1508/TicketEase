
import {
  CreateEventRequest,
  EventDetails,
  EventSummary,
  isErrorResponse,
  PublishedEventDetails,
  PublishedEventSummary,
  SpringBootPagination,
  TicketDetails,
  TicketSummary,
  TicketValidationRequest,
  TicketValidationResponse,
  UpdateEventRequest,
} from "@/domain/domain";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const apiUrl = (path: string) => `${API_BASE_URL}${path}`;

export interface OrganizerStats {
  totalEvents: number;
  ticketsSold: number;
  totalRevenue: number;
}

const readResponse = async (response: Response) => {
  const text = await response.text();

  if (!text) {
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    throw new Error("Server returned invalid JSON");
  }
};

const handleError = (responseBody: unknown) => {
  if (isErrorResponse(responseBody)) {
    throw new Error(responseBody.error);
  }

  throw new Error("An unknown error occurred");
};

export const getOrganizerStats = async (
  accessToken: string,
): Promise<OrganizerStats> => {
  const response = await fetch(apiUrl("/api/v1/events/organizer/stats"), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  if (!responseBody) {
    throw new Error("Empty response received from server");
  }

  return responseBody as OrganizerStats;
};

export const createEvent = async (
  accessToken: string,
  request: CreateEventRequest,
): Promise<void> => {
  const response = await fetch(apiUrl("/api/v1/events"), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    handleError(await readResponse(response));
  }
};

export const updateEvent = async (
  accessToken: string,
  id: string,
  request: UpdateEventRequest,
): Promise<void> => {
  const response = await fetch(apiUrl(`/api/v1/events/${id}`), {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    handleError(await readResponse(response));
  }
};

export const listEvents = async (
  accessToken: string,
  page: number,
): Promise<SpringBootPagination<EventSummary>> => {
  const response = await fetch(apiUrl(`/api/v1/events?page=${page}&size=2`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  if (!responseBody) {
    throw new Error("Empty response received from server");
  }

  return responseBody as SpringBootPagination<EventSummary>;
};

export const getEvent = async (
  accessToken: string,
  id: string,
): Promise<EventDetails> => {
  const response = await fetch(apiUrl(`/api/v1/events/${id}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as EventDetails;
};

export const deleteEvent = async (
  accessToken: string,
  id: string,
): Promise<void> => {
  const response = await fetch(apiUrl(`/api/v1/events/${id}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    handleError(await readResponse(response));
  }
};

export const listPublishedEvents = async (
  page: number,
): Promise<SpringBootPagination<PublishedEventSummary>> => {
  const response = await fetch(
    apiUrl(`/api/v1/published-events?page=${page}&size=4`),
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as SpringBootPagination<PublishedEventSummary>;
};

export const searchPublishedEvents = async (
  query: string,
  page: number,
): Promise<SpringBootPagination<PublishedEventSummary>> => {
  const response = await fetch(
    apiUrl(
      `/api/v1/published-events?q=${encodeURIComponent(query)}&page=${page}&size=4`,
    ),
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as SpringBootPagination<PublishedEventSummary>;
};

export const getPublishedEvent = async (
  id: string,
): Promise<PublishedEventDetails> => {
  const response = await fetch(apiUrl(`/api/v1/published-events/${id}`), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as PublishedEventDetails;
};

export const purchaseTicket = async (
  accessToken: string,
  eventId: string,
  ticketTypeId: string,
): Promise<void> => {
  const response = await fetch(
    apiUrl(`/api/v1/events/${eventId}/ticket-types/${ticketTypeId}/tickets`),
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  );

  if (!response.ok) {
    handleError(await readResponse(response));
  }
};

export const listTickets = async (
  accessToken: string,
  page: number,
): Promise<SpringBootPagination<TicketSummary>> => {
  const response = await fetch(apiUrl(`/api/v1/tickets?page=${page}&size=8`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as SpringBootPagination<TicketSummary>;
};

export const getTicket = async (
  accessToken: string,
  id: string,
): Promise<TicketDetails> => {
  const response = await fetch(apiUrl(`/api/v1/tickets/${id}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as TicketDetails;
};

export const getTicketQr = async (
  accessToken: string,
  id: string,
): Promise<Blob> => {
  const response = await fetch(apiUrl(`/api/v1/tickets/${id}/qr-codes`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (response.ok) {
    return await response.blob();
  }

  throw new Error("Unable to get ticket QR code");
};

export const validateTicket = async (
  accessToken: string,
  request: TicketValidationRequest,
): Promise<TicketValidationResponse> => {
  const response = await fetch(apiUrl("/api/v1/ticket-validations"), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as TicketValidationResponse;
};


export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

export const getCurrentUser = async (
  accessToken: string,
): Promise<CurrentUser> => {
  const response = await fetch(apiUrl("/api/v1/users/me"), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  if (!responseBody) {
    throw new Error("Empty response received from server");
  }

  return responseBody as CurrentUser;
};
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

export const listAdminUsers = async (
  accessToken: string,
): Promise<AdminUser[]> => {
  const response = await fetch(apiUrl("/api/v1/admin/users"), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as AdminUser[];
};

export const updateUserRoles = async (
  accessToken: string,
  userId: string,
  roles: string[],
): Promise<AdminUser> => {
  const response = await fetch(
    apiUrl(`/api/v1/admin/users/${userId}/roles`),
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ roles }),
    },
  );

  const responseBody = await readResponse(response);

  if (!response.ok) {
    handleError(responseBody);
  }

  return responseBody as AdminUser;
};
