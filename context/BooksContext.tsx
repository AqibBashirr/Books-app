import {
  createContext,
  ReactNode,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from "react";
import { client, database, id } from "../lib/appwrite";
import { useUser } from "../hooks/useUser";
import { Permission, Role, Models, Query } from "react-native-appwrite";
import { useRouter } from "expo-router";

// 1. Define strict types for your Book data
export interface Book extends Models.Document {
  // store the owner's user id as a string
  userID: string;
  title: string;
  description: string;
  author: string;
  // Add your specific book fields here
}

interface BooksContextProps {
  books: Book[];
  isLoading: boolean;
  fetchBooks: () => Promise<void>;
  fetchBookByID: (documentId: string) => Promise<Book | null>;
  createBook: (data: Record<string, any>) => Promise<void>;
  deleteBook: (documentId: string) => Promise<void>;
}

export const BooksContext = createContext<BooksContextProps | null>(null);

// 2. Validate environment variables OUTSIDE the component so it only runs once
const DATABASE_ID = "6a6aee500019e5aee51e";
const COLLECTION_ID = "6a6aefb1002de41de08e";

export default function BooksProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user } = useUser();

  // 3. Properly typed state and loading indicators
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 4. Use useCallback to prevent unnecessary re-renders in context consumers
  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await database.listDocuments<Book>(
        DATABASE_ID,
        COLLECTION_ID,
        [Query.equal("userID", user?.$id ?? "")],
      );
      setBooks(response.documents);
    } catch (error) {
      console.error("Failed to fetch books:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const fetchBookByID = useCallback(
    async (documentId: string): Promise<Book | null> => {
      try {
        return await database.getDocument<Book>(
          DATABASE_ID,
          COLLECTION_ID,
          documentId,
        );
      } catch (error) {
        console.error(`Failed to fetch Book ID ${documentId}:`, error);
        return null;
      }
    },
    [],
  );

  const createBook = useCallback(
    async (data: Record<string, any>) => {
      // 5. Early return/Guard clause: Safely ensure user exists before interacting with DB
      if (!user?.$id) {
        return router.replace("/Login");
      }

      try {
        await database.createDocument<Book>(
          DATABASE_ID,
          COLLECTION_ID,
          id.unique(),
          { ...data, "userID": user.$id },
          [
            // Safe to use user.$id here because of the guard clause above!
            Permission.read(Role.user(user.$id)),
            Permission.update(Role.user(user.$id)),
            Permission.delete(Role.user(user.$id)),
          ],
        );

        // Update local state immediately so UI reflects the change without re-fetching
        // setBooks((prevBooks) => [...prevBooks, newBook]);
      } catch (error) {
        console.error("Failed to create book:", error);
        throw error;
      }
    },
    [user],
  );

  const deleteBook = useCallback(async (documentId: string) => {
    try {
      await database.deleteDocument(DATABASE_ID!, COLLECTION_ID!, documentId);

      // Optimistically remove the book from local state
      setBooks((prevBooks) =>
        prevBooks.filter((book) => book.$id !== documentId),
      );
    } catch (error) {
      console.error(`Failed to delete Book ID ${documentId}:`, error);
      throw error;
    }
  }, []);

  // 6. Memoize the context value to prevent wasteful re-renders
  const values = useMemo(
    () => ({
      books,
      isLoading,
      fetchBooks,
      fetchBookByID,
      createBook,
      deleteBook,
    }),
    [books, isLoading, fetchBooks, fetchBookByID, createBook, deleteBook],
  );
  // async function getInitialBookValue() {}
  useEffect(() => {
    let unsubscribe: (() => void) | null = null;
    const channel = `database.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`;
    if (user) {
      try {
        fetchBooks();
        const sub: any = client.subscribe(channel, (response: any) => {
          const { payload, events } = response;
          if (events && events[0] && events[0].includes("create")) {
            setBooks((prevBooks: any) => [...prevBooks, payload]);
          }
          if (events && events[0] && events[0].includes("delete")) {
            setBooks((prevBooks: any) => prevBooks.filter((book:Book)=>book.$id!==payload.$id));
          }
        });

        // support SDKs that return a function or an object with unsubscribe
        unsubscribe = () => {
          if (typeof sub === "function") return sub();
          if (sub && typeof sub.unsubscribe === "function") return sub.unsubscribe();
        };
      } catch (error) {
        setBooks([]);
      }
    }
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [user]);

  return (
    <BooksContext.Provider value={values}>{children}</BooksContext.Provider>
  );
}
