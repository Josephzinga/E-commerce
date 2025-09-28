import CartIcon from "./CartIcon";
import Container from "./Container";
import HeaderMenu from "./HeaderMenu";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import SearchBar from "./SearchBar";
import { currentUser } from "@clerk/nextjs/server";
import { ClerkLoaded, SignedIn, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { ListOrdered } from "lucide-react";

import { roboto } from "@/app/layout";

const Header = async () => {
  let user;
  try {
    user = await currentUser();
  } catch (error) {
    console.error("Error fetching user: ", error);
  }
  console.log(user);
  return (
    <header
      className={`h-full w-full flex items-center justify-between ${roboto.className}`}>
      <Container className="flex items-center justify-between gap-4 sm:gap-7 text-shadow-sidebar-foreground w-full">
        <HeaderMenu />
        <div className="w-auto md:w-1/2 flex items-center justify-center gap-2.5">
          <MobileMenu />
          <Logo>tulos</Logo>
        </div>
        <div className="w-auto md:w-1/3  flex items-center justify-end gap-2  sm:gap-4 ">
          <SearchBar />
          <CartIcon />

          <ClerkLoaded>
            <SignedIn>
              <Link href={"/orders"} className="group relative">
                <ListOrdered className="w-5 h-5 group-hover:text-muted-foreground" />
                <span className="absolute -top-1 -right-1 bg-muted-foreground text-background h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">
                  0
                </span>
              </Link>
              <UserButton />
            </SignedIn>
            {!user && (
              <SignInButton mode="modal">
                <button className="text-sm font-semibold hover:text-muted-foreground">
                  Se connecter
                </button>
              </SignInButton>
            )}
          </ClerkLoaded>
        </div>
      </Container>
    </header>
  );
};

export default Header;
