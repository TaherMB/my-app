import { useActionState } from "react";
import { addToCart, addToCartV2 } from "./actions.js";

async function increment(previousState, formData) {
  console.log(previousState, formData, isPending1);
  return previousState + 1;
}

function AddToCartForm({ itemID, itemTitle }) {
  const [message, formAction, isPending] = useActionState(addToCart, null);
  return (
    <form action={formAction}>
      <h2>{itemTitle}</h2>
      <input type="hidden" name="itemID" value={itemID} />
      <button type="submit">Add to Cart</button>
      {isPending ? "Loading..." : message}
    </form>
  );
}

function AddToCartFormV2({ itemID, itemTitle }) {
  const [formState, formAction] = useActionState(addToCartV2, {});
  return (
    <form action={formAction}>
      <h2>{itemTitle}</h2>
      <input type="hidden" name="itemID" value={itemID} />
      <button type="submit">Add to Cart</button>
      {formState?.success && (
        <div className="toast">
          Added to cart! Your cart now has {formState.cartSize} items.
        </div>
      )}
      {formState?.success === false && (
        <div className="error">Failed to add to cart: {formState.message}</div>
      )}
    </form>
  );
}
function ActionState() {
  //   const [state, formAction, isPending] = useActionState(fn, initialState, permalink?);

  const [state, formAction1, isPending1] = useActionState(increment, 0);

  return (
    <>
      <form>
        {state}
        <button formAction={formAction1}>Increment</button>
      </form>
      <hr />
      <hr />
      <AddToCartForm itemID="1" itemTitle="JavaScript: The Definitive Guide" />
      <AddToCartForm itemID="2" itemTitle="JavaScript: The Good Parts" />
      <hr />
      <hr />
      <AddToCartFormV2
        itemID="1"
        itemTitle="JavaScript: The Definitive Guide"
      />
      <AddToCartFormV2 itemID="2" itemTitle="JavaScript: The Good Parts" />
    </>
  );
}

export default ActionState;
