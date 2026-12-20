XIAN.DEV – Personal Portfolio

A personal portfolio website developed using Python and Flask. It showcases my profile, academic background, technical skills, and programming projects while demonstrating different Data Structures and Algorithms through interactive web pages.

Overview

XIAN.DEV is a dark-themed personal portfolio website created to present my background and programming activities. It also includes interactive implementations of different programming concepts, allowing users to explore and test how various data structures and algorithms work.

Features

1. Home Page
- Personal introduction and welcome section.
- Navigation to the main portfolio pages.
- Custom visual design and Tacet Mark artwork.

2. Profile Page
- Personal introduction.
- Academic background.
- Technical skills.
- Personal interests.

3. Programming Projects

The Works section contains the following programming activities:

|        Project       |                                     Description                                        |
|----------------------|----------------------------------------------------------------------------------------|
| Convert to Uppercase | Converts user input into uppercase letters.                                            |
| Area of a Circle     | Calculates the area of a circle using its radius.                                      |
| Area of a Triangle   | Calculates the area of a triangle using its base and height.                           |
| Linked List          | Demonstrates inserting nodes at the beginning and end and clearing the list.           |
| Stack                | Demonstrates Push, Pop, and Peek operations using the LIFO principle.                  |
| Infix to Postfix     | Converts mathematical expressions from infix notation to postfix notation.             |
| Queue and Deque      | Demonstrates queue operations and adding or removing elements at both ends of a deque. |
| Sorting Visualizer   | Demonstrates Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort.  |
| Binary Tree          | Demonstrates node operations, searching, deleting, clearing, and tree traversals.      |

4. Contact Page
- Displays contact information.
- Provides links to social media and online profiles.

Technologies Used

- Python – Main programming language.
- Flask – Web framework used to build the application.
- HTML – Structures the web pages.
- CSS – Handles the website's styling and layout.
- JavaScript – Supports interactive features and visualizations.

Project Structure

flask_portfolio_lab/
│
├── app.py
│
├── area_calculators.py
├── binary_tree.py
├── infix_to_postfix.py
├── linked_list.py
├── queue_deque.py
├── sorting_algorithms.py
├── stack.py
├── string_operations.py
│
├── static/
│   ├── images/
│   │   ├── element_symbols_transparent.png
│   │   └── tacet_mark.png
│   │
│   ├── sorting/
│   │   ├── css/
│   │   ├── scripts/
│   │   └── index.html
│   │
│   └── style.css
│
└── templates/
    ├── base.html
    ├── index.html
    ├── profile.html
    ├── works.html
    ├── contact.html
    ├── circle.html
    ├── triangle.html
    ├── linked_list.html
    ├── stacks.html
    ├── queue_deque.html
    ├── infix_postfix.html
    ├── sorting.html
    └── binary_tree.html


Installation and Setup

Requirements
- Python 3
- pip (Python package installer)

1. Clone the Repository

git clone https://github.com/xianvaldez/valdez-flask-portfolio-lab.git

2. Open the Project Folder

cd flask_portfolio_lab

3. Install Flask

pip install flask

4. Run the Application

python app.py

5. Open the Website

Open your browser and visit:

http://127.0.0.1:5000/

Purpose

This project was developed to apply programming concepts and demonstrate practical implementations of data structures and algorithms through a web-based application. It also serves as a personal portfolio for presenting my academic background, technical skills, and programming experience.

---

Developed by: Xian Valdez

Project: XIAN.DEV – Personal Portfolio

Location: Philippines
