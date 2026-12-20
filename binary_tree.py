class Node:
    """A node in a binary tree."""

    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


class BinaryTree:
    """A binary tree data structure."""

    def __init__(self, root_value=None):
        self.root = Node(root_value) if root_value is not None else None

    def insert_left(self, current_node, value):
        """Insert a node as the left child of the current node."""
        if current_node.left is None:
            current_node.left = Node(value)
        else:
            new_node = Node(value)
            new_node.left = current_node.left
            current_node.left = new_node

    def insert_right(self, current_node, value):
        """Insert a node as the right child of the current node."""
        if current_node.right is None:
            current_node.right = Node(value)
        else:
            new_node = Node(value)
            new_node.right = current_node.right
            current_node.right = new_node

    def preorder_traversal(self, start, traversal=""):
        """Traverse the tree in preorder: root, left, right."""
        if start:
            traversal += str(start.value) + " "
            traversal = self.preorder_traversal(start.left, traversal)
            traversal = self.preorder_traversal(start.right, traversal)

        return traversal

    def inorder_traversal(self, start, traversal=""):
        """Traverse the tree in inorder: left, root, right."""
        if start:
            traversal = self.inorder_traversal(start.left, traversal)
            traversal += str(start.value) + " "
            traversal = self.inorder_traversal(start.right, traversal)

        return traversal

    def postorder_traversal(self, start, traversal=""):
        """Traverse the tree in postorder: left, right, root."""
        if start:
            traversal = self.postorder_traversal(start.left, traversal)
            traversal = self.postorder_traversal(start.right, traversal)
            traversal += str(start.value) + " "

        return traversal

    def post_traversal(self, start, traversal=""):
        """Postorder traversal using the method name from the lab."""
        return self.postorder_traversal(start, traversal)

    def search(self, root, key):
        """Search for a value and return its node if found."""
        if root is None:
            return None

        queue = [root]

        while queue:
            current = queue.pop(0)

            if current.value == key:
                return current

            if current.left:
                queue.append(current.left)

            if current.right:
                queue.append(current.right)

        return None

    def delete_node(self, root, key):
        """Delete a node while maintaining the binary tree structure."""
        if root is None:
            return None

        queue = [(root, None)]
        target = None
        deepest = None
        deepest_parent = None

        while queue:
            current, parent = queue.pop(0)

            if current.value == key and target is None:
                target = current

            deepest = current
            deepest_parent = parent

            if current.left:
                queue.append((current.left, current))

            if current.right:
                queue.append((current.right, current))

        if target is None:
            return root

        if deepest is target:
            if deepest_parent is None:
                return None

            if deepest_parent.left is deepest:
                deepest_parent.left = None
            else:
                deepest_parent.right = None

        else:
            target.value = deepest.value

            if deepest_parent.left is deepest:
                deepest_parent.left = None
            else:
                deepest_parent.right = None

        return root


if __name__ == "__main__":

    tree = BinaryTree("R")

    tree.insert_left(tree.root, "A")
    tree.insert_right(tree.root, "B")
    tree.insert_left(tree.root.left, "C")
    tree.insert_right(tree.root.left, "D")
    tree.insert_left(tree.root.right, "E")
    tree.insert_right(tree.root.right, "F")
    tree.insert_left(tree.root.right.right, "G")

    print("Preorder traversal:", tree.preorder_traversal(tree.root))
    print("Inorder traversal:", tree.inorder_traversal(tree.root))
    print("Postorder traversal:", tree.postorder_traversal(tree.root))

    result = tree.search(tree.root, "F")
    print("Search for F:", result.value if result else "Not found")

    tree.root = tree.delete_node(tree.root, "F")

    print("After deleting F:")
    print("Preorder traversal:", tree.preorder_traversal(tree.root))
