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
import ShowQuatity from "./ShowQuatity";
import { getAllCategories } from "@/sanity/helpers/queries";

const Header = async () => {
  let user;
  try {
    user = await currentUser();
  } catch (error) {
    console.error("Error fetching user: ", error);
  }
  const categories = await getAllCategories();
  return (
    <header
      className={`h-full w-full flex items-center justify-between ${roboto.className}`}>
      <Container className="flex items-center justify-between gap-4 sm:gap-7 text-shadow-sidebar-foreground w-full">
        <HeaderMenu categories={categories || []} />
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
                <ShowQuatity />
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
