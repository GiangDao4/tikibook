import { createContext } from "react";
import type { Book } from "../type/Book";
import type { Category } from "../type/Category";
import type { User } from "../type/user";
import type { Cart } from "../type/Cart";
import { MessageInstance } from "antd/es/message/interface";

export type AppContextType = {
    dataBook: Book[];
    setDataBook: React.Dispatch<React.SetStateAction<Book[]>>;
    dataBookTopSelling: Book[];
    setDataBookTopSelling: React.Dispatch<React.SetStateAction<Book[]>>;
    dataCategory: Category[];
    setDataCategory: React.Dispatch<React.SetStateAction<Category[]>>;
    dataUser: User[];
    setDataUser: React.Dispatch<React.SetStateAction<User[]>>;
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    selectedBookId: string | null;
    setSelectedBookId: React.Dispatch<React.SetStateAction<string | null>>;

    cart: Cart[];
    setCart: React.Dispatch<React.SetStateAction<Cart[]>>;

    checkoutBooks: { book: Book; quantity: number }[];
    setCheckoutBooks: React.Dispatch<React.SetStateAction<{ book: Book; quantity: number }[]>>;

    messageApi: MessageInstance;
};

export const AppContext = createContext<AppContextType>({
    dataBook: [],
    setDataBook: () => { },
    dataBookTopSelling: [],
    setDataBookTopSelling: () => { },
    dataCategory: [],
    setDataCategory: () => { },
    dataUser: [],
    setDataUser: () => { },
    user: null,
    setUser: () => { },
    selectedBookId: null,
    setSelectedBookId: () => { },
    cart: [],
    setCart: () => { },
    checkoutBooks: [],
    setCheckoutBooks: () => { },
    messageApi: {} as MessageInstance,
});


