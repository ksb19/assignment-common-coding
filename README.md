
## Conceptual Questions & Answers

### 1. Functional vs Class Components

**Functional components** are the modern standard in React development. They offer a cleaner, more readable syntax and leverage React Hooks for state management and side effects. Before hooks were introduced in React 16.8, functional components were stateless, but now they can do everything class components can do and more.

**Class components** use ES6 class syntax and have built-in methods for state management (this.state) and lifecycle events (componentDidMount, componentDidUpdate, etc.). While they're still supported, the React team recommends using functional components for new development.

**Key differences:**
- Functional components are shorter and easier to write
- Hooks provide better logic reuse between components
- Testing is simpler with functional components
- Performance is generally better due to optimizations in React's reconciliation
- Functional components encourage better practices like avoiding side effects in render

```jsx
const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId).then(userData => {
      setUser(userData);
      setLoading(false);
    });
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  return <div>Welcome, {user.name}!</div>;
};

// Class Component
class UserProfile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      loading: true
    };
  }

  componentDidMount() {
    this.fetchUserData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.userId !== this.props.userId) {
      this.fetchUserData();
    }
  }

  fetchUserData = () => {
    fetchUser(this.props.userId).then(userData => {
      this.setState({ user: userData, loading: false });
    });
  }

  render() {
    const { user, loading } = this.state;
    if (loading) return <div>Loading...</div>;
    return <div>Welcome, {user.name}!</div>;
  }
}
```

### 2. React Hooks Purpose and Implementation

React Hooks revolutionized how we write React components by allowing us to use state and other React features in functional components. They solve many problems that existed with class components, such as complex lifecycle logic, code reuse difficulties, and confusing component hierarchies.

**useState** manages local component state and returns an array with the current state value and a setter function. The setter can accept either a new value or a function that receives the previous state.

**useEffect** handles side effects in functional components, replacing multiple lifecycle methods from class components. It runs after every completed render and can be configured with dependencies to control when it runs.

```jsx
const [count, setCount] = useState(0);
const [user, setUser] = useState({ name: '', email: '' });

setCount(5);

setCount(prevCount => prevCount + 1);

setUser(prevUser => ({ ...prevUser, name: 'John' }));

// Run once on mount (empty dependency array)
useEffect(() => {
  fetchInitialData();
}, []);

// Run when specific values change
useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]);

// Cleanup function (equivalent to componentWillUnmount)
useEffect(() => {
  const subscription = subscribeToData();
  return () => subscription.unsubscribe();
}, []);

// No dependency array = runs after every render
useEffect(() => {
  console.log('Component rendered');
});
```

### 3. Controlled vs Uncontrolled Components

This concept is fundamental to understanding form handling in React and represents two different approaches to managing form data.

**Controlled components** have their form data handled by React state. The component's state becomes the "single source of truth" for the input values. Every state mutation has an associated handler function, making the data flow predictable and easier to debug.

**Uncontrolled components** manage their own state internally using the DOM itself. You access values using refs when needed (like on form submission). This approach is closer to traditional HTML form handling.

```jsx
// Controlled Component Example
const ControlledForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
      />
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  );
};

// Uncontrolled Component Example
const UncontrolledForm = () => {
  const usernameRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      username: usernameRef.current.value,
      email: emailRef.current.value
    };
    console.log('Submitting:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={usernameRef}
        defaultValue=""
        placeholder="Username"
      />
      <input
        ref={emailRef}
        defaultValue=""
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  );
};
```

**When to use each:**
- **Controlled**: When you need validation, formatting, or real-time feedback
- **Uncontrolled**: For simple forms where you only need values on submission

### 4. Virtual DOM and React's Reconciliation

The Virtual DOM is one of React's key innovations that makes it performant and predictable. It's a programming concept where a "virtual" representation of the real DOM is kept in memory and synced with the "real" DOM through a process called reconciliation.

**How it works:**
1. When state changes, React creates a new virtual DOM tree representing the new state
2. React compares (diffs) this new tree with the previous virtual DOM tree
3. React calculates the minimum set of changes needed to update the real DOM
4. React applies only those specific changes to the real DOM

