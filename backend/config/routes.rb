Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      post "/signup", to: "users#create"
      post "/login", to: "sessions#create"

      resources :projects do
        resources :tasks, only: %i[index create]
      end

      resources :tasks, only: %i[show update destroy] do
        resources :comments, controller: "task_comments", only: %i[index create]
        resources :events, controller: "task_events", only: :index
        member do
          patch :complete
        end
      end
    end
  end
end
