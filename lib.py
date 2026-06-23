def display_books(self):
        """Print all books in the library."""
        if not self.books_list:
            print("No books available in the library.")
            return
        print("Books in the library:")
        for i, book in enumerate(self.books_list, 1):
            print(f"{i}. {book}")

def add_book(self, book):
        """Add a new book to the library if it does not already exist."""
        book = self.validate_book_title(book)
        if not book:
            return

        if self.find_book_in_list(book, self.books_list):
            print("Book already exists in the library.")
            return

        self.books_list.append(book)
        self.save_library()
        print(f"Book '{book}' has been added successfully.")

def delete_book(self, book):
        """Delete a book if it exists and is not currently loaned out."""
        book = self.validate_book_title(book)
        if not book:
            return

        book_to_delete = self.find_book_in_list(book, self.books_list)

        if book_to_delete is None:
            print("Book not found in the library.")
            return

        if book_to_delete in self.loans_dict:
            print("Cannot delete book - it is currently on loan.")
            return

        self.books_list.remove(book_to_delete)
        self.save_library()
        print(f"Book '{book_to_delete}' has been deleted successfully.")

def return_book(self, book):
        """Return a book by removing it from the loan records."""
        book = self.validate_book_title(book)
        if not book:
            return

        book_to_return = self.find_book_in_list(book, self.loans_dict.keys())

        if book_to_return is not None:
            self.loans_dict.pop(book_to_return)
            self.save_library()
            print(f"Book '{book_to_return}' has been returned.")
        else:
            print("This book is not in the loan records.")





def main(library):
    print("welcome to library")
    while True:
        print("1. Display all books")
        print("2. Return a book")
        print("3. Add a book")
        print("4. Delete a book")
        print("5. Exit program")

        try:
            choice = int(input("\nEnter your choice: "))

            if choice == 1:
                library.display_books()

            elif choice == 2:
                book = input("Enter the book title to return: ")
                library.return_book(book)

            elif choice == 3:
                book = input("Enter the book title to add: ")
                library.add_book(book)

            elif choice == 4:
                book = input("Enter the book title to delete: ")
                library.delete_book(book)
            
            elif choice == 5:
                print("\nGoodbye!")
                return "exit"

        except ValueError:
                print("Please enter a valid number.")


if __name__ == "__main__":
    main(library=ChildProcessError)