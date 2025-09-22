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
import Image from "next/image";

const Header = async () => {
  const user = await currentUser();

  return (
    <header className="sticky top-0 z-50 border-b bg-white border-b-border py-5 backdrop-blur-xl backdrop-brightness-40">
      <Container className="flex items-center justify-between gap-7 text-shadow-sidebar-foreground">
        <HeaderMenu />
        <div className="w-auto md:w-1/2 flex items-center justify-center gap-2.5">
          <MobileMenu />
          <Logo>tulos</Logo>
        </div>
        <div className="w-auto md:w-1/3  flex items-center justify-end gap-5">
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
                  Logig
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
