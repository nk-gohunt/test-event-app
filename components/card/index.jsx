import { CircleDollar } from "@gravity-ui/icons";
import { Card } from "@heroui/react";
import { Modal } from "@heroui/react";
import { Button } from "@heroui/react";
import Counter from "@/components/counter";

export default function EventCard({ event }) {
  return (
    <Card className="w-[300px] rounded-lg">
      <CircleDollar aria-label="Dollar sign icon" className="text-primary size-6" role="img" />
      <Card.Header>
        <Card.Title>{event.name}</Card.Title>
        <Card.Description>
          {event.description}
          <Counter datetime={event.datetime} />
        </Card.Description>
      </Card.Header>
      <Card.Footer>
        <Modal>
          <Button variant="secondary">View Event</Button>
          <Modal.Backdrop>
            <Modal.Container>
              <Modal.Dialog className="sm:max-w-[360px]">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Icon className="bg-default text-foreground">
                    <CircleDollar className="size-5" />
                  </Modal.Icon>
                  <Modal.Heading>{event.name}</Modal.Heading>
                </Modal.Header>
                <Modal.Body>
                  <div>{event.description}</div>
                </Modal.Body>
                <Modal.Footer>
                  <Button className="w-full" slot="close">
                    Continue
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </Card.Footer>
    </Card>
  );
}