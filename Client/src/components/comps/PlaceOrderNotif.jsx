import { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { apiCart } from "../../api";
import { useCart } from "../../context/CartContext";

const PlaceOrderNotif = (item) => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleOpen = () => setShow(true);
  const { cartItems } = useCart();

  const handleCheckout = async () => {
    try {
      await apiCart.patch("/check-out");
      handleClose();
    } catch (err) {
      setError("Failed to checkout.");
      console.error(err);
    }
    item.setCartItems([]);
  };

  return (
    <>
      <Button
        disabled={cartItems.length === 0}
        variant="secondary"
        onClick={handleOpen}
      >
        {" "}
        Place Order
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header>
          <Modal.Title>Succesfully placed the order!</Modal.Title>
        </Modal.Header>
        <Modal.Body>Click Continue</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCheckout}>
            Continue
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default PlaceOrderNotif;