**Benefits:**
- **Performance**: Batch updates and minimize expensive DOM operations
- **Predictability**: UI is a function of state, making debugging easier
- **Cross-browser compatibility**: React handles browser differences
- **Developer experience**: You can write code as if you're re-rendering everything

```jsx
const TodoList = ({ todos }) => {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id} className={todo.completed ? 'done' : ''}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
};

```

### 5. Props vs State - Data Flow in React

Understanding the distinction between props and state is crucial for building maintainable React applications and following proper data flow patterns.

**Props (Properties):**
- Data passed from parent to child components
- Read-only (immutable) from the child's perspective
- Allow components to be reusable and configurable
- Flow downward through the component tree
- Can include data, functions, and even other components

**State:**
- Internal data that belongs to a component
- Can be modified using setter functions (useState in functional components)
- When state changes, the component re-renders
- Should be the minimal representation of changing data
- Triggers re-renders of child components when passed as props

```jsx
// Parent Component
const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleUserSelect = (user) => {
    setSelectedUser(user); // Updating state
  };

  return (
    <div>
      <UserList 
        users={users} 
        onUserSelect={handleUserSelect}
        selectedUserId={selectedUser?.id}
      />
      {selectedUser && (
        <UserDetails user={selectedUser} />
      )}
    </div>
  );
};

// Child Component
const UserList = ({ users, onUserSelect, selectedUserId }) => {
  return (
    <ul>
      {users.map(user => (
        <li 
          key={user.id}
          onClick={() => onUserSelect(user)}
          className={user.id === selectedUserId ? 'selected' : ''}
        >
          {user.name}
        </li>
      ))}
    </ul>
  );
};
```

### 6. Reconciliation and Key Usage in Lists

React's reconciliation algorithm determines how to efficiently update the DOM when state changes. Keys play a crucial role in this process, especially when rendering lists of elements.

**How reconciliation works:**
1. React compares elements by their type and key
2. If type or key differs, React destroys the old element and creates a new one
3. If they match, React updates the element's props
4. For lists, keys help React identify which items have changed, been added, or removed

**Key selection strategies:**
- **Best**: Stable, unique identifiers (like database IDs)
- **Acceptable**: Stable content-based keys (like slugs)
- **Avoid**: Array indices (can cause performance issues and bugs)

```jsx
const BadExample = ({ items }) => (
  <ul>
    {items.map((item, index) => (
      <li key={index}>{item.name}</li>
    ))}
  </ul>
);

const GoodExample = ({ items }) => (
  <ul>
    {items.map(item => (
      <li key={item.id}>{item.name}</li>
    ))}
  </ul>
);

const TodoApp = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build an app', completed: false }
  ]);

  const addTodo = () => {
    const newTodo = {
      id: Date.now(),
      text: 'New todo',
      completed: false
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  return (
    <div>
      <button onClick={addTodo}>Add Todo</button>
      {todos.map(todo => (
        <TodoItem 
          key={todo.id}
          todo={todo}
        />
      ))}
    </div>
  );
};
```

### 7. Common useEffect Mistakes and How to Avoid Them

useEffect is powerful but can be tricky. Here are the most common mistakes developers make and how to avoid them:

**Mistake 1: Missing dependency array causing infinite loops**
```jsx
const BadComponent = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetchData().then(setData);
  }); // No dependency array
  
  return <div>{data}</div>;
};

const GoodComponent = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetchData().then(setData);
  }, []); // Empty dependency array
  
  return <div>{data}</div>;
};
```

**Mistake 2: Not cleaning up subscriptions or timers**
```jsx
const BadTimer = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
  
  }, []);
  
  return <div>{count}</div>;
};

const GoodTimer = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(interval); // Cleanup function
  }, []);
  
  return <div>{count}</div>;
};
```

**Mistake 3: Incorrect dependency management**
```jsx
const BadExample = () => {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(2);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(count * multiplier)
    }, 1000);
    
    return () => clearInterval(interval);
  }, []); // Missing dependencies
  
  return <div>{count}</div>;
};

const GoodExample = () => {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(2);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev * multiplier);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [multiplier]);
  
  return <div>{count}</div>;
};
```

### 8. React Context - When and How to Use It

React Context provides a way to share data across the component tree without manually passing props through every level (prop drilling). It's particularly useful for global application state like themes, authentication, language preferences, or user settings.

