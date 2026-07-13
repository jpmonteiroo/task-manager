user = User.create!(
  name: "João Pedro",
  email: "joao@example.com",
  password: "password"
)

project = user.projects.create!(
  name: "Home",
  description: "Tech Tasks"
)

project.tasks.create!([
  {
    title: "Create Rails API",
    description: "Setup backend",
    kind: "feature",
    priority: "high"
  },
  {
    title: "Fix bug",
    description: "Handle invalid token",
    kind: "bug",
    priority: "urgent"
  },
  {
    title: "Study",
    description: "Study",
    kind: "study",
    priority: "medium"
  }
])
