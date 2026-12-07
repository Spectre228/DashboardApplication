import  "@testing-library/jest-dom/vitest";
import { render, screen, } from "@testing-library/react";
import BurgerMenu from "./BurgerMenu";
import { routes } from "../../../shared";
import userEvent from "@testing-library/user-event";

describe("BurgerMenu", () => {
    it("MustHaveAllAvaliblePagesLinks", () => {
        render(<BurgerMenu/>);

        routes.forEach((route, ind) => {
            if (route.name === "Others") {
                return;
            }

            const link = screen.getByRole("link", { name: route.name });
            expect(link).toBeInTheDocument();
            expect(link).toHaveAttribute("href", route.path);
        })
    });

    it("MustHaveAllAvaliblePagesLinks", async () => {
        render(<BurgerMenu/>);

       const button = screen.getByRole("button");
       const links = screen.getAllByRole("link");
       const user = userEvent.setup();
       await user.click(button);

       links.forEach(link => expect(link).toBeVisible());
    });
});