**When to use Context:**
- Data that many components need (user info, theme, language)
- Avoiding prop drilling through many component levels
- Global application state that doesn't change frequently

**When NOT to use Context:**
- Local component state
- Frequently changing data (can cause performance issues)
- Simple prop passing through 2-3 component levels

```jsx
const ThemeContext = createContext();
const UserContext = createContext();

const App = () => {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <UserContext.Provider value={{ user, setUser }}>
        <Header />
        <MainContent />
        <Footer />
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

const Header = () => {
  const { theme, setTheme } = useTheme();
  const { user } = useUser();

  return (
    <header className={`header ${theme}`}>
      <h1>Welcome, {user?.name || 'Guest'}</h1>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </header>
  );
};
```

### 9. Code Splitting in React - Improving Performance

Code splitting is a technique to break your JavaScript bundle into smaller chunks that can be loaded on demand. This reduces the initial bundle size and improves application startup time, especially important for larger applications.

**Methods of code splitting:**
1. **Route-based splitting**: Split by routes (most common)
2. **Component-based splitting**: Split heavy components
3. **Library splitting**: Separate vendor libraries

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';

const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<div className="loading">Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

const HeavyComponent = lazy(() => import('./HeavyComponent'));

const ParentComponent = () => {
  const [showHeavy, setShowHeavy] = useState(false);

  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>
        Load Heavy Component
      </button>
      
      {showHeavy && (
        <Suspense fallback={<div>Loading heavy component...</div>}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
};

const ConditionalComponent = () => {
  const [Component, setComponent] = useState(null);

  const loadComponent = async (componentName) => {
    const module = await import(`./components/${componentName}`);
    setComponent(() => module.default);
  };

  return (
    <div>
      <button onClick={() => loadComponent('FeatureA')}>
        Load Feature A
      </button>
      <button onClick={() => loadComponent('FeatureB')}>
        Load Feature B
      </button>
      
      {Component && <Component />}
    </div>
  );
};
```

### 10. Performance Optimization in Large React Applications

Performance optimization becomes crucial as React applications grow. Here are proven strategies for maintaining good performance:

**React-specific optimizations:**
```jsx
const ExpensiveComponent = React.memo(({ data, onUpdate }) => {
  console.log('ExpensiveComponent rendered');
  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
});

const DataProcessor = ({ items, filters }) => {
  const processedData = useMemo(() => {
    return items
      .filter(item => filters.includes(item.category))
      .sort((a, b) => a.priority - b.priority)
      .map(item => ({ ...item, processed: true }));
  }, [items, filters]);

  return <div>{processedData.length} items processed</div>;
};

const ParentComponent = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  const handleItemClick = useCallback((itemId) => {
    setItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, clicked: true }
        : item
    ));
  }, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <ItemList items={items} onItemClick={handleItemClick} />
    </div>
  );
};

const VirtualizedList = ({ items }) => {
  const containerRef = useRef();
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 10 });
  
  const itemHeight = 50;
  const containerHeight = 500;
  
  useEffect(() => {
    const container = containerRef.current;
    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const start = Math.floor(scrollTop / itemHeight);
      const end = Math.min(start + Math.ceil(containerHeight / itemHeight), items.length);
      setVisibleRange({ start, end });
    };
    
    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);
  
  const visibleItems = items.slice(visibleRange.start, visibleRange.end);
  
  return (
    <div 
      ref={containerRef}
      style={{ height: containerHeight, overflow: 'auto' }}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {visibleItems.map((item, index) => (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              top: (visibleRange.start + index) * itemHeight,
              height: itemHeight,
              width: '100%'
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
};
```
## Coding Problems

Navigate through the application to see implementations of:

1. **Counter Component** - `/counter`
2. **Todo List** - `/todo`
3. **Form with Controlled Inputs** - `/form`
4. **API Data Fetching** - `/api-demo`
5. **Search Filter** - `/search`
6. **Theme Toggle** - `/theme`
7. **Custom Hook** - `/custom-hook`
8. **Document Title Update** - `/title-update`
9. **Pagination** - `/pagination`
10. **Parent-Child Communication** - `/parent-child`

## Running the Application

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.
