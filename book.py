

from urllib import response

import requests


def main():
    
   
    choice = 0
    while choice !=4:
        print("Books Manager")
        #print("1) Add a book")
        #print("2) Lookup a book")
        #print("3) Display books")
        print("1) Login")
        print("2) Register")
        print("3) Quit")
        #print("7) remove a book")

        choice = int(input())

        if choice == 1:
            print("Logging in...")
            name = input("Enter your name: ")
            password = input("Enter your password: ")
            mail = input("Enter your email: ")
            url = 'https://n8n.srv1202847.hstgr.cloud/webhook/db0901d0-c209-4b58-a969-4dd783ec80f1'
            myobj = {'name': name, 'password': password, 'email': mail}
            x = requests.post(url, json = myobj)
            y = (x.json())
            print(y)

            if y['login']:

                print("Welcome to the library management system!")
                print("1) Add a book")
                print("2) Lookup a book")
                print("3) Display books")
                print("4) remove a book")
                print("5) borrow a book")
                print("6) return a book")
                print("enter your selection: ")
                select = int(input())

                while select != 0:
                    if select == 1:
                        print("Adding a book...")
                        nBook = input("Enter the name of the book --->")
                        nAuthor = input("Enter the name of the author --->")
                        nPages = input("Enter the number of pages ---->")
                        copies = input("Enter the number of copies ---->")
                        print("Book added successfully!")
                        url = 'https://n8n.srv1202847.hstgr.cloud/webhook/db47fc06-3f46-409f-85f9-fdd3942573ff'
                        
                        myobj = {'name': nBook, 'author': nAuthor, 'pages': nPages, 'copies': copies}
                        x = requests.post(url, json = myobj)
                        print(x.text)
                    
                    elif select == 2:
                        print("Looking up for a book...")
                        keyword = input(" Enter the book name: ")
                        url = 'https://n8n.srv1202847.hstgr.cloud/webhook/27bf2850-a165-456f-8e58-f7e33f1b8d54'
                        myobj = {'keyword': keyword}
                        x = requests.post(url, json = myobj)
                        y = (x.json())
                        print(y['message'])

                    elif select == 3:
                        print("Displaying all books...")
                        url = 'https://n8n.srv1202847.hstgr.cloud/webhook/3b7e18de-20b6-43c8-aca5-243c63dcf636'
                        response = requests.get(url)
                        print(response.text)
                        for(response) in response.json():
                            print("book name: ",response['nBook'],"author: ",response['nAuthor'],"pages: ",response['nPages'])

                    
                    elif select == 4:
                        print("Removing a book...")
                        nBook = input("Enter the name of the book to remove --->")
                        url = 'https://n8n.srv1202847.hstgr.cloud/webhook/f087ce1d-0a55-4859-88cb-179cf746176c'
                        myobj = {'name': nBook}
                        x = requests.delete(url, json = myobj)
                        print(x.text)

                    elif select == 5:
                        print("Borrowing a book...")
                        bname = input("Enter the name of the book to borrow --->")
                        url = 'https://n8n.srv1202847.hstgr.cloud/webhook/328df5a1-f6cf-4395-8df1-61d7485ea9f5'
                        myobj = {'bname': bname , 'email': mail , 'password': password}
                        x = requests.post(url, json = myobj)
                        print(x.text)

                    elif select == 6:
                        print("Returning a book...")
                        bname = input("Enter the name of the book to return --->")
                        url = 'https://n8n.srv1202847.hstgr.cloud/webhook/306251d0-7029-4c85-ba80-139f7099e397'
                        myobj = {'bname': bname , 'email': mail , 'password': password}
                        x = requests.post(url, json = myobj)
                        print(x.text)
                        
                        
                    
                    else:
                        print("Invalid option, please try again.")
                    print("1) Add a book")
                    print("2) Lookup a book")
                    print("3) Display books")
                    print("4) remove a book")
                    print("5) borrow a book")
                    print("6) return a book")
                    print("enter your selection: ")
                    select = int(input())
            else:
                print(y['message'])

        elif choice == 2:
            print("registering...")
            name = input("Enter your name: ")
            password = input("Enter your password: ")
            mail = input("Enter your email: ")
            url = 'https://n8n.srv1202847.hstgr.cloud/webhook/093cecf6-db3b-4b7b-b8cc-4aa8880181f9'
            myobj = {'name': name, 'password': password, 'email': mail}
            x = requests.post(url, json = myobj)
            print(x.text)
               
       
        if choice == 3:
            print("Quitting Program")

        
        else:
            print("Invalid option, please try again.")
    print("Program Terminated!")


# Before executing your script, Python automatically creates a hidden global variable named __name__.
# aana vina run to thai jaay pan module auto trigger thai jaay -->op-level execution
# code inside a module
# automatically triggers the moment it is imported
if __name__ == "__main__":
    main()
 