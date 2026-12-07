import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { RegistrationDialog } from "./registration-dialog";
import { royal } from "@/lib/royal";

it("withholds the group link until the person opens registration and confirms completion", () => {
  render(<RegistrationDialog open onOpenChange={() => {}} />);
  expect(screen.queryByRole("link", { name: /Entrar no grupo/ })).not.toBeInTheDocument();
  expect(screen.getByRole("checkbox")).toBeDisabled();
  fireEvent.click(screen.getByRole("link", { name: /Criar minha conta/ }));
  expect(screen.getByRole("button", { name: /Liberar acesso/ })).toBeDisabled();
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: /Liberar acesso/ }));
  expect(screen.getByRole("link", { name: /Entrar no grupo/ })).toHaveAttribute("href", royal.communityUrl);
});