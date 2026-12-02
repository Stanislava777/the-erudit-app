export const additionalCategories = [
  { slug: "data-engineering", title: "Data & Databases", description: "Query, transform, and check structured data." },
  { slug: "artificial-intelligence", title: "Artificial Intelligence", description: "Build and evaluate machine learning and language-model applications." },
  { slug: "developer-tools", title: "Developer Tools", description: "Build reliable workflows for everyday software development." },
];

export const additionalInstructors = [
  {
    slug: "maya-chen", name: "Maya Chen", color: "#573c61",
    expertise: ["Python", "SQL", "Data validation"],
    bio: ["Maya Chen is a fictional Vertex instructor whose practice exercises focus on Python, relational data, and checking assumptions before they reach a report."],
  },
  {
    slug: "jordan-reed", name: "Jordan Reed", color: "#29544d",
    expertise: ["React", "HTTP APIs", "Git"],
    bio: ["Jordan Reed is a fictional Vertex instructor whose practice exercises cover frontend state, predictable API behavior, and small, reviewable changes."],
  },
  {
    slug: "samira-patel", name: "Samira Patel", color: "#653a45",
    expertise: ["Machine learning", "Language models", "Evaluation"],
    bio: ["Samira Patel is a fictional Vertex instructor whose practice exercises focus on evaluating models against realistic examples and explaining where they fail."],
  },
];

function unit(moduleSlug, moduleTitle, summary, lessonSlug, title, videoId, notes, keyPoints, [resourceTitle, description, url]) {
  return {
    slug: moduleSlug, title: moduleTitle, summary,
    lessons: [{
      slug: lessonSlug, title, videoId, notes, keyPoints,
      resources: [{ type: "documentation", title: resourceTitle, description, url }],
    }],
  };
}

const outcome = (icon, title, description) => ({ icon, title, description });

