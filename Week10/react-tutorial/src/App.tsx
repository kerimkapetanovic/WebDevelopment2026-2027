import { useState } from "react";

import UserForm from "./components/UserForm";
import DocumentTitle from "./components/DocumentTitle";
import Timer from "./components/Timer";
import UserList from "./components/UserList";
import InputFocus from "./components/InputFocus";
import RefCounter from "./components/RefCounter";
import ThemeExample from "./components/ThemeExample";
import ProductSearch from "./components/ProductSearch";
import CallbackExample from "./components/CallbackExample";
import ReducerExample from "./components/ReducerExample";
import CustomHookExample from "./components/CustomHookExample";

import ThemeProvider from "./context/ThemeProvider";

const examples = [
  {
    id: 1,
    hook: "useState",
    title: "Controlled Inputs",
    component: <UserForm />,
  },
  {
    id: 2,
    hook: "useEffect",
    title: "Document Title",
    component: <DocumentTitle />,
  },
  {
    id: 3,
    hook: "useEffect",
    title: "Timer and Cleanup",
    component: <Timer />,
  },
  {
    id: 4,
    hook: "useEffect",
    title: "API Fetching",
    component: <UserList />,
  },
  {
    id: 5,
    hook: "useRef",
    title: "Input Focus",
    component: <InputFocus />,
  },
  {
    id: 6,
    hook: "useRef",
    title: "State vs Reference",
    component: <RefCounter />,
  },
  {
    id: 7,
    hook: "useContext",
    title: "Theme Switcher",
    component: (
      <ThemeProvider>
        <ThemeExample />
      </ThemeProvider>
    ),
  },
  {
    id: 8,
    hook: "useMemo",
    title: "Product Search",
    component: <ProductSearch />,
  },
  {
    id: 9,
    hook: "useCallback",
    title: "Function Memoization",
    component: <CallbackExample />,
  },
  {
    id: 10,
    hook: "useReducer",
    title: "Shopping Cart",
    component: <ReducerExample />,
  },
  {
    id: 11,
    hook: "Custom Hooks",
    title: "Reusable Counter",
    component: <CustomHookExample />,
  },
];

function App() {
  const [activeExample, setActiveExample] = useState(1);

  const selectedExample = examples.find(
    example => example.id === activeExample
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">

      {/* Application header */}
      <header className="bg-slate-900 text-white px-8 py-6">
        <h1 className="text-3xl font-bold">
          React Hooks Tutorial
        </h1>

        <p className="text-slate-400 mt-2">
          CS412 - Web Application Development - Week 10
        </p>
      </header>

      <div className="flex flex-col md:flex-row min-h-[calc(100vh-116px)]">

        {/* Sidebar navigation */}
        <aside className="w-full md:w-80 bg-white border-r border-slate-200 p-4">

          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">
            Tutorial Examples
          </h2>

          {examples.map(example => (
            <button
              key={example.id}
              onClick={() => setActiveExample(example.id)}
              className={`block w-full text-left p-3 mb-2 rounded-lg transition-colors ${activeExample === example.id
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-100"
                }`}
            >
              <p className="font-semibold">
                {example.id}. {example.hook}
              </p>

              <p className="text-sm opacity-70 mt-1">
                {example.title}
              </p>
            </button>
          ))}
        </aside>

        {/* Selected example */}
        <main className="flex-1 min-w-0 p-8">

          <p className="text-sm text-slate-500 mb-2">
            Example {activeExample} of {examples.length}
          </p>

          <h2 className="text-3xl font-bold mb-2">
            {selectedExample?.hook}
          </h2>

          <p className="text-slate-500 mb-8">
            {selectedExample?.title}
          </p>

          {selectedExample?.component}

        </main>
      </div>
    </div>
  );
}

export default App;