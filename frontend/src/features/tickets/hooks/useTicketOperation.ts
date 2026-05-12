import { useState } from "react";
import type { TicketResponse } from "../types/ticket";

export function useTicketOperation(operation: (reservationNumber: string) => Promise<TicketResponse>) {
  const [result, setResult] = useState<TicketResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const execute = async (reservationNumber: string) => {
    setLoading(true);
    setError(null);
    try {
      const ticket = await operation(reservationNumber);
      setResult(ticket);
    } catch {
      setError(`No ticket found for this reservation number. Please check the number and ensure the ticket is in a valid status for this operation.`);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return { result, error, loading, execute, reset };
}