export const additionalCourses = [
  {
    slug: "python-programming-and-testing", title: "Python Programming and Testing",
    category: "programming-languages", instructor: "maya-chen", level: "beginner", color: "#365579",
    summary: "Write small Python functions and test the behavior you expect at the edges.",
    outcomes: [
      outcome("code", "Transform collections", "Use loops and functions to turn a list of inputs into a result."),
      outcome("check", "Test edge cases", "Write assertions for ordinary inputs and invalid values."),
    ],
    modules: [
      unit("language-basics", "Python language basics", "Practice control flow before adding a test harness.",
        "python-collections-and-functions", "Work with Python collections and functions", "9Os0o3wzS_I", [
          "Use the tutorial’s function examples as a starting point for writing a function that takes a list and counts repeated words.",
          "Normalize casing before counting. Keep input validation separate from the counting loop so you can test both behaviors independently.",
        ], ["Return data instead of printing it inside a reusable function.", "Decide what an empty list should return before implementing the loop."],
        ["The Python tutorial", "Review control flow and data structures.", "https://docs.python.org/3/tutorial/"]),
      unit("automated-testing", "Automated testing", "Turn edge cases into repeatable checks.",
        "python-unit-tests", "Write unit tests with unittest", "6tNS--WetLI", [
          "Test the counting function against empty input, repeated words, and mixed case. Give every test a name that states what behavior it verifies.",
          "For invalid inputs, assert the specific exception. If a failure happens in setup instead of in the function call, it should not pass your test.",
        ], ["Use a fresh input for each test.", "Check expected failures as well as successful results."],
        ["unittest reference", "Look up assertions, discovery, and test fixtures.", "https://docs.python.org/3/library/unittest.html"]),
    ],
  },
  {
    slug: "react-components-and-state", title: "React Components and State",
    category: "web-development", instructor: "jordan-reed", level: "beginner", color: "#24536b",
    summary: "Build a list interface from components and give it predictable interactions with local state.",
    outcomes: [
      outcome("layers", "Compose an interface", "Pass data through props and render stable lists."),
      outcome("code", "Manage interactive state", "Update state without mutating existing values."),
    ],
    modules: [
      unit("component-basics", "Component fundamentals", "Build small components around clear data boundaries.",
        "react-rendering-and-props", "Render React components with props", "SqcY0GlETPk", [
          "Build a reusable list component that receives items through props. Keep an empty-state message inside the component so callers get consistent behavior.",
          "Use a persistent item ID as the key. Test the list by inserting a row at the top and checking that the remaining rows still track the right items.",
        ], ["Treat props as read-only.", "Use stable keys when rendering lists that can change order."],
        ["React Quick Start", "See examples of components, props, and list rendering.", "https://react.dev/learn"]),
      unit("local-state", "Interactive state", "Keep only the values the interface needs to remember.",
        "react-usestate-updates", "Update local state with useState", "O6P86uwfdR0", [
          "Add a search input to the list and derive the visible rows directly from the current input instead of storing a second filtered array in state.",
          "Test rapid updates and clearing the input. If an update depends on the previous value, use the functional form of the setter.",
        ], ["Separate state from values you can derive.", "Never mutate an object already stored in React state."],
        ["React useState", "Read the setter and functional update examples.", "https://react.dev/reference/react/useState"]),
    ],
  },
  {
    slug: "sql-for-data-analysis", title: "SQL for Data Analysis",
    category: "data-engineering", instructor: "maya-chen", level: "beginner", color: "#654b28",
    summary: "Group relational data, join tables, and verify that the result still means what you think it means.",
    outcomes: [
      outcome("layers", "Summarize groups", "Use aggregation without confusing raw records and grouped results."),
      outcome("check", "Validate joined data", "Check for missing matches and repeated rows before trusting totals."),
    ],
    modules: [
      unit("aggregate-queries", "Aggregation and ordering", "Turn individual records into useful summaries.",
        "sql-group-by-and-order-by", "Group and order SQL query results", "LXwfzIRD-Ds", [
          "Group a set of orders by customer ID and count each group. Make the order explicit so a second reader can tell whether the result shows the biggest customers first.",
          "For validation, compare the sum of grouped counts with the number of source records after applying the same filter.",
        ], ["Use GROUP BY to define the unit of analysis.", "Use ORDER BY when the row order matters."],
        ["PostgreSQL aggregate functions", "Review the difference between filtering rows and filtering groups.", "https://www.postgresql.org/docs/current/tutorial-agg.html"]),
      unit("relational-joins", "Relational joins", "Combine tables without accidentally changing the grain of a report.",
        "sql-inner-and-outer-joins", "Compare inner and outer SQL joins", "9URM1_2S0ho", [
          "Join customers to orders twice: once with an inner join, then with a left join. Include at least one customer with no order and one with several.",
          "Test your expected row count before adding aggregates. A match with more than one row on the right can multiply rows even when the join condition is correct.",
        ], ["Use a left join to retain unmatched left-side records.", "Check join cardinality before aggregating."],
        ["PostgreSQL joins tutorial", "Compare join behavior with small tables.", "https://www.postgresql.org/docs/current/tutorial-join.html"]),
    ],
  },
  {
    slug: "git-for-development-teams", title: "Git for Development Teams",
    category: "developer-tools", instructor: "jordan-reed", level: "beginner", color: "#683f35",
    summary: "Track changes in small commits and integrate branches while preserving intent.",
    outcomes: [
      outcome("code", "Create reviewable commits", "Inspect staged changes before saving a snapshot."),
      outcome("route", "Integrate branch changes", "Resolve conflicts and verify the resulting behavior."),
    ],
    modules: [
      unit("local-history", "Local snapshots and history", "See what changes between editing, staging, and committing.",
        "git-stage-and-commit", "Stage and commit a change with Git", "RGOj5yH7evk", [
          "Use a disposable repository to stage a single file while leaving a second edit unstaged. Compare git diff with git diff --staged before committing.",
          "Write the message around the reason for the change. Verify the commit contains the intended edit instead of relying on the editor's open tabs.",
        ], ["Distinguish the working tree from the index.", "Review the staged diff just before committing."],
        ["Pro Git: recording changes", "Follow the staging and diff examples.", "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"]),
      unit("branch-integration", "Branch integration", "Bring independent changes together and review the result.",
        "git-branch-and-merge", "Create and merge a Git branch", "3rxZNlxD9_E", [
          "Create two branches that edit the same sentence in a sample file. Merge one into the other, then read the conflicting versions before deciding what to keep.",
          "Run the relevant tests after a merge. Conflict markers tell you about overlapping lines, not whether the combined behavior is correct.",
        ], ["Identify the branch receiving the merge.", "Review and test the combined state before sharing it."],
        ["Pro Git: branching and merging", "Practice a fast-forward merge and a conflict.", "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"]),
    ],
  },
  {
    slug: "http-apis-with-fastapi", title: "HTTP APIs with FastAPI",
    category: "web-development", instructor: "jordan-reed", level: "intermediate", color: "#295d52",
    summary: "Design a predictable HTTP contract and build a typed endpoint with request validation.",
    outcomes: [
      outcome("route", "Design resource routes", "Choose methods and status codes that make client behavior predictable."),
      outcome("check", "Check request boundaries", "Validate incoming data and test rejection cases."),
    ],
    modules: [
      unit("http-contracts", "HTTP contracts", "Reason about routes and methods from the caller's perspective.",
        "rest-api-resources-and-methods", "Map REST resources to HTTP methods", "-MTSQjw5DrM", [
          "Sketch a small books API with a collection and an individual resource. Decide what a successful read returns and what happens when the resource cannot be found.",
          "Keep one example request and response for each operation. A caller should be able to predict the response shape without reading server internals.",
        ], ["Use resource identifiers consistently.", "Distinguish success from client errors with HTTP status codes."],
        ["MDN HTTP request methods", "Review method semantics and idempotence.", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"]),
      unit("typed-endpoints", "Typed FastAPI endpoints", "Put request validation at the API boundary.",
        "fastapi-request-validation", "Define and validate a FastAPI request body", "82Ty3QUpCOU", [
          "Build the smallest endpoint that accepts a typed book record. To exercise request validation, try a valid record, a missing required field, and a field value outside your domain rules.",
          "Test that an invalid request reports a useful error and does not change application state. Add a separate case for an otherwise valid request that conflicts with existing data.",
        ], ["Use a typed model for the request body.", "Test invalid inputs separately from domain conflicts."],
        ["FastAPI request bodies", "Follow the model and validation examples.", "https://fastapi.tiangolo.com/tutorial/body/"]),
    ],
  },
  {
    slug: "practical-llm-applications", title: "Practical LLM Applications",
    category: "artificial-intelligence", instructor: "samira-patel", level: "intermediate", color: "#50365c",
    summary: "Understand language-model behavior and evaluate a retrieval-grounded question answering workflow.",
    outcomes: [
      outcome("layers", "Separate model and retrieval steps", "Trace where evidence enters a generated answer."),
      outcome("check", "Evaluate grounded answers", "Test both answerable and unanswerable questions against a fixed document set."),
    ],
    modules: [
      unit("model-fundamentals", "Language model fundamentals", "Build a mental model of what generation can and cannot tell you.",
        "llm-generation-and-limitations", "Understand language model generation and limitations", "zjkBMFhNj_g", [
          "Distinguish fluent generation from factual verification. Compare answers for a question whose evidence is present and a similar question for which you supply no evidence.",
          "Keep both cases in a small evaluation set and write down what an acceptable answer would look like before trying another prompt.",
        ], ["Treat generated text as an output to verify.", "Use the same evaluation inputs across prompt revisions."],
        ["OpenAI evaluation guide", "Review how to choose evaluation cases and criteria.", "https://platform.openai.com/docs/guides/evaluation-best-practices"]),
      unit("retrieval-grounding", "Retrieval and grounding", "Give a model evidence and check that its answer uses it.",
        "llm-retrieval-augmented-generation", "Ground answers with retrieval-augmented generation", "T-D1OfcDW1M", [
          "Retrieve short excerpts from an approved document set before generating the answer. Save the retrieved excerpts alongside the output so you can tell if an error started in retrieval or generation.",
          "For evaluation, include missing evidence and contradictory passages. Check whether each answer cites a supporting passage or clearly says the source is insufficient.",
        ], ["Measure retrieval quality separately from answer quality.", "Test an abstention case as well as a supported answer."],
        ["Azure AI Search RAG guidance", "Review the components of a retrieval-grounded application.", "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview"]),
    ],
  },
  {
    slug: "machine-learning-model-evaluation", title: "Machine Learning Model Evaluation",
    category: "artificial-intelligence", instructor: "samira-patel", level: "intermediate", color: "#354b70",
    summary: "Estimate generalization with clean validation splits and interpret classification errors.",
    outcomes: [
      outcome("layers", "Plan robust splits", "Keep evaluation records out of model fitting and preprocessing."),
      outcome("check", "Interpret classification errors", "Choose metrics based on the cost of mistakes."),
    ],
    modules: [
      unit("validation-splits", "Validation splits", "Estimate how well a model will work on unseen data.",
        "ml-cross-validation-and-leakage", "Use cross-validation without data leakage", "fSytzGwwBVw", [
          "In k-fold cross-validation, each fold takes a turn as the held-out portion. Fit preprocessing on the training portion of each fold, not on all records beforehand.",
          "Keep the final test set separate from every decision about features and settings. If several records belong to one person or device, consider grouping them in the same split.",
        ], ["Fit transforms inside each fold.", "Choose splits that reflect what unseen data will look like."],
        ["scikit-learn cross-validation", "Compare split strategies and look up group-aware folds.", "https://scikit-learn.org/stable/modules/cross_validation.html"]),
      unit("classification-errors", "Classification errors", "Interpret errors before choosing a decision threshold.",
        "ml-confusion-matrix-and-metrics", "Read a confusion matrix and choose metrics", "Kdsp6soqA7o", [
          "Label the actual and predicted axes before reading a confusion matrix. Identify the false positive and false negative counts, then explain which mistake is more expensive for your example.",
          "Compare precision and recall at two thresholds on validation data. Check those metrics alongside the counts; accuracy alone can hide a model that misses the rare class.",
        ], ["Read actual versus predicted labels carefully.", "Consider the real cost of false positives and false negatives."],
        ["scikit-learn model evaluation", "Look up confusion matrices and classification metrics.", "https://scikit-learn.org/stable/modules/model_evaluation.html"]),
    ],
  },
];
