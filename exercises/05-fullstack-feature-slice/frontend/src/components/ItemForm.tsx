import { useState, type FormEvent } from "react";

interface ItemFormProps {
  onSubmit: (name: string) => void;
}

export function ItemForm({ onSubmit }: ItemFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Item toevoegen">
      <label htmlFor="item-name">Nieuw item</label>
      <input
        id="item-name"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="bv. melk"
      />
      <button type="submit">Toevoegen</button>
    </form>
  );
}
