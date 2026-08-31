
type Priority = "Low" | "Medium" | "High";

interface SupportTicket {
  id: number;
  customer: string;
  subject: string;
  priority: Priority;
  arrivalTime: string;
}


class Queue<T> {
  private items: T[] = [];

  enqueue(element: T): void {
    this.items.push(element);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  front(): T | undefined {
    return this.items[0];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }

  getAll(): T[] {
    return [...this.items];
  }
}

class TicketSystem {
  private queue: Queue<SupportTicket> = new Queue();
  private served: SupportTicket[] = [];
  private idCounter = 1;

  submitTicket(customer: string, subject: string, priority: Priority): SupportTicket {
    const ticket: SupportTicket = {
      id: this.idCounter++,
      customer,
      subject,
      priority,
      arrivalTime: new Date().toLocaleTimeString(),
    };
    this.queue.enqueue(ticket);
    console.log(`Ticket #${ticket.id} from ${customer} added to the queue.`);
    return ticket;
  }

  serveNext(): SupportTicket | undefined {
    const ticket = this.queue.dequeue();
    if (ticket) {
      this.served.push(ticket);
      console.log(`Now serving ${ticket.customer} (Ticket #${ticket.id}, priority ${ticket.priority})`);
    } else {
      console.log("There are no pending tickets in the queue.");
    }
    return ticket;
  }

  peekNext(): SupportTicket | undefined {
    return this.queue.front();
  }

  pendingCount(): number {
    return this.queue.size();
  }

  getCurrentQueue(): SupportTicket[] {
    return this.queue.getAll();
  }

  getServedHistory(): SupportTicket[] {
    return [...this.served];
  }
}


const desk = new TicketSystem();

desk.submitTicket("Ana Torres", "Computer won't turn on", "High");
desk.submitTicket("Luis Gomez", "Software license error", "Medium");
desk.submitTicket("Marta Ruiz", "Wi-Fi network configuration", "Low");

console.log("Pending tickets:", desk.pendingCount());
console.log("Next in line:", desk.peekNext());

desk.serveNext(); 
desk.serveNext(); 

console.log("Pending tickets:", desk.pendingCount());
console.log("Served history:", desk.getServedHistory